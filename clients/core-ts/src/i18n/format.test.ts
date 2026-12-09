import { describe, expect, it } from 'vitest';
import { formatMessage, tokenizeRich } from './format.js';
import type { Message } from './messages.js';

const CATALOG: Record<string, Message> = {
  plain: 'Choose a location',
  interp: 'No gateway in {country} via {proto}',
  nodes: { one: '{n} node', other: '{n} nodes' },
  ru_nodes: { one: '{n} узел', few: '{n} узла', many: '{n} узлов', other: '{n} узла' },
  ar_days: { zero: 'z', one: 'o', two: 't', few: 'f', many: 'm', other: 'x' },
};

describe('formatMessage', () => {
  it('returns plain strings verbatim', () => {
    expect(formatMessage(CATALOG, 'en', 'plain')).toBe('Choose a location');
  });
  it('interpolates {params}', () => {
    expect(formatMessage(CATALOG, 'en', 'interp', { country: 'Germany', proto: 'http' })).toBe(
      'No gateway in Germany via http',
    );
  });
  it('leaves unknown placeholders intact and unknown keys become the key', () => {
    expect(formatMessage(CATALOG, 'en', 'interp', { country: 'X' })).toBe(
      'No gateway in X via {proto}',
    );
    expect(formatMessage(CATALOG, 'en', 'missing_key')).toBe('missing_key');
  });
  it('selects English plurals on n', () => {
    expect(formatMessage(CATALOG, 'en', 'nodes', { n: 1 })).toBe('1 node');
    expect(formatMessage(CATALOG, 'en', 'nodes', { n: 4 })).toBe('4 nodes');
  });
  it('selects Russian one/few/many', () => {
    expect(formatMessage(CATALOG, 'ru', 'ru_nodes', { n: 1 })).toBe('1 узел');
    expect(formatMessage(CATALOG, 'ru', 'ru_nodes', { n: 3 })).toBe('3 узла');
    expect(formatMessage(CATALOG, 'ru', 'ru_nodes', { n: 5 })).toBe('5 узлов');
    expect(formatMessage(CATALOG, 'ru', 'ru_nodes', { n: 21 })).toBe('21 узел');
  });
  it('selects all six Arabic categories', () => {
    const at = (n: number) => formatMessage(CATALOG, 'ar', 'ar_days', { n });
    expect(at(0)).toBe('z');
    expect(at(1)).toBe('o');
    expect(at(2)).toBe('t');
    expect(at(3)).toBe('f');
    expect(at(11)).toBe('m');
    expect(at(100)).toBe('x');
  });
  it('falls back to other when a category is missing', () => {
    expect(formatMessage(CATALOG, 'ru', 'nodes', { n: 3 })).toBe('3 nodes');
  });
  it('uses other when n is absent or not a number', () => {
    expect(formatMessage(CATALOG, 'en', 'nodes')).toBe('{n} nodes');
    expect(formatMessage(CATALOG, 'en', 'nodes', { n: '1' })).toBe('1 nodes');
  });
});

describe('tokenizeRich', () => {
  it('splits text, content tags and void tags', () => {
    expect(tokenizeRich('a <b>x</b> c<br/>')).toEqual([
      { kind: 'text', text: 'a ' },
      { kind: 'tag', tag: 'b', label: 'x', raw: '<b>x</b>' },
      { kind: 'text', text: ' c' },
      { kind: 'tag', tag: 'br', label: '', raw: '<br/>' },
    ]);
  });
  it('keeps an unclosed tag as text', () => {
    expect(tokenizeRich('<b>x')).toEqual([{ kind: 'text', text: '<b>x' }]);
  });
  it('returns nothing for an empty string', () => {
    expect(tokenizeRich('')).toEqual([]);
  });
  it('handles repeated tags and is repeatable across calls', () => {
    const text = '<b>A</b> mid <b>B</b> end';
    const first = tokenizeRich(text);
    expect(first.filter((s) => s.kind === 'tag')).toHaveLength(2);
    expect(tokenizeRich(text)).toEqual(first);
  });
});
