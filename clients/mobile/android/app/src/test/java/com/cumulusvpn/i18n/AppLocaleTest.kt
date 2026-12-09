package com.cumulusvpn.i18n

import org.junit.Assert.assertEquals
import org.junit.Test

/**
 * The native layout direction follows the same language rule as core's
 * `detectLocale` (first supported entry of the preferred list, with aliases, else
 * en), so text language and layout direction never disagree. Same table as
 * clients/mobile/src/i18n/detect.test.tsx ("same rule as AppLocale.kt").
 */
class AppLocaleTest {
    private val table = listOf(
        listOf("ar-EG") to "ar",
        listOf("fa-IR") to "fa",
        listOf("xx-YY", "fa-IR", "en") to "fa",
        listOf("cy-GB", "ar") to "ar",
        listOf("en-US", "ar") to "en",
        listOf("de-DE", "fa") to "de",
        listOf("zh-Hant-TW") to "zh",
        listOf("zh-Hans-CN") to "zh",
        listOf("pt-BR") to "pt",
        listOf("no-NO") to "nb",
        listOf("nn") to "nb",
        listOf("in") to "id",
        listOf("AR") to "ar",
        listOf("cy", "xx") to "en",
        emptyList<String>() to "en",
    )

    @Test
    fun appLanguageMatchesDetectLocale() {
        for ((tags, want) in table) {
            assertEquals("$tags", want, AppLocale.appLanguage(tags))
        }
    }

    @Test
    fun rtlOnlyWhenTheAppLanguageIsArabicOrPersian() {
        for ((tags, want) in table) {
            assertEquals("$tags", want == "ar" || want == "fa", AppLocale.isRtl(tags))
        }
    }
}
