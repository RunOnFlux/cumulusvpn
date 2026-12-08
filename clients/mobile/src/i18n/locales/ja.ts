import type { Catalog } from '../index';
import { englishWithoutOnePlural } from '../stubs';
import { en } from './en';

export const ja: Catalog = englishWithoutOnePlural(en) as Catalog;
