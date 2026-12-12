---
title: "Release notes (Beta)"
description: "Changelog for the Bugsee KMP SDK listing new features, bug fixes, and breaking changes for each released version."
sidebar_position: 11
slug: "/sdk/kmp/release-notes"
---

:::caution[Beta]
Bugsee KMP SDK is currently in beta. APIs and options may change before the stable release.
:::

## 0.2.0 (December 12, 2026)
- Feat: Moved to the native SDKs 7.x: Android [7.7.0](/sdk/android/release-notes/#770-december-7-2026), iOS [7.2.0](/sdk/ios/release-notes/#720-december-7-2026). See the [migration guide](/sdk/kmp/migration/).
- Feat: The iOS SDK comes through Swift Package Manager (Kotlin SwiftPM import); CocoaPods is no longer supported. Requires Kotlin 2.4, iOS 15 and Android `compileSdk` 35.
- Feat: `BugseeLaunchOptions` is generated from the native SDK option lists and follows the SDK 7 names; the options have keys in `BugseeOptions`. `BugseeLaunchOptionsAndroid` and `BugseeLaunchOptionsIos` are removed.
- Feat: New artifact `bugsee-kotlin-multiplatform-compose`: `Modifier.bugseeTag` and the Compose [view hierarchy](/sdk/kmp/view-hierarchy/) on iOS.
- Feat: The feedback chat moved to the new artifact `bugsee-kotlin-multiplatform-feedback` (`BugseeFeedback`).
- Feat: The user identifier (`setUserIdentifier`) replaces the email API.
- Feat: `BugseeReportOptions` and `BugseeExceptionOptions` for `upload` and `logException`; `includeVideo` on reports.
- Feat: Completion callbacks for `launch`, `stop` and `relaunch`; `createReport(provider, onNotCreated)`, `createReportOrNull`, `BugseeExtendedReport.setScreenshotAsync`, `Bugsee.defaultNetworkSanitizer`, `BugseeCrashSignals`.
- Fix: A log or network filter that throws drops its event; errors in app callbacks no longer reach the SDK.
- Fix: Attribute, trace and event values are converted the same way on both platforms.

## 0.1.2 (August 18, 2026)
- Feat: Updated native SDKs to their latest versions (Android: [6.0.4](/sdk/android/v6/release-notes/#604-june-22-2026), iOS: [6.3.1](/sdk/ios/v6/release-notes/#631-july-31-2026))

## 0.1.1 (May 3, 2026)
- Internal improvements.

## 0.1.0 (April 22, 2026)
- Initial beta release of the Bugsee KMP SDK
- Unified Kotlin API wrapping native Bugsee Android SDK [6.0.2](/sdk/android/v6/release-notes/#602-march-11-2026) and iOS SDK [6.1.3](/sdk/ios/v6/release-notes/#613-april-21-2026)
- Targets: Android, iOS (arm64, x64, simulatorArm64)
- Published to Maven Central as `com.bugsee:bugsee-kotlin-multiplatform:0.1.0`
- Full feature set: video capture, crash reporting, network monitoring, console logs, custom data, feedback, appearance customization, lifecycle events, privacy controls
