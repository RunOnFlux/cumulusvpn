import { UserFacingError, toUiError } from './errors';
import { en } from './index';

describe('UserFacingError', () => {
  it('carries the key and its message is the English text, so logs stay English', () => {
    const e = new UserFacingError('error_connect_timeout');
    expect(e).toBeInstanceOf(Error);
    expect(e).toBeInstanceOf(UserFacingError);
    expect(e.key).toBe('error_connect_timeout');
    expect(e.message).toBe(en.error_connect_timeout);
  });

  it('interpolates params into the English message', () => {
    const e = new UserFacingError('error_chain_none_connected', { chain: 'udp → tcp' });
    expect(e.params).toEqual({ chain: 'udp → tcp' });
    expect(e.message).toBe('Tried udp → tcp — none connected. Try another location.');
  });
});

describe('toUiError', () => {
  it('maps a UserFacingError to its own key', () => {
    expect(toUiError(new UserFacingError('error_no_gateways'), 'error_connect_failed')).toEqual({
      key: 'error_no_gateways',
    });
  });

  it('keeps the params of a UserFacingError', () => {
    const e = new UserFacingError('error_chain_none_connected', { chain: 'udp' });
    expect(toUiError(e, 'error_connect_failed')).toEqual({
      key: 'error_chain_none_connected',
      params: { chain: 'udp' },
    });
  });

  it('maps a plain Error to the situation key with the message as detail', () => {
    expect(toUiError(new Error('E_START boom'), 'error_connect_failed')).toEqual({
      key: 'error_connect_failed',
      detail: 'E_START boom',
    });
  });

  it('trims the detail', () => {
    expect(toUiError(new Error('  spaced \n'), 'error_connect_failed').detail).toBe('spaced');
  });

  it('uses String(e) for a thrown non-Error', () => {
    expect(toUiError('plain string', 'error_restore_failed')).toEqual({
      key: 'error_restore_failed',
      detail: 'plain string',
    });
  });

  it('omits the detail when it is empty', () => {
    expect(toUiError('', 'error_connect_failed')).toEqual({ key: 'error_connect_failed' });
    expect(toUiError(new Error('   '), 'error_connect_failed')).toEqual({
      key: 'error_connect_failed',
    });
    expect('detail' in toUiError('', 'error_connect_failed')).toBe(false);
  });

  it('omits the detail for null and undefined', () => {
    expect(toUiError(null, 'error_connect_failed')).toEqual({ key: 'error_connect_failed' });
    expect(toUiError(undefined, 'error_connect_failed')).toEqual({ key: 'error_connect_failed' });
  });
});
