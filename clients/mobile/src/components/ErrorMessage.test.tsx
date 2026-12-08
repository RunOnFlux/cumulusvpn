import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { Text } from 'react-native';
import { ErrorMessage } from './ErrorMessage';
import { CATALOGS, en } from '../i18n';
import type { UiError } from '../i18n/errors';
import { withI18n } from '../test/withI18n';
import type { Locale } from '../i18n';

function render(error: UiError, locale: Locale = 'en'): ReactTestRenderer {
  let r!: ReactTestRenderer;
  act(() => {
    r = create(withI18n(<ErrorMessage error={error} />, locale));
  });
  return r;
}

const lines = (r: ReactTestRenderer): string[] =>
  r.root.findAllByType(Text).map((n) => n.props.children as string);

describe('<ErrorMessage />', () => {
  it('renders the sentence and, below it, the detail', () => {
    const r = render({ key: 'error_connect_failed', detail: 'E_START boom' });
    expect(lines(r)).toEqual([en.error_connect_failed, 'E_START boom']);
  });

  it('renders one line when there is no detail', () => {
    expect(lines(render({ key: 'error_connect_failed' }))).toEqual([en.error_connect_failed]);
  });

  it('renders one line when the detail is empty', () => {
    expect(lines(render({ key: 'error_connect_failed', detail: '' }))).toEqual([
      en.error_connect_failed,
    ]);
  });

  it('renders one line when the detail equals the sentence', () => {
    expect(lines(render({ key: 'error_connect_failed', detail: en.error_connect_failed }))).toEqual(
      [en.error_connect_failed],
    );
  });

  it('interpolates params into the sentence', () => {
    const r = render({ key: 'error_chain_none_connected', params: { chain: 'udp' } });
    expect(lines(r)).toEqual(['Tried udp — none connected. Try another location.']);
  });

  it('caps a 2,000-character detail at three lines', () => {
    const r = render({ key: 'error_connect_failed', detail: 'x'.repeat(2000) });
    const texts = r.root.findAllByType(Text);
    expect(texts).toHaveLength(2);
    expect(texts[1]?.props.numberOfLines).toBe(3);
    expect(texts[1]?.props.children).toHaveLength(2000);
  });

  describe('under de (mocked catalog)', () => {
    const saved = CATALOGS.de;
    beforeEach(() => {
      CATALOGS.de = { ...en, error_connect_failed: 'Verbindung fehlgeschlagen.' };
    });
    afterEach(() => {
      CATALOGS.de = saved;
    });

    it('translates the sentence and leaves the detail in English', () => {
      const r = render({ key: 'error_connect_failed', detail: 'E_START boom' }, 'de');
      expect(lines(r)).toEqual(['Verbindung fehlgeschlagen.', 'E_START boom']);
    });

    it('hides a detail that is the English sentence', () => {
      const r = render({ key: 'error_connect_failed', detail: en.error_connect_failed }, 'de');
      expect(lines(r)).toEqual(['Verbindung fehlgeschlagen.']);
    });
  });
});
