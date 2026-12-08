# R8 rules for release builds (minifyEnabled + shrinkResources in app/build.gradle).
#
# Already covered by consumer rules shipped inside dependencies (verified in the
# merged build/outputs/mapping/release/configuration.txt, do not duplicate):
#   - wgmobile.aar (gomobile multi-hop/obfs core): -keep class go.** { *; } and
#     -keep class com.cumulusvpn.wgnest.** { *; }. libgojni.so looks up go/Seq,
#     go/Seq$Ref and go/Universe$proxyerror by name through JNI.
#   - React Native: @DoNotStrip classes, NativeModule implementations and
#     @ReactMethod methods (CumulusTunnelModule, CumulusIdentityModule, and the
#     autolinked AsyncStorage / safe-area / random-values packages).
#   - Manifest components (MainActivity, CumulusVpnService, CumulusObfsVpnService,
#     CumulusMultihopVpnService, GoBackend$VpnService) are kept by AAPT's rules.
#   - Play Services Block Store ships its own consumer rules.

# wireguard-android's GoBackend: libwg-go.so binds to it through JNI symbol names
# (Java_com_wireguard_android_backend_GoBackend_wgTurnOn and friends), so neither
# the class name nor its native method names may change. The library ships no
# consumer rule for this; today it survives only because of the generic
# "-keepclasseswithmembernames native" rule in proguard-android-optimize.txt.
# Make that dependency explicit so a change to the default rules cannot break
# connecting with a UnsatisfiedLinkError.
-keepclasseswithmembernames class com.wireguard.android.backend.GoBackend {
    native <methods>;
}

# Keep file names and line numbers so Play Console / Firebase stack traces can be
# de-obfuscated with the mapping.txt of the same build, without exposing the
# original source file names in the APK.
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile
