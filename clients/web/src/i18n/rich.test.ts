import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import type { Message } from '@cumulusvpn/core';
import { formatRich } from './rich';

const CATALOG: Record<string, Message> = {
  rich: 'Free at 100 KB/s; <up>upgrade</up> now',
  rich_repeat: '<b>A</b> mid <b>B</b> end {p}<br/>tail',
};

describe('formatRich', () => {
  it('substitutes tag handlers and keeps surrounding text', () => {
    const parts = formatRich(CATALOG, 'en', 'rich', { up: (label) => `[${label}]` });
    expect(parts.join('')).toBe('Free at 100 KB/s; [upgrade] now');
  });
  it('handles repeated tags, void tags, and params', () => {
    const parts = formatRich(
      CATALOG,
      'en',
      'rich_repeat',
      { b: (label) => `(${label})`, br: () => '|' },
      { p: 'P' },
    );
    expect(parts.join('')).toBe('(A) mid (B) end P|tail');
  });
  it('leaves unhandled tags as literal text', () => {
    const parts = formatRich(CATALOG, 'en', 'rich', {});
    expect(parts.join('')).toBe('Free at 100 KB/s; <up>upgrade</up> now');
  });
  it('pushes string results bare and wraps elements in a keyed Fragment', () => {
    const parts = formatRich(
      CATALOG,
      'en',
      'rich_repeat',
      { b: (label) => createElement('i', null, label), br: () => '|' },
      { p: 'P' },
    );
    expect(parts).toHaveLength(6);
    expect(parts[3]).toBe(' end P');
    expect(parts[4]).toBe('|');
    const first = parts[0] as unknown as { key: string; type: symbol };
    const second = parts[2] as unknown as { key: string };
    expect(first.type).toBe(Symbol.for('react.fragment'));
    expect([first.key, second.key]).toEqual(['0', '1']);
  });
});
