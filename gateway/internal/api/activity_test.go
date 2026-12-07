package api

import (
	"crypto/rand"
	"encoding/base64"
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"net/netip"
	"net/url"
	"testing"

	"github.com/runonflux/cumulusvpn-gateway/internal/config"
	"github.com/runonflux/cumulusvpn-gateway/internal/entitle"
	"github.com/runonflux/cumulusvpn-gateway/internal/limiter"
	"github.com/runonflux/cumulusvpn-gateway/internal/price"
	"github.com/runonflux/cumulusvpn-gateway/internal/wg"
)

func randomKey(t *testing.T) string {
	t.Helper()
	var b [32]byte
	if _, err := rand.Read(b[:]); err != nil {
		t.Fatal(err)
	}
	return base64.StdEncoding.EncodeToString(b[:])
}

func getData(t *testing.T, u string, into any) {
	t.Helper()
	resp, err := http.Get(u)
	if err != nil {
		t.Fatalf("GET %s: %v", u, err)
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	env := struct {
		Data json.RawMessage `json:"data"`
	}{}
	if err := json.Unmarshal(body, &env); err != nil {
		t.Fatalf("unmarshal %s: %v", body, err)
	}
	if err := json.Unmarshal(env.Data, into); err != nil {
		t.Fatalf("unmarshal data %s: %v", env.Data, err)
	}
}

// /v1/info carries the peer-table counts, and a fresh enrollment shows up as
// never-connected rather than active.
func TestInfoReportsPeerActivity(t *testing.T) {
	dev, err := wg.New(0, t.TempDir()+"/srv.key")
	if err != nil {
		t.Fatalf("wg.New: %v", err)
	}
	defer dev.Close()
	if err := dev.AddPeer(randomKey(t), netip.MustParseAddr("10.8.0.2")); err != nil {
		t.Fatal(err)
	}
	cfg := &config.Config{MaxPeersTotal: 2000, CapacityMbps: 1000}
	srv := New(cfg, dev, nil, limiter.New(100, 50, 200, 200), Info{Country: "DE"}, "203.0.113.1")
	ts := httptest.NewServer(srv.Handler())
	defer ts.Close()

	var info Info
	getData(t, ts.URL+"/v1/info", &info)
	if info.Peers == nil {
		t.Fatal("/v1/info has no peers block")
	}
	want := wg.PeerStats{Enrolled: 1, NeverConnected: 1}
	if *info.Peers != want {
		t.Errorf("peers = %+v, want %+v", *info.Peers, want)
	}
}

// /v1/status says whether the key holds a slot here — the web page's only way
// to tell an evicted .conf from a healthy one.
func TestStatusReportsEnrollment(t *testing.T) {
	dev, err := wg.New(0, t.TempDir()+"/srv.key")
	if err != nil {
		t.Fatalf("wg.New: %v", err)
	}
	defer dev.Close()
	in, out := randomKey(t), randomKey(t)
	if err := dev.AddPeer(in, netip.MustParseAddr("10.8.0.2")); err != nil {
		t.Fatal(err)
	}
	cfg := &config.Config{MaxPeersTotal: 2000, CapacityMbps: 1000}
	ent := entitle.New(nil, "t3test", price.Schedule{})
	srv := New(cfg, dev, ent, limiter.New(100, 50, 200, 200), Info{Country: "DE"}, "203.0.113.1")
	ts := httptest.NewServer(srv.Handler())
	defer ts.Close()

	for key, want := range map[string]bool{in: true, out: false} {
		var st statusResponse
		getData(t, ts.URL+"/v1/status/"+url.PathEscape(key), &st)
		if st.Enrolled != want {
			t.Errorf("status(%s).enrolled = %v, want %v", key[:8], st.Enrolled, want)
		}
	}
}
