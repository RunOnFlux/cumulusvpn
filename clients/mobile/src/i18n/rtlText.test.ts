/**
 * Guard: an Arabic or Persian string that starts with a Latin word ("CumulusVPN …",
 * "VPN …", "{n} ms") must start with U+200F RIGHT-TO-LEFT MARK.
 *
 * Android (and iOS natural alignment) picks a paragraph's base direction from its
 * first strong character. Without the mark, such a sentence is laid out left to
 * right and its Arabic words come out in the wrong order. `{params}` and `<tags>`
 * are skipped when looking for the first strong character, as the brief for this
 * guard asks: a leading `{n}` is a number (no direction of its own).
 *
 * Write the mark as the escape `‏` in the catalogs so reviewers can see it.
 */
import { RTL_LOCALES } from '@cumulusvpn/core';
import type { Message } from '@cumulusvpn/core';
import { CATALOGS } from './index';

const RLM = '‏';

/**
 * Keys exempt, each with the reason. Only for text that is meant to read left to
 * right as a whole, never for a sentence.
 */
const RLM_EXEMPT: Readonly<Record<string, string>> = {
  identity_key_placeholder:
    'placeholder of a left-to-right code field ("CVPN-…"); an RLM would move the ellipsis to the left',
  upgrade_voucher_placeholder:
    'placeholder of a left-to-right code field ("CVPN-XXXXX-XXXXX"), kept like the key placeholder',
  upgrade_crypto_amount:
    'selectable value users copy into a wallet; it must hold no bidi control characters',
};

/** The first letter after dropping `{params}` and `<tags>`, or null if there is none. */
export function firstStrong(text: string): string | null {
  const bare = text.replace(/\{[^}]*\}/g, '').replace(/<[^>]*>/g, '');
  return bare.match(/\p{L}/u)?.[0] ?? null;
}

function forms(message: Message): [string, string][] {
  return typeof message === 'string' ? [['', message]] : Object.entries(message);
}

describe('RTL catalogs mark Latin-led strings', () => {
  it('finds the first strong character past params and tags', () => {
    expect(firstStrong('{n} ms')).toBe('m');
    expect(firstStrong('<b>VPN</b> لامركزية')).toBe('V');
    expect(firstStrong('{n} عقدة')).toBe('ع');
    expect(firstStrong('{n} · —')).toBeNull();
  });

  for (const locale of RTL_LOCALES) {
    it(`${locale}: every value led by a non-Arabic letter starts with U+200F`, () => {
      const catalog = CATALOGS[locale] as Readonly<Record<string, Message>>;
      const missing: string[] = [];
      for (const [key, message] of Object.entries(catalog)) {
        if (key in RLM_EXEMPT) continue;
        for (const [form, text] of forms(message)) {
          const first = firstStrong(text);
          if (first && !/\p{Script=Arabic}/u.test(first) && !text.startsWith(RLM)) {
            missing.push(form ? `${key}.${form}` : key);
          }
        }
      }
      expect(missing).toEqual([]);
    });

    it(`${locale}: no Arabic-led value carries a needless mark`, () => {
      const catalog = CATALOGS[locale] as Readonly<Record<string, Message>>;
      const needless = Object.entries(catalog).flatMap(([key, message]) =>
        forms(message)
          .filter(([, text]) => {
            const first = firstStrong(text);
            return text.startsWith(RLM) && first !== null && /\p{Script=Arabic}/u.test(first);
          })
          .map(([form]) => (form ? `${key}.${form}` : key)),
      );
      expect(needless).toEqual([]);
    });
  }
});

/**
 * A number with a Latin unit ("{n} ms", "100 KB/s", "~1.3–1.6×", "{price} FLUX")
 * reads "ms 206" in right-to-left text unless it sits in a U+2066 ... U+2069
 * left-to-right isolate (see isolateLtr in format.ts). English carries no isolate.
 */
describe('RTL catalogs keep number + unit in left-to-right order', () => {
  const LRI = '\u2066';
  const PDI = '\u2069';
  /** A number or `{param}`, then a space (also no-break or narrow no-break) and a Latin unit, or ×. */
  const NUMBER_UNIT = /(?:[\d.,~–]+|\{[a-z]+\})(?:[ \u00A0\u202F](?:ms|KB\/s|FLUX)\b|×)/g;
  /** The text with every isolate's contents removed. */
  const outsideIsolates = (text: string): string =>
    text.replace(new RegExp(`${LRI}[^${PDI}]*${PDI}`, 'g'), '');

  it('finds the values it guards', () => {
    expect('{n} ms · 100 KB/s · ~1.3–1.6× · {price} FLUX'.match(NUMBER_UNIT)).toHaveLength(4);
    expect('100\u00A0KB/s'.match(NUMBER_UNIT)).toHaveLength(1);
    expect(outsideIsolates(`a ${LRI}{n} ms${PDI} b`)).toBe('a  b');
  });

  for (const locale of RTL_LOCALES) {
    it(`${locale}: ms, KB/s, × and FLUX prices sit in an LTR isolate`, () => {
      const loose: string[] = [];
      for (const [key, message] of Object.entries(CATALOGS[locale])) {
        for (const [form, text] of forms(message as Message)) {
          // The prepay sentence ("{total} FLUX = {n} months") is a sentence, not a value.
          // The crypto amount is selectable and copied into wallets, so it stays plain.
          if (key === 'upgrade_crypto_prepay_tip' || key === 'upgrade_crypto_amount') {
            continue;
          }
          if (outsideIsolates(text).match(NUMBER_UNIT)) {
            loose.push(`${key}${form ? `.${form}` : ''}`);
          }
        }
      }
      expect(loose).toEqual([]);
    });
  }

  it('no left-to-right catalog carries a bidi mark or isolate (only ar and fa may)', () => {
    const leaked: string[] = [];
    for (const [locale, catalog] of Object.entries(CATALOGS)) {
      if ((RTL_LOCALES as readonly string[]).includes(locale)) continue;
      for (const [key, message] of Object.entries(catalog)) {
        for (const [form, text] of forms(message as Message)) {
          if (/[\u200E\u200F\u2066-\u2069]/.test(text)) {
            leaked.push(`${locale}.${key}${form ? `.${form}` : ''}`);
          }
        }
      }
    }
    expect(leaked).toEqual([]);
  });
});

/**
 * "‹" (U+2039) is Bidi_Mirrored. As the last character of an Arabic or Persian
 * paragraph it resolves to right-to-left and is drawn mirrored, i.e. as "›". The
 * catalogs therefore write the forward chevron "›" (U+203A), which is drawn "‹",
 * pointing toward the end of the line like the row chevrons (chevronFor in rtl.ts).
 */
describe('RTL catalogs write the forward chevron', () => {
  for (const locale of RTL_LOCALES) {
    it(`${locale}: no value contains U+2039`, () => {
      const bad: string[] = [];
      for (const [key, message] of Object.entries(CATALOGS[locale])) {
        for (const [form, text] of forms(message as Message)) {
          if (text.includes('\u2039')) bad.push(`${key}${form ? `.${form}` : ''}`);
        }
      }
      expect(bad).toEqual([]);
    });
  }
});

/** The crypto amount is selectable and copied into wallet apps: plain "{price} FLUX". */
describe('the copyable crypto amount is plain text', () => {
  for (const locale of RTL_LOCALES) {
    it(`${locale}: upgrade_crypto_amount is exactly "{price} FLUX"`, () => {
      expect(CATALOGS[locale].upgrade_crypto_amount).toBe('{price} FLUX');
    });
  }
});
