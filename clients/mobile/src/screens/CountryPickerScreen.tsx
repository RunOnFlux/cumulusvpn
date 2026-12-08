/**
 * Location picker — two levels:
 *   1. a SORTED (A–Z, favourites first) list of countries, each showing how many
 *      cities / nodes it has;
 *   2. tap a multi-city country to drill into its cities and pick one.
 *
 * A single-city country selects directly (no pointless drill). Multi-hop
 * entry/exit reuse this at the country level only (no `locations` → flat).
 */
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Text, TextInput } from '../components/Text';
import { gatewayQuality } from '@cumulusvpn/core';
import type { QualityTone } from '@cumulusvpn/core';
import type { Country } from '../lib/gateways';
import { compareNames, countryName, foldForSearch, matchesCountryQuery } from '../i18n/countries';
import { formatNumber } from '../i18n/format';
import { useI18n } from '../i18n/I18nProvider';
import { backChevronFor, chevronFor } from '../i18n/rtl';
import { qualityKey } from '../i18n/quality';
import { color, font, radius, space } from '../theme/tokens';

/** Quality-tone → accent colour (green best … red busiest). */
const TONE_COLOR: Record<QualityTone, string> = {
  excellent: color.green,
  good: color.cyan,
  fair: color.amber,
  busy: color.red,
};

interface Props {
  /** Country-level rows (level 1). */
  readonly countries: readonly Country[];
  /**
   * City-level rows (level 2). When provided, multi-city countries drill into
   * their cities. Absent → flat country selection (multi-hop entry/exit).
   */
  readonly locations?: readonly Country[];
  /** Currently-selected id (a city id for single-hop, a country code otherwise). */
  readonly selectedCode: string | null;
  readonly onSelect: (id: string) => void;
  readonly onClose: () => void;
  /** Re-run discovery + an active latency re-test of the fleet. */
  readonly onRefresh: () => Promise<void>;
  /** True while an automatic background discovery is in flight. */
  readonly discovering?: boolean;
  /** Choose "Automatic" (nearest). When set, an Auto row shows; null = active. */
  readonly onSelectAuto?: () => void;
  /** Favorited country codes (surfaced first). */
  readonly favorites: readonly string[];
  /** Pin/unpin a country. */
  readonly onToggleFavorite: (code: string) => void;
  /**
   * Show an "Any city" row atop the city list that selects the WHOLE country
   * (its bare code). Both the single-hop picker and multi-hop entry/exit
   * resolve a bare code to country-wide selection (least-loaded node anywhere
   * in the country).
   */
  readonly allowWholeCountry?: boolean;
}

