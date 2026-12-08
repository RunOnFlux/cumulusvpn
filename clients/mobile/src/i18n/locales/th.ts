import type { Catalog } from '../index';
import { englishWithoutOnePlural } from '../stubs';
import { en } from './en';

export const th: Catalog = englishWithoutOnePlural(en) as Catalog;
