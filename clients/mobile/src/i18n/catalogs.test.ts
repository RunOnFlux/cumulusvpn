import { checkCatalogParity } from '@cumulusvpn/core';
import { CATALOGS, SUPPORTED_LOCALES, en } from './index';

describe('catalogs', () => {
  it('has a catalog for every supported locale', () => {
    expect(Object.keys(CATALOGS).sort()).toEqual([...SUPPORTED_LOCALES].sort());
    expect(SUPPORTED_LOCALES).toHaveLength(26);
  });

  it.each(SUPPORTED_LOCALES)('%s matches the English keys, params and tags', (locale) => {
    expect(checkCatalogParity(en, CATALOGS[locale], locale)).toEqual([]);
  });
});
