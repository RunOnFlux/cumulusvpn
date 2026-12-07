package main

import (
	"testing"
	"time"

	"github.com/runonflux/cumulusvpn-gateway/internal/wg"
)

func TestShouldReap(t *testing.T) {
	now := time.Date(2026, 12, 7, 12, 0, 0, 0, time.UTC)
	ago := func(d time.Duration) time.Time { return now.Add(-d) }
	const idle = 48 * time.Hour
	cases := []struct {
		name      string
		rec       wg.PeerRecord
		premium   bool
		paidUntil time.Time
		want      bool
	}{
		{"free, last handshake inside the window", wg.PeerRecord{Seen: ago(47 * time.Hour), Handshaked: true}, false, time.Time{}, false},
		{"free, idle past the window", wg.PeerRecord{Seen: ago(49 * time.Hour), Handshaked: true}, false, time.Time{}, true},
		{"free, never connected, past the window", wg.PeerRecord{Seen: ago(49 * time.Hour)}, false, time.Time{}, true},
		{"premium idle for months is kept", wg.PeerRecord{Seen: ago(90 * 24 * time.Hour)}, true, now.Add(time.Hour), false},
		{"lapsed payer inside the 35-day grace", wg.PeerRecord{Seen: ago(40 * 24 * time.Hour)}, false, ago(10 * 24 * time.Hour), false},
		{"lapsed payer past grace, idle only 3 days", wg.PeerRecord{Seen: ago(72 * time.Hour), Handshaked: true}, false, ago(36 * 24 * time.Hour), false},
		{"lapsed payer past grace and idle", wg.PeerRecord{Seen: ago(40 * 24 * time.Hour), Handshaked: true}, false, ago(36 * 24 * time.Hour), true},
		{"zero stamp is left alone", wg.PeerRecord{}, false, time.Time{}, false},
	}
	for _, c := range cases {
		if got := shouldReap(c.rec, c.premium, c.paidUntil, now, idle); got != c.want {
			t.Errorf("%s: shouldReap = %v, want %v", c.name, got, c.want)
		}
	}
}
