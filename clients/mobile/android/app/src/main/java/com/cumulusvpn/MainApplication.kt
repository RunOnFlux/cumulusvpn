package com.cumulusvpn

import android.app.Application
import com.cumulusvpn.i18n.AppLocale
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList =
        PackageList(this).packages.apply {
          // Packages that cannot be autolinked yet can be added manually here, for example:
          // add(MyReactNativePackage())
          add(com.cumulusvpn.tunnel.CumulusTunnelPackage())
          add(com.cumulusvpn.identity.CumulusIdentityPackage())
        },
    )
  }

  override fun onCreate() {
    super.onCreate()
    // Before React Native reads its layout direction (I18nManager.isRTL).
    AppLocale.applyStoredChoice(this)
    AppLocale.applyLayoutDirection(this)
    loadReactNative(this)
  }
}
