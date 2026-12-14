package com.cumulusvpn.i18n

import android.app.LocaleManager
import android.content.Context
import android.os.Build
import android.os.LocaleList
import androidx.appcompat.app.AppCompatDelegate
import androidx.core.os.LocaleListCompat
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

    /** Where the in-app language choice is kept below API 33 (no system per-app language). */
    private const val PREFS = "cumulus_app_locale"
    private const val PREFS_KEY = "tags"

    /**
     * The per-app language the user chose, or null for "follow the phone". API 33+: the
     * platform value (LocaleManager), which the in-app picker and the system App
     * languages page both write, so they never disagree. Older: the in-app picker's
     * choice, kept in SharedPreferences because these versions have no system setting.
     */
    fun chosen(context: Context): LocaleList? {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val app = context.getSystemService(LocaleManager::class.java)?.applicationLocales
            return if (app != null && !app.isEmpty) app else null
        }
        val tags = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(PREFS_KEY, null)
        return if (tags.isNullOrEmpty()) null else LocaleList.forLanguageTags(tags)
    }

    /** The chosen per-app language, else the system language list. */
    fun preferred(context: Context): LocaleList = chosen(context) ?: LocaleList.getDefault()

    /**
     * Sets the per-app language (BCP-47 tags, e.g. "de" or "zh-Hans"), or clears it with
     * null / "" to follow the phone. Call on the main thread: AppCompat recreates the
     * running activities so native text switches at once. API 33+ AppCompat forwards to
     * LocaleManager; older versions also keep the choice for the next start
     * ([applyStoredChoice]). The layout direction still changes only on restart.
     */
    fun setChosen(context: Context, tags: String?) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.TIRAMISU) {
            val prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
            if (tags.isNullOrEmpty()) prefs.remove(PREFS_KEY) else prefs.putString(PREFS_KEY, tags)
            prefs.commit()
        }
        AppCompatDelegate.setApplicationLocales(
            if (tags.isNullOrEmpty()) LocaleListCompat.getEmptyLocaleList()
            else LocaleListCompat.forLanguageTags(tags),
        )
    }

    /**
     * Below API 33, re-applies the in-app choice at process start (the platform keeps
     * no per-app language there). Call from Application.onCreate, before any activity.
     */
    fun applyStoredChoice(context: Context) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) return
        val tags = chosen(context)?.toLanguageTags() ?: return
        AppCompatDelegate.setApplicationLocales(LocaleListCompat.forLanguageTags(tags))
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
