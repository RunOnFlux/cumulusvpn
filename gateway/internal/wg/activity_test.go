package wg

import (
	"fmt"
	"net/netip"
	"os"
	"path/filepath"
	"strings"
	"testing"
	"time"

	"github.com/amnezia-vpn/amneziawg-go/conn"
	"github.com/amnezia-vpn/amneziawg-go/device"
	"github.com/runonflux/cumulusvpn-gateway/internal/netstack"
)

// A fresh enrollment has not connected yet; the flag must start false and the
// stats must count it as never-connected, not as active.
func TestEnrolledPeerStartsNeverConnected(t *testing.T) {
	d, err := New(freeUDPPort(t), filepath.Join(t.TempDir(), "server.key"))
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(d.Close)
	if err := d.AddPeer(testKey(1), netip.MustParseAddr("10.8.0.2")); err != nil {
		t.Fatal(err)
	}
	recs := d.PeerRecords()
	if len(recs) != 1 || recs[0].Handshaked {
		t.Fatalf("records %+v, want one never-handshaked peer", recs)
	}
	got := d.Stats(time.Now())
	want := PeerStats{Enrolled: 1, NeverConnected: 1}
	if got != want {
		t.Errorf("stats %+v, want %+v", got, want)
	}
}

// The flag must survive a save/load cycle in both directions, or a restart
// would scramble the never-connected count /v1/info reports.
func TestPeerCachePreservesHandshaked(t *testing.T) {
	path := filepath.Join(t.TempDir(), "peers.cache")
	now := time.Now().Truncate(time.Second)
	if err := savePeerCache(path, []PeerRecord{
		{PubKey: testKey(1), Addr: netip.MustParseAddr("10.8.0.2"), Seen: now, Handshaked: true},
		{PubKey: testKey(2), Addr: netip.MustParseAddr("10.8.0.3"), Seen: now, Handshaked: false},
	}); err != nil {
		t.Fatal(err)
	}
	got, clean := LoadPeerCache(path, 0)
	if !clean || len(got) != 2 {
		t.Fatalf("clean=%v records=%d, want a clean load of 2", clean, len(got))
	}
	byKey := map[string]bool{}
	for _, r := range got {
		byKey[r.PubKey] = r.Handshaked
	}
	if !byKey[testKey(1)] || byKey[testKey(2)] {
		t.Errorf("handshaked flags came back %v, want key1=true key2=false", byKey)
	}
}

// A row written before the flag existed carries no evidence either way. It
// loads as connected, so the never-connected count only ever covers keys this
// build actually watched.
func TestPeerCacheLegacyRowCountsAsConnected(t *testing.T) {
	path := filepath.Join(t.TempDir(), "peers.cache")
	body := fmt.Sprintf("%s\n%s 10.8.0.2 %d\n", peerCacheV2, testKey(1), time.Now().Unix())
	if err := os.WriteFile(path, []byte(body), 0o600); err != nil {
		t.Fatal(err)
	}
	got, clean := LoadPeerCache(path, 0)
	if !clean || len(got) != 1 {
		t.Fatalf("clean=%v records=%d, want a clean load of 1", clean, len(got))
	}
	if !got[0].Handshaked {
		t.Error("a pre-flag row loaded as never-connected")
	}
}

// The flag is a fourth column on the same v2 format, so an older build that
// reads only three fields still loads the file after a rollback.
func TestPeerCacheFlagKeepsV2Header(t *testing.T) {
	path := filepath.Join(t.TempDir(), "peers.cache")
	if err := savePeerCache(path, []PeerRecord{
		{PubKey: testKey(1), Addr: netip.MustParseAddr("10.8.0.2"), Seen: time.Now(), Handshaked: true},
	}); err != nil {
		t.Fatal(err)
	}
	raw, err := os.ReadFile(path)
	if err != nil {
		t.Fatal(err)
	}
	lines := strings.Split(strings.TrimSpace(string(raw)), "\n")
	if lines[0] != peerCacheV2 {
		t.Errorf("header %q, want %q — a new header would make a rolled-back build stop persisting", lines[0], peerCacheV2)
	}
	if f := strings.Fields(lines[1]); len(f) != 4 || f[3] != "1" {
		t.Errorf("row %q, want 4 fields ending in 1", lines[1])
	}
}

// The regression this whole change hinges on: a client that only ever uses
// Stealth handshakes on the OBFUSCATED device, never on the vanilla authority
// that owns the peer table. Reading the authority alone made such a user look
// idle — reaped after the free idle window while connected every day.
func TestTouchCountsHandshakesOnOtherTransports(t *testing.T) {
	dir := t.TempDir()
	keyFile := filepath.Join(dir, "server.key")
	auth, err := New(freeUDPPort(t), keyFile)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(auth.Close)
	obfsPort := freeUDPPort(t)
	obfs, err := NewObfuscated(obfsPort, keyFile, DefaultObfsParams)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(obfs.Close)

	cpriv, cpub := genTestKeypair(t)
	clientIP := netip.MustParseAddr("10.8.0.2")
	for _, d := range []*Device{auth, obfs} {
		if err := d.AddPeer(cpub, clientIP); err != nil {
			t.Fatal(err)
		}
	}
	settleAfterPeerChange(t, obfs)

	// Client dials the obfuscated listener only.
	tun, _, err := netstack.CreateNetTUN([]netip.Addr{clientIP}, []netip.Addr{netip.MustParseAddr(GatewayIP)}, MTU)
	if err != nil {
		t.Fatal(err)
	}
	cdev := device.NewDevice(tun, conn.NewDefaultBind(), device.NewLogger(device.LogLevelError, "c "))
	t.Cleanup(cdev.Close)
	cfg := fmt.Sprintf("private_key=%s\n", hexKey(t, cpriv)) + DefaultObfsParams.UAPI() + fmt.Sprintf(
		"public_key=%s\nendpoint=127.0.0.1:%d\nallowed_ip=0.0.0.0/0\npersistent_keepalive_interval=1\n",
		hexKey(t, obfs.PublicKey()), obfsPort,
	)
	if err := cdev.IpcSet(cfg); err != nil {
		t.Fatal(err)
	}
	if err := cdev.Up(); err != nil {
		t.Fatal(err)
	}

	deadline := time.Now().Add(15 * time.Second)
	for {
		hs, err := obfs.LastHandshakes()
		if err != nil {
			t.Fatal(err)
		}
		if _, ok := hs[cpub]; ok {
			break
		}
		if time.Now().After(deadline) {
			t.Fatal("client never completed a handshake on the obfuscated device")
		}
		time.Sleep(100 * time.Millisecond)
	}

	// The authority alone has seen nothing — this is the old behaviour.
	if n := auth.TouchFromHandshakes(); n != 0 {
		t.Fatalf("authority-only touch advanced %d peers; the test is not isolating the other transport", n)
	}
	if st := auth.Stats(time.Now()); st.NeverConnected != 1 {
		t.Fatalf("stats %+v before merging the obfuscated clock, want the peer still never-connected", st)
	}

	// With the obfuscated device's clock merged in, the peer is connected and active.
	if n := auth.TouchFromHandshakes(obfs, nil); n != 1 {
		t.Fatalf("merged touch advanced %d peers, want 1", n)
	}
	got := auth.Stats(time.Now())
	want := PeerStats{Enrolled: 1, Active24h: 1, Active7d: 1}
	if got != want {
		t.Errorf("stats %+v, want %+v", got, want)
	}
	if recs := auth.PeerRecords(); !recs[0].Handshaked {
		t.Error("peer record not flagged handshaked after a merged touch")
	}
}
