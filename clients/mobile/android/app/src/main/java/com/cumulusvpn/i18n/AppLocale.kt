package com.cumulusvpn.i18n

import android.app.LocaleManager
import android.content.Context
import android.os.Build
import android.os.LocaleList
import com.facebook.react.modules.i18nmanager.I18nUtil

/** The app's effective language list, and the layout direction that follows from it. */
object AppLocale {
    /**
     * The 26 app languages, aliases and right-to-left languages. Same lists as core's
     * `SUPPORTED_LOCALES`, `LEGACY_ALIASES` and `RTL_LOCALES`
     * (clients/core-ts/src/i18n/locales.ts); keep them in step (src/i18n/appLocaleLists.test.ts
     * fails when they differ).
     */
    private val SUPPORTED = setOf(
        "en", "es", "pt", "fr", "de", "it", "nl", "pl", "el", "uk", "ru", "tr", "sv",
        "da", "nb", "fi", "ar", "fa", "sw", "hi", "id", "th", "vi", "zh", "ja", "ko",
    )
    private val ALIASES = mapOf("no" to "nb", "nn" to "nb", "in" to "id")
    private val RTL_LANGUAGES = setOf("ar", "fa")

    /**
     * The app language for a preferred-language list, by the same rule as core's
     * `detectLocale`, so the layout direction always matches the text language: the
     * first tag that is a supported language, exactly, by its first subtag, or by an
     * alias; else "en". Examples (also in AppLocaleTest and core's detect tests):
     *
     *   [ar-EG]              -> ar  (RTL)
     *   [xx-YY, fa-IR, en]   -> fa  (RTL; first entry unsupported, skipped)
     *   [cy-GB, ar]          -> ar  (RTL)
     *   [en-US, ar]          -> en  (LTR; first supported wins)
     *   [zh-Hant-TW]         -> zh,  [zh-Hans-CN] -> zh
     *   [no-NO]              -> nb,  [nn] -> nb,  [in] -> id
     *   [cy, xx]  or  []     -> en
     */
    fun appLanguage(tags: List<String>): String {
        for (tag in tags) {
            val lower = tag.lowercase()
            if (lower in SUPPORTED) return lower
            val prefix = lower.substringBefore('-')
            if (prefix in SUPPORTED) return prefix
            ALIASES[prefix]?.let { return it }
        }
        return "en"
    }

    /** Whether the app language for this list lays out right to left. */
    fun isRtl(tags: List<String>): Boolean = appLanguage(tags) in RTL_LANGUAGES

    /**
     * The per-app language chosen in system Settings (API 33+, LocaleManager), or else
     * the system language list. Below API 33 the system offers no per-app language and
     * the app never sets one through AppCompat, so the system list is the effective one.
     */
    fun preferred(context: Context): LocaleList {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val app = context.getSystemService(LocaleManager::class.java)?.applicationLocales
            if (app != null && !app.isEmpty) {
                return app
            }
        }
        return LocaleList.getDefault()
    }

    /**
     * Sets React Native's layout direction from the app's language. Call before React
     * Native starts. RN on Android otherwise judges RTL from
     * `Locale.getAvailableLocales()[0]` (the first ICU locale), not the user's language,
     * so Arabic and Persian would never mirror. Writes both ways: a switch back to an
     * LTR language turns the forced RTL off again, and RTL is allowed only for an RTL
     * app language, so an LTR language stays LTR on an RTL device (as JS
     * `syncLayoutDirection` does). Takes effect on the next start of
     * React Native, as on iOS.
     */
    fun applyLayoutDirection(context: Context) {
        val locales = preferred(context)
        val isRtl = isRtl((0 until locales.size()).map { locales[it].toLanguageTag() })
        val util = I18nUtil.instance
        util.allowRTL(context, isRtl)
        util.forceRTL(context, isRtl)
    }
}
