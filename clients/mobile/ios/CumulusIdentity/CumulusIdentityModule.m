// CumulusIdentityModule.m
//
// Objective-C bridge that exposes the Swift `CumulusIdentity` module + its
// promise methods to the React Native runtime. Signatures mirror
// `src/native/CumulusIdentity.ts`.

#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(CumulusIdentity, NSObject)

RCT_EXTERN_METHOD(save:(NSString *)secret
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(load:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(remove:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// The App Group copy (group.com.cumulusvpn.app): survives an App Store transfer.
RCT_EXTERN_METHOD(saveShared:(NSString *)secret
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(loadShared:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(removeShared:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

// The device's preferred languages (BCP-47, most preferred first) for the i18n runtime.
RCT_EXTERN_METHOD(preferredLanguages:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end
