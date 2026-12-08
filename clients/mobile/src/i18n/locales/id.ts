/**
 * Bahasa Indonesia (Indonesian).
 * AI-translated 2026-12-xx, not yet reviewed by a native speaker.
 *
 * Rules for reviewers:
 *  - Edit only the quoted values.
 *  - Keep every {param} and <tag> exactly as in English.
 *  - Keep CumulusVPN, WireGuard, Flux and FLUX in English.
 *  - Plural objects keep their category names.
 */
import type { Catalog } from '../index';
import { englishWithoutOnePlural } from '../stubs';
import { en } from './en';

export const id: Catalog = englishWithoutOnePlural(en) as Catalog;
