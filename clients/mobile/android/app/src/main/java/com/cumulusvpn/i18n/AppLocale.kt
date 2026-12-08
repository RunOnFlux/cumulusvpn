package com.cumulusvpn.i18n

import android.app.LocaleManager
import android.content.Context
import android.os.Build
import android.os.LocaleList
import com.facebook.react.modules.i18nmanager.I18nUtil

/** The app's effective language list, and the layout direction that follows from it. */
object AppLocale {
    /**
     * Languages that lay out right to left. Same list as core's `RTL_LOCALES`
     * (clients/core-ts/src/i18n/locales.ts); keep the two in step.
     */
    private val RTL_LANGUAGES = setOf("ar", "fa")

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
     * LTR language turns the forced RTL off again. Takes effect on the next start of
     * React Native, as on iOS.
     */
    fun applyLayoutDirection(context: Context) {
        val locales = preferred(context)
        val isRtl = !locales.isEmpty && locales[0].language in RTL_LANGUAGES
        val util = I18nUtil.instance
        util.allowRTL(context, true)
        util.forceRTL(context, isRtl)
    }
}
