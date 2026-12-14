---
title: "Debug symbols (Beta)"
description: "How to upload debug symbols for Bugsee KMP apps: the ProGuard/R8 mapping and NDK symbols with the Bugsee Gradle plugin on Android, dSYMs with BugseeAgent on iOS."
sidebar_position: 10
slug: "/sdk/kmp/debug-symbols"
---

:::warning[Beta release]
This page documents the **beta** release of the Bugsee KMP SDK. Tooling and workflows may change before the stable release.
:::

Bugsee needs platform-specific debug symbols to turn obfuscated or unsymbolicated stack traces in crash reports into readable function names, file paths and line numbers. The Bugsee KMP SDK wraps the native Android and iOS SDKs, so debug symbols are uploaded with the tools of the native SDKs: there is no KMP-specific upload tool.

## Android

The Bugsee Gradle plugin (`com.bugsee.android.gradle`, 4.0.7 or newer), which the Android SDK 7 requires in your Android application module (see [Installation](/sdk/kmp/installation/#android)), uploads the ProGuard/R8 `mapping.txt` at build time, by default for release variants. To upload it for other build types too, set `buildInfo { allBuildTypes.set(true) }` in the `bugsee` block.

```kotlin
// androidApp/build.gradle.kts
plugins {
    id("com.android.application")
    id("com.bugsee.android.gradle") version "<plugin-version>"
}

bugsee {
    appToken("<your_app_token>")
    ndk {
        enabled.set(true)   // adds bugsee-android-ndk and uploads NDK debug symbols
    }
}
```

- Use the same app token you pass to `Bugsee.launch` on Android.
- If your app ships native `.so` libraries, enable the `ndk` block. It adds the `bugsee-android-ndk` module, as a version range, and uploads NDK debug symbols. To keep the module on the version of the Android SDK the library uses, also declare `com.bugsee:bugsee-android-ndk:7.7.0` in your app's dependencies.

See [Android / Crash reports](/sdk/android/issue-detection/crashes/) and [Gradle plugin configuration](/sdk/android/gradle-plugin/configuration/) for the plugin options.

## iOS

Apply the iOS instructions, [iOS / Crash symbolication](/sdk/ios/symbolication/), to the Xcode project of your iOS app (typically `iosApp`, which embeds the Kotlin framework). The upload script goes into a post-action of the app's scheme, not into the Gradle or Kotlin build.

- Add a **Run Script** to the **Post-actions** of the scheme's **Build** action that runs the `BugseeAgent` helper with your app token. It uploads the dSYMs of the build.
- Set the script's **Provide build settings from** to your app target. Without it the script gets no build settings (such as `BUILD_DIR`) and cannot find `BugseeAgent`.
- The library brings the iOS SDK as a Swift package, so use the script of the **SPM** tab, which finds `BugseeAgent` in the package checkout:

```sh
SCRIPT_SRC="${BUILD_DIR%/Build/*}/SourcePackages/checkouts/spm/Tools/BugseeAgent"
if [ ! -f "${SCRIPT_SRC}" ]; then
    echo "Error: BugseeAgent script not found at ${SCRIPT_SRC}"
    exit 1
fi
python3 "${SCRIPT_SRC}" <your_app_token> >> /tmp/BugseeAgent.txt
```

- Use the same app token you pass to `Bugsee.launch` on iOS.
- Set `DEBUG_INFORMATION_FORMAT` to `dwarf-with-dsym` for the build configurations you want to symbolicate.
