/**
 * Early check of the path through a freshly connected tunnel.
 *
 * A gateway can answer its control API quickly and still carry tunnel traffic
 * badly: in December 2026 a Singapore instance served `/v1/info` in 89 ms while
 * the tunnel through it lost 17–59% of packets with multi-second delays. Nothing
 * before connecting can see that, so the app watches the first few in-tunnel
 * pings (the same samples the Ping stat shows) and moves to a sibling instance
 * when the path is clearly broken.
 *
 * Everything here runs on the device and nothing is sent anywhere.
 */

/** How many live-ping ticks (one every 5 s) the verdict waits for. */
export const PATH_CHECK_TICKS = 4;

/** Bad ticks out of {@link PATH_CHECK_TICKS} that make the path "poor". */
const BAD_TICKS_FOR_POOR = 3;

/** Floor for the "too slow" limit, so a slow but working network never trips it. */
const SLOW_FLOOR_MS = 1000;

/** The limit scales with the gateway's own pre-connect RTT on this network. */
const SLOW_FACTOR = 6;

/**
 * Verdict on the first in-tunnel ticks.
 *
 * @param ticks - One entry per live-ping tick since the tunnel came up: the
 *   best RTT of that tick in ms, or `null` when every sample failed.
 * @param directRttMs - The gateway's RTT measured before connecting, or `null`.
 * @returns `pending` until enough ticks, then `poor` when most ticks failed or
 *   took far longer than the direct RTT predicts, else `ok`.
 */
export function judgePath(
  ticks: readonly (number | null)[],
  directRttMs: number | null,
): 'pending' | 'ok' | 'poor' {
  if (ticks.length < PATH_CHECK_TICKS) {
    return 'pending';
  }
  const limit = Math.max(SLOW_FLOOR_MS, SLOW_FACTOR * (directRttMs ?? 0));
  const bad = ticks.slice(0, PATH_CHECK_TICKS).filter((ms) => ms === null || ms > limit).length;
  return bad >= BAD_TICKS_FOR_POOR ? 'poor' : 'ok';
}
