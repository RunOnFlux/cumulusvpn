/**
 * AppLocale.kt keeps its own copy of core's locale lists (it runs before React
 * Native starts). This test fails when the Kotlin lists and core's differ, so the
 * native layout direction cannot drift from the text language.
 */
import { RTL_LOCALES, SUPPORTED_LOCALES } from '@cumulusvpn/core';

// The app's tsconfig has no Node types (see noLiterals.test.ts); jest provides these.
declare const __dirname: string;
const fs = jest.requireActual('fs') as {
  readFileSync(file: string, encoding: 'utf8'): string;
};
const path = jest.requireActual('path') as { resolve(...parts: string[]): string };

const kotlin = fs.readFileSync(
  path.resolve(__dirname, '../../android/app/src/main/java/com/cumulusvpn/i18n/AppLocale.kt'),
  'utf8',
);
const coreLocales = fs.readFileSync(
  path.resolve(__dirname, '../../../core-ts/src/i18n/locales.ts'),
  'utf8',
);

/** The text of `private val NAME = ...(...)` in the Kotlin source. */
function kotlinBlock(name: string): string {
  const m = kotlin.match(new RegExp(`private val ${name} = \\w+\\(([^)]*)\\)`));
  if (!m) throw new Error(`AppLocale.kt has no "${name}" list`);
  return m[1]!;
}

const quoted = (text: string): string[] => [...text.matchAll(/"([^"]+)"/g)].map((m) => m[1]!);

describe('AppLocale.kt lists match core', () => {
  it('SUPPORTED is core SUPPORTED_LOCALES', () => {
    expect(quoted(kotlinBlock('SUPPORTED')).sort()).toEqual([...SUPPORTED_LOCALES].sort());
  });

  it('RTL_LANGUAGES is core RTL_LOCALES', () => {
    expect(quoted(kotlinBlock('RTL_LANGUAGES')).sort()).toEqual([...RTL_LOCALES].sort());
  });

  it('ALIASES is core LEGACY_ALIASES (not exported, so read from its source)', () => {
    const core = coreLocales.match(/LEGACY_ALIASES[^=]*=\s*\{([^}]*)\}/);
    expect(core).not.toBeNull();
    const coreAliases = [...core![1]!.matchAll(/(\w+)\s*:\s*'([^']+)'/g)]
      .map((m) => `${m[1]}>${m[2]}`)
      .sort();
    const kotlinAliases = [...kotlinBlock('ALIASES').matchAll(/"([^"]+)"\s+to\s+"([^"]+)"/g)]
      .map((m) => `${m[1]}>${m[2]}`)
      .sort();
    expect(coreAliases.length).toBeGreaterThan(0);
    expect(kotlinAliases).toEqual(coreAliases);
  });
});