export function CountryPickerScreen({
  countries,
  locations,
  selectedCode,
  onSelect,
  onClose,
  onRefresh,
  discovering = false,
  onSelectAuto,
  favorites,
  onToggleFavorite,
  allowWholeCountry = false,
}: Props): React.JSX.Element {
  const { t, locale, isRtl } = useI18n();
  /** "12 ms · 20% load" (or "— ms" before the first ping). */
  const qualitySub = (latencyMs: number | null, loadPct: number): string =>
    t('picker_quality_sub', {
      ping: latencyMs === null ? '—' : formatNumber(latencyMs, locale),
      load: formatNumber(loadPct, locale),
    });
  const [query, setQuery] = useState('');
  const [openCc, setOpenCc] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const busy = refreshing || discovering;

  const twoLevel = !!locations && locations.length > 0;
  const citiesFor = useCallback(
    (cc: string): Country[] => (locations ?? []).filter((l) => l.code === cc),
    [locations],
  );

  const doRefresh = async (): Promise<void> => {
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  /** A country row counts as selected if it — or one of its cities — is chosen. */
  const countrySelected = (cc: string): boolean =>
    selectedCode === cc || (selectedCode?.startsWith(`${cc}:`) ?? false);

  const select = (id: string): void => {
    onSelect(id);
    onClose();
  };

  const tapCountry = (country: Country): void => {
    if (twoLevel) {
      const cities = citiesFor(country.code);
      if (cities.length > 1) {
        setOpenCc(country.code);
        return;
      }
      if (cities[0]) {
        select(cities[0].id);
        return;
      }
    }
    select(country.id);
  };

  // Level 1 list: countries filtered by the search, sorted A–Z, favourites
  // first. Declared before the level-2 early return so hook order is stable.
  const filtered = useMemo(() => {
    const q = foldForSearch(query.trim());
    // Country names match in the app language, in English and by ISO code;
    // city names are English.
    const matched = q
      ? countries.filter(
          (c) =>
            matchesCountryQuery(c.code, q, locale) ||
            foldForSearch(c.city).includes(q) ||
            citiesFor(c.code).some((l) => foldForSearch(l.city).includes(q)),
        )
      : countries;
    // A-Z in the displayed language (cities stay English, so level 2 is unchanged).
    const sorted = [...matched].sort((a, b) =>
      compareNames(countryName(a.code, locale), countryName(b.code, locale), locale),
    );
    const fav = sorted.filter((c) => favorites.includes(c.code));
    const rest = sorted.filter((c) => !favorites.includes(c.code));
    return [...fav, ...rest];
  }, [countries, query, favorites, citiesFor, locale]);

  // ---- Level 2: cities of a country -------------------------------------
  if (openCc && twoLevel) {
    const country = countries.find((c) => c.code === openCc);
    const cities = [...citiesFor(openCc)].sort((a, b) =>
      (a.city || a.name).localeCompare(b.city || b.name),
    );
    return (
      <View style={styles.root}>
        <View style={styles.header}>
          <Pressable
            onPress={() => setOpenCc(null)}
            accessibilityRole="button"
            hitSlop={12}
            style={styles.backBtn}
          >
            <Text style={styles.back}>{backChevronFor(isRtl)}</Text>
            <Text
              style={styles.title}
              numberOfLines={2}
              adjustsFontSizeToFit
              minimumFontScale={0.6}
            >
              {country?.flag} {country ? countryName(country.code, locale) : openCc}
            </Text>
          </Pressable>
          <Pressable onPress={onClose} accessibilityRole="button" hitSlop={12}>
            <Text style={styles.done}>{t('picker_done')}</Text>
          </Pressable>
        </View>
        <Text style={styles.sectionLabel}>{t('picker_city_count', { n: cities.length })}</Text>
        <FlatList
          data={cities}
          keyExtractor={(c) => c.id}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={
            allowWholeCountry && country ? (
              <Pressable
                style={[styles.row, country.id === selectedCode && styles.rowSelected]}
                onPress={() => select(country.id)}
                accessibilityRole="button"
                accessibilityLabel={t('picker_any_city_in', {
                  country: countryName(country.code, locale),
                })}
              >
                <View style={styles.cityDot} />
                <View style={styles.meta}>
                  <Text style={styles.name}>{t('picker_any_city')}</Text>
                  <Text style={styles.sub}>
                    {t('picker_whole_country', {
                      nodes: t('common_node_count', { n: country.nodeCount }),
                    })}
                  </Text>
                </View>
              </Pressable>
            ) : undefined
          }
          renderItem={({ item }) => {
            const q = gatewayQuality(item.latencyMs, item.best.load);
            const measured = item.latencyMs !== null;
            const toneColor = measured ? TONE_COLOR[q.tone] : color.inkFaint;
            const toneLabel = t(measured ? qualityKey(q.tone) : 'quality_untested');
            return (
              <Pressable
                style={[styles.row, item.id === selectedCode && styles.rowSelected]}
                onPress={() => select(item.id)}
                accessibilityRole="button"
              >
                <View style={styles.cityDot} />
                <View style={styles.meta}>
                  <Text style={styles.name}>{item.city || countryName(item.code, locale)}</Text>
                  <Text style={styles.sub}>{t('common_node_count', { n: item.nodeCount })}</Text>
                </View>
                <View style={styles.qual}>
                  <View style={styles.qualTop}>
                    <View style={[styles.qualDot, { backgroundColor: toneColor }]} />
                    <Text style={[styles.qualLabel, { color: toneColor }]}>{toneLabel}</Text>
                  </View>
                  <Text style={styles.qualSub}>{qualitySub(item.latencyMs, q.loadPct)}</Text>
                </View>
              </Pressable>
            );
          }}
        />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.6}>
          {t('picker_title')}
        </Text>
        <View style={styles.headerRight}>
          <Pressable
            onPress={busy ? undefined : () => void doRefresh()}
            accessibilityRole="button"
            hitSlop={10}
          >
            {busy ? (
              <ActivityIndicator size="small" color={color.cyan} />
            ) : (
              <Text style={styles.retest}>{t('picker_retest')}</Text>
            )}
          </Pressable>
          <Pressable onPress={onClose} accessibilityRole="button" hitSlop={12}>
            <Text style={styles.done}>{t('picker_done')}</Text>
          </Pressable>
        </View>
      </View>

      <TextInput
        style={styles.search}
        placeholder={t('picker_search_placeholder', { n: countries.length })}
        placeholderTextColor={color.inkFaint}
        value={query}
        onChangeText={setQuery}
        autoCorrect={false}
        autoCapitalize="none"
      />

      {/* The search field is above the list, so the keyboard covers the list's
          last rows: iOS insets the list by the keyboard; Android gets the same
          from the KeyboardAvoidingView in App.tsx shrinking this screen. */}
      <FlatList
        data={filtered}
        keyExtractor={(c) => c.id}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        ListHeaderComponent={
          onSelectAuto && query.trim() === '' ? (
            <Pressable
              style={[styles.row, styles.autoRow, selectedCode === null && styles.rowSelected]}
              onPress={() => {
                onSelectAuto();
                onClose();
              }}
              accessibilityRole="button"
            >
              <Text style={styles.flag}>⚡</Text>
              <View style={styles.meta}>
                <Text style={styles.name}>{t('picker_auto_title')}</Text>
                <Text style={styles.sub}>{t('picker_auto_sub')}</Text>
              </View>
              {selectedCode === null ? <Text style={styles.autoCheck}>✓</Text> : null}
            </Pressable>
          ) : undefined
        }
        ListEmptyComponent={<Text style={styles.empty}>{t('picker_empty')}</Text>}
        renderItem={({ item }) => {
          const cityCount = twoLevel ? citiesFor(item.code).length : 0;
          const drillable = cityCount > 1;
          const q = gatewayQuality(item.latencyMs, item.best.load);
          // Unmeasured latency scores neutral inside gatewayQuality, so an idle
          // node reads "Excellent" before it has ever answered a ping. Say
          // "Untested" instead — this list exists to be trusted when choosing.
          const measured = item.latencyMs !== null;
          const toneColor = measured ? TONE_COLOR[q.tone] : color.inkFaint;
          const toneLabel = t(measured ? qualityKey(q.tone) : 'quality_untested');
          const pinned = favorites.includes(item.code);
          return (
            <Pressable
              style={[styles.row, countrySelected(item.code) && styles.rowSelected]}
              onPress={() => tapCountry(item)}
              accessibilityRole="button"
            >
              <Pressable
                onPress={() => onToggleFavorite(item.code)}
                accessibilityRole="button"
                accessibilityLabel={pinned ? t('picker_unpin') : t('picker_pin')}
                hitSlop={8}
              >
                <Text style={[styles.star, pinned && styles.starOn]}>{pinned ? '★' : '☆'}</Text>
              </Pressable>
              <Text style={styles.flag}>{item.flag}</Text>
              <View style={styles.meta}>
                <Text style={styles.name}>{countryName(item.code, locale)}</Text>
                <Text style={styles.sub}>
                  {drillable
                    ? t('picker_row_multi', {
                        cities: t('picker_city_count', { n: cityCount }),
                        nodes: t('common_node_count', { n: item.nodeCount }),
                      })
                    : t('picker_row_single', {
                        nodes: t('common_node_count', { n: item.nodeCount }),
                        city: item.city,
                      })}
                </Text>
              </View>
              {/* Quality on EVERY row, multi-city included. A drillable row used
                  to show only a chevron, so the countries with the most nodes —
                  the ones most worth picking — were the ones you could learn
                  nothing about without opening them. The numbers describe the
                  country's BEST node (see `bestOf` in lib/gateways), which is
                  also the node we enroll at, so the row is honest about what
                  you get if you tap it. The chevron still marks "there are
                  cities inside". */}
              <View style={styles.qual}>
                <View style={styles.qualTop}>
                  <View style={[styles.qualDot, { backgroundColor: toneColor }]} />
                  <Text style={[styles.qualLabel, { color: toneColor }]}>{toneLabel}</Text>
                </View>
                <Text style={styles.qualSub}>{qualitySub(item.latencyMs, q.loadPct)}</Text>
              </View>
              {/* Always occupy the chevron column, draw the glyph only when the
                  row drills into cities. Rendering it conditionally made the
                  quality block jump left on drillable rows, so the right edge
                  came out ragged between neighbouring rows. */}
              <View style={styles.chevronSlot}>
                {drillable && <Text style={styles.chevron}>{chevronFor(isRtl)}</Text>}
              </View>
            </Pressable>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, paddingHorizontal: space.xl, paddingTop: space.sm },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.md,
    marginTop: space.sm,
    marginBottom: space.md,
  },
  title: { color: color.ink, fontWeight: '700', fontSize: 17, flexShrink: 1 },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, flexShrink: 1 },
  back: { color: color.cyan, fontSize: 28, fontWeight: '400', marginTop: -2 },
  sectionLabel: {
    color: color.inkFaint,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: space.sm,
  },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: space.lg },
  retest: { color: color.inkMuted, fontWeight: '600', fontSize: 13 },
  done: { color: color.cyan, fontWeight: '600', fontSize: 15 },
  search: {
    backgroundColor: color.glass,
    borderColor: color.hairline,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: space.md,
    paddingVertical: 10,
    color: color.ink,
    fontSize: 14,
    marginBottom: space.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: space.md,
    borderRadius: radius.sm,
    gap: space.md,
  },
  rowSelected: {
    backgroundColor: color.glass,
    borderColor: 'rgba(52,228,218,0.4)',
    borderWidth: 1,
  },
  autoRow: { marginBottom: space.xs },
  autoCheck: { color: color.cyan, fontSize: 16, fontWeight: '700' },
  star: { fontSize: 17, color: color.inkFaint },
  starOn: { color: color.amber },
  flag: { fontSize: 24 },
  cityDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: color.cyan, marginStart: 8 },
  meta: { flex: 1 },
  name: { color: color.ink, fontSize: 15, fontWeight: '600' },
  sub: { color: color.inkDim, fontSize: 12, marginTop: 2 },
  chevron: { color: color.inkFaint, fontSize: 22, fontWeight: '400' },
  chevronSlot: { width: 14, alignItems: 'center', justifyContent: 'center' },
  qual: { alignItems: 'flex-end' },
  qualTop: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  qualDot: { width: 7, height: 7, borderRadius: 4 },
  qualLabel: { fontSize: 12.5, fontWeight: '600' },
  qualSub: { fontFamily: font.mono, fontSize: 10.5, color: color.inkFaint, marginTop: 2 },
  empty: { color: color.inkDim, textAlign: 'center', marginTop: 40, fontSize: 14 },
});
