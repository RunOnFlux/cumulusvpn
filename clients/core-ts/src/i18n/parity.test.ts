import { describe, expect, it } from 'vitest';
import type { Message } from './messages.js';
import { checkCatalogParity } from './parity.js';

const SOURCE: Record<string, Message> = {
  plain: 'Choose a location',
  count: { one: '{n} node', other: '{n} nodes' },
  rich: 'Free; <up>upgrade</up> now{br}',
  rich_void: 'line<br/>break',
};

describe('checkCatalogParity', () => {
  it('returns nothing for identical catalogs', () => {
    expect(checkCatalogParity(SOURCE, { ...SOURCE }, 'en')).toEqual([]);
  });

  it('accepts a legitimate translation with locale plural categories', () => {
    const ru: Record<string, Message> = {
      ...SOURCE,
      count: { one: '{n} узел', few: '{n} узла', many: '{n} узлов', other: '{n} узла' },
    };
    expect(checkCatalogParity(SOURCE, ru, 'ru')).toEqual([]);
  });

  it('flags a dropped {n}', () => {
    const target = { ...SOURCE, count: { one: 'a node', other: 'nodes' } };
    const problems = checkCatalogParity(SOURCE, target, 'en');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('count');
  });

  it('allows one plural form to omit {n} while another keeps it', () => {
    const target = { ...SOURCE, count: { one: 'a node', other: '{n} nodes' } };
    expect(checkCatalogParity(SOURCE, target, 'en')).toEqual([]);
  });

  it('flags a renamed tag', () => {
    const target = { ...SOURCE, rich: 'Free; <i>upgrade</i> now{br}' };
    const problems = checkCatalogParity(SOURCE, target, 'en');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('rich');
  });

  it('flags an extra key', () => {
    const problems = checkCatalogParity(SOURCE, { ...SOURCE, bonus: 'x' }, 'en');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('bonus');
  });

  it('flags a missing key', () => {
    const target: Record<string, Message> = { ...SOURCE };
    delete target.plain;
    const problems = checkCatalogParity(SOURCE, target, 'en');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('plain');
  });

  it('flags a plural category the locale does not have', () => {
    const target = {
      ...SOURCE,
      count: { one: '{n} node', few: '{n} nodes', other: '{n} nodes' },
    };
    const problems = checkCatalogParity(SOURCE, target, 'en');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('count');
  });

  it('flags a plural without other', () => {
    const target = { ...SOURCE, count: { one: '{n} node' } } as unknown as Record<string, Message>;
    const problems = checkCatalogParity(SOURCE, target, 'en');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('count');
  });

  it('flags a tag left unmatched after rendering', () => {
    const target = { ...SOURCE, rich: 'Free; <up>upgrade now{br}' };
    const problems = checkCatalogParity(SOURCE, target, 'en');
    expect(problems.length).toBeGreaterThan(0);
    expect(problems.every((p) => p.includes('rich'))).toBe(true);
  });

  it('flags a tag nested inside another tag, whose label would show it literally', () => {
    const problems = checkCatalogParity({ a: '<b>x</b><br/>y' }, { a: '<b>x<br/></b>y' }, 'de');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('de.a');
  });

  it('flags a plural source key translated as a plain string', () => {
    const target = { ...SOURCE, count: '{n} Knoten' };
    const problems = checkCatalogParity(SOURCE, target, 'de');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('de.count');
    expect(problems[0]).toContain('plural');
  });

  it('flags a plain source key translated as a plural', () => {
    const target = { ...SOURCE, plain: { one: 'Ort wählen', other: 'Orte wählen' } };
    const problems = checkCatalogParity(SOURCE, target, 'de');
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain('de.plain');
    expect(problems[0]).toContain('plain string');
  });
});
