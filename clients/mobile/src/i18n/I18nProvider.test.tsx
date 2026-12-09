import { AppState, I18nManager, Text } from 'react-native';
import { act, create, type ReactTestRenderer } from 'react-test-renderer';
import { DETECTION_TIMEOUT_MS, I18nProvider, useI18n } from './I18nProvider';
import { CATALOGS, en } from './index';
import type { Catalog } from './index';
import { getPreferredLanguages } from '../native/preferredLanguages';

jest.mock('../native/preferredLanguages', () => ({ getPreferredLanguages: jest.fn() }));
const mockPreferred = getPreferredLanguages as jest.Mock;

function T({ k, p }: { k: string; p?: Record<string, string | number> }): React.JSX.Element {
  const { t } = useI18n();
  return <Text>{t(k as keyof typeof en, p)}</Text>;
}

/** Render synchronously inside act (React 19's renderer defers work otherwise). */
function render(ui: React.ReactElement): ReactTestRenderer {
  let r!: ReactTestRenderer;
  act(() => {
    r = create(ui);
  });
  return r;
}

const text = (r: ReactTestRenderer): unknown => r.root.findByType(Text).props.children;

describe('I18nProvider', () => {
  it('renders the English value under locale="en"', () => {
    const r = render(
      <I18nProvider locale="en">
        <T k="common_loading" />
      </I18nProvider>,
    );
    expect(text(r)).toBe(en.common_loading);
  });

  it('does not run detection when a locale is given', () => {
    mockPreferred.mockClear();
    render(
      <I18nProvider locale="en">
        <T k="common_loading" />
      </I18nProvider>,
    );
    expect(mockPreferred).not.toHaveBeenCalled();
  });

  it('throws outside a provider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(<T k="common_loading" />)).toThrow(/I18nProvider/);
    spy.mockRestore();
  });

  describe('with a test catalog', () => {
    const saved = { ...CATALOGS };
    beforeEach(() => {
      CATALOGS.en = {
        ...en,
        test_hello: 'Hello {name}',
        test_days: { one: '{n} day', other: '{n} days' },
        test_rich: 'Read the <b>terms</b> now<br/>',
      } as unknown as Catalog;
    });
    afterEach(() => {
      Object.assign(CATALOGS, saved);
    });

    it('interpolates', () => {
      const r = render(
        <I18nProvider locale="en">
          <T k="test_hello" p={{ name: 'Ada' }} />
        </I18nProvider>,
      );
      expect(text(r)).toBe('Hello Ada');
    });

    it('picks plural forms from n', () => {
      const r = render(
        <I18nProvider locale="en">
          <T k="test_days" p={{ n: 1 }} />
          <T k="test_days" p={{ n: 3 }} />
        </I18nProvider>,
      );
      expect(r.root.findAllByType(Text).map((n) => n.props.children)).toEqual(['1 day', '3 days']);
    });

    it('renders rich output under <Text>', () => {
      function Rich(): React.JSX.Element {
        const { rich } = useI18n();
        return (
          <Text>
            {rich('test_rich' as keyof typeof en, {
              b: (label) => <Text key="b">[{label}]</Text>,
              br: () => '\n',
            })}
          </Text>
        );
      }
      const r = render(
        <I18nProvider locale="en">
          <Rich />
        </I18nProvider>,
      );
      expect(r.root.findAllByType(Text).some((n) => n.props.children?.[0] === '[')).toBe(true);
      expect(JSON.stringify(r.toJSON())).toContain('terms');
    });
  });

  describe('re-detection on app foreground', () => {
    const saved = { ...CATALOGS };
    let handler: ((s: string) => void) | undefined;
    const remove = jest.fn();
    let allowRTL: jest.SpyInstance;

    beforeEach(() => {
      allowRTL = jest.spyOn(I18nManager, 'allowRTL').mockImplementation(() => undefined);
      CATALOGS.de = { ...en, common_loading: 'Lädt…' };
      CATALOGS.fr = { ...en, common_loading: 'Chargement…' };
      jest.spyOn(AppState, 'addEventListener').mockImplementation(((
        _: string,
        h: (s: string) => void,
      ) => {
        handler = h;
        return { remove };
      }) as never);
    });
    afterEach(() => {
      Object.assign(CATALOGS, saved);
      jest.restoreAllMocks();
    });

    it('renders nothing until the first detection settles', async () => {
      mockPreferred.mockResolvedValue(['de']);
      const r = render(
        <I18nProvider>
          <T k="common_loading" />
        </I18nProvider>,
      );
      expect(r.toJSON()).toBeNull();
      await act(async () => undefined);
      expect(text(r)).toBe('Lädt…');
    });

    it('switches t() output when the device language changes', async () => {
      mockPreferred.mockResolvedValue(['de']);
      let r!: ReactTestRenderer;
      await act(async () => {
        r = create(
          <I18nProvider>
            <T k="common_loading" />
          </I18nProvider>,
        );
      });
      expect(text(r)).toBe('Lädt…');

      mockPreferred.mockResolvedValue(['fr']);
      await act(async () => {
        handler?.('background');
      });
      expect(text(r)).toBe('Lädt…');
      await act(async () => {
        handler?.('active');
      });
      expect(text(r)).toBe('Chargement…');
      // iOS (the jest platform) always allows RTL; see rtl.ts.
      expect(allowRTL).toHaveBeenLastCalledWith(true);
    });

    it('stops listening on unmount', async () => {
      mockPreferred.mockResolvedValue(['de']);
      let r!: ReactTestRenderer;
      await act(async () => {
        r = create(
          <I18nProvider>
            <T k="common_loading" />
          </I18nProvider>,
        );
      });
      act(() => r.unmount());
      expect(remove).toHaveBeenCalled();
    });
  });

  describe('isRtl', () => {
    function Rtl(): React.JSX.Element {
      return <Text>{String(useI18n().isRtl)}</Text>;
    }

    it.each([false, true])('follows the live layout direction (I18nManager.isRTL=%s)', (live) => {
      const spy = jest.replaceProperty(I18nManager, 'isRTL', live);
      jest.spyOn(I18nManager, 'allowRTL').mockImplementation(() => undefined);
      const r = render(
        <I18nProvider locale="ar">
          <Rtl />
        </I18nProvider>,
      );
      expect(text(r)).toBe(String(live));
      spy.restore();
      jest.restoreAllMocks();
    });
  });

  describe('detection timeout', () => {
    const saved = { ...CATALOGS };
    beforeEach(() => {
      jest.useFakeTimers();
      CATALOGS.de = { ...en, common_loading: 'Lädt…' };
      jest.spyOn(AppState, 'addEventListener').mockImplementation((() => ({
        remove: jest.fn(),
      })) as never);
      jest.spyOn(I18nManager, 'allowRTL').mockImplementation(() => undefined);
    });
    afterEach(() => {
      Object.assign(CATALOGS, saved);
      jest.useRealTimers();
      jest.restoreAllMocks();
    });

    it('falls back to English when the native list never settles, then accepts a late answer', async () => {
      let resolve!: (l: readonly string[]) => void;
      mockPreferred.mockReturnValue(
        new Promise<readonly string[]>((r) => {
          resolve = r;
        }),
      );
      const r = render(
        <I18nProvider>
          <T k="common_loading" />
        </I18nProvider>,
      );
      expect(r.toJSON()).toBeNull();

      await act(async () => {
        jest.advanceTimersByTime(DETECTION_TIMEOUT_MS - 1);
      });
      expect(r.toJSON()).toBeNull();

      await act(async () => {
        jest.advanceTimersByTime(1);
      });
      expect(text(r)).toBe(en.common_loading);

      await act(async () => {
        resolve(['de']);
      });
      expect(text(r)).toBe('Lädt…');
    });
  });
});
