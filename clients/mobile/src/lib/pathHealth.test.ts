import { PATH_CHECK_TICKS, judgePath } from './pathHealth';

describe('judgePath', () => {
  it('waits for enough ticks', () => {
    expect(judgePath([], 40)).toBe('pending');
    expect(judgePath([null, null, null], 40)).toBe('pending');
    expect(PATH_CHECK_TICKS).toBe(4);
  });

  it('passes a healthy path', () => {
    expect(judgePath([95, 60, 58, 61], 45)).toBe('ok');
  });

  it('flags a path that mostly fails or stalls', () => {
    // The broken Singapore node: ~2 s average, frequent timeouts.
    expect(judgePath([null, 2400, 61, 3100], 45)).toBe('poor');
    expect(judgePath([null, null, null, 80], 45)).toBe('poor');
  });

  it('tolerates one or two bad ticks', () => {
    expect(judgePath([null, 1800, 70, 65], 45)).toBe('ok');
  });

  it('never calls a slow but steady network poor', () => {
    // Direct RTT 300 ms (3G): the limit scales to 1800 ms.
    expect(judgePath([900, 1100, 950, 1200], 300)).toBe('ok');
    // Unknown direct RTT: 1 s floor.
    expect(judgePath([800, 900, 950, 990], null)).toBe('ok');
  });

  it('only judges the first ticks', () => {
    expect(judgePath([60, 60, 60, 60, null, null, null], 45)).toBe('ok');
  });
});
