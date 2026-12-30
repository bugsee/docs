---
title: "Installation (Beta)"
description: "Step-by-step guide to adding the Bugsee KMP SDK 0.2.0 to your Kotlin Multiplatform project: Maven Central dependencies, the Bugsee Gradle plugin on Android, Swift Package Manager on iOS, and launching the SDK."
sidebar_position: 0
slug: "/sdk/kmp/installation"
---

:::warning[Beta release]
This page documents the **beta** release of the Bugsee KMP SDK. The API may change before the stable release. Pin your dependency to a specific version rather than using a floating range.
:::

The Bugsee KMP SDK wraps the native Bugsee SDKs: Android SDK 7.7.0 and iOS SDK 7.2.0. Upgrading from 0.1.x? See the [migration guide](/sdk/kmp/migration/).

## Requirements

- **Kotlin 2.4 or later.** The library is built with Kotlin 2.4.21; older compilers cannot read its iOS klibs.
- **iOS 15.0 or later.**
- **Android `minSdk` 24 or later, and `compileSdk` 35 or later** in your app. The library's AARs declare `minCompileSdk` 35, so an app module that compiles against a lower SDK fails in `check<Variant>AarMetadata`.
- **Android: the Bugsee Gradle plugin 4.0.7 or newer** (`com.bugsee.android.gradle`) in your Android application module. Plugin 3.x does not work with Android SDK 7.
- **iOS: direct integration of the shared module** (`embedAndSignAppleFrameworkForXcode`). The iOS SDK is a Swift package, and the Kotlin CocoaPods plugin does not accept Swift package dependencies. See [iOS](#ios).

## Artifacts

All artifacts are on Maven Central under the group `com.bugsee`. Use the same version for all of them.

|Artifact|What it adds|
|---|---|
|`bugsee-kotlin-multiplatform`|The SDK: `com.bugsee.kmp.Bugsee`. Required.|
|`bugsee-kotlin-multiplatform-protect`|[`BugseeProtect`](/sdk/kmp/privacy/video/#protecting-compose-content), which hides Compose content from the video.|
|`bugsee-kotlin-multiplatform-compose`|[`Modifier.bugseeTag`](/sdk/kmp/view-hierarchy/), and on iOS the Compose view hierarchy.|
|`bugsee-kotlin-multiplatform-feedback`|The [in-app feedback chat](/sdk/kmp/feedback/).|

## Adding the dependency

Add the SDK to the `commonMain` dependencies of your shared module's `build.gradle.kts`:

```kotlin
kotlin {
    sourceSets {
        commonMain.dependencies {
            implementation("com.bugsee:bugsee-kotlin-multiplatform:0.2.0")
        }
    }
}
```

The Android SDK comes with it as a Maven dependency. The iOS SDK comes with it as a Swift package dependency, which the Kotlin Gradle plugin adds to your app (see below).

### Android

Apply the Bugsee Gradle plugin to your Android **application** module (the module that applies `com.android.application`, not the shared module):

```kotlin
// androidApp/build.gradle.kts
plugins {
    id("com.android.application")
    id("com.bugsee.android.gradle") version "<plugin-version>"
}

bugsee {
    appToken("<your_app_token>")
}
```

Use plugin 4.0.7 or newer: the 4.x line goes with Android SDK 7. See [Gradle Plugin Releases](/sdk/android/gradle-plugin/releases/) for the latest version. [Gradle plugin — Requirements & compatibility](/sdk/android/gradle-plugin/requirements/) lists the AGP and Gradle versions it needs. The plugin also uploads the ProGuard/R8 mapping (see [Debug symbols](/sdk/kmp/debug-symbols/)) and, for release builds, the [build info](/sdk/android/gradle-plugin/builds-upload/), so a release build connects to the Bugsee server.

The plugin adds Bugsee's extension modules for the libraries it finds in your app's dependencies, but it does not see dependencies declared in Kotlin Multiplatform source sets. Add the modules those need to your app yourself, for example `com.bugsee:bugsee-android-okhttp` for OkHttp capture (see [Network capture](/sdk/kmp/network/)). `bugsee-kotlin-multiplatform-protect` and `bugsee-kotlin-multiplatform-compose` bring `com.bugsee:bugsee-android-compose` with them.

For native (NDK) crashes, enable the plugin's `ndk` block (see [Debug symbols](/sdk/kmp/debug-symbols/#android)). It adds `com.bugsee:bugsee-android-ndk` as a version range; to keep it on the version of the Android SDK the library uses (7.7.0), also declare `com.bugsee:bugsee-android-ndk:7.7.0` in your app's dependencies.

### iOS

iOS SDK 7 is published only as the Swift package `https://github.com/bugsee/spm`, not to CocoaPods. The library declares it as a Swift package dependency (Kotlin SwiftPM import) and publishes it with the library, so you do not add Bugsee to your app yourself:

1. Build your shared module into the app with direct integration: an Xcode build phase that runs `embedAndSignAppleFrameworkForXcode`. The Kotlin Gradle plugin links Bugsee into your Kotlin framework and tests.
2. The first Xcode build fails with the command that adds the Kotlin linkage package, which brings Bugsee into the app, to your Xcode project (`integrateLinkagePackage`). Run it and build again. The command rewrites the whole `project.pbxproj` (it reorders entries and drops comments), so commit the Xcode project before you run it.
3. Commit `KotlinMultiplatformLinkedPackage`, the Xcode project and the `Package.resolved` that Xcode writes.

The linkage package names its subpackage after the library version. After you update the library, the first Xcode build regenerates the package and fails with "Synthetic project regenerated": resolve the packages in Xcode (**File > Packages > Resolve Package Versions**), or from the command line with `xcodebuild -resolvePackageDependencies -project iosApp/iosApp.xcodeproj -scheme iosApp`, and build again. Delete the previous version's folder under `KotlinMultiplatformLinkedPackage/subpackages`, which is left behind.

:::warning[CocoaPods is not supported]
The Kotlin CocoaPods plugin (`kotlin("native.cocoapods")`) does not work with the library: it does not accept Swift package dependencies, and its `syncFramework` task fails with "You are using CocoaPods integration with SwiftPM dependencies". Move the shared module to direct integration first ([Kotlin migration guide](https://kotl.in/cocoapods-to-swiftpm-migration)). Do not add the `Bugsee` pod to your Podfile.
:::

## Launching the SDK

Launch Bugsee as early as possible in the app lifecycle. It is common to use different app tokens for the Android and iOS apps. Replace `<your_app_token>` with the token from your Bugsee dashboard.

### Shared launch function

Put the launch in a function of your shared module and call it from the entry point of each platform. A separate Android app module cannot call `Bugsee` itself: the library is an `implementation` dependency of the shared module's `commonMain`, which the app module does not see. Alternatively, add the same `com.bugsee:bugsee-kotlin-multiplatform:0.2.0` dependency to the app module too.

```kotlin
// Shared module, commonMain: BugseeSetup.kt
import com.bugsee.kmp.Bugsee
import com.bugsee.kmp.BugseeLaunchOptions

fun launchBugsee(appToken: String) {
    // Set listeners, filters and providers here, before launch
    val options = BugseeLaunchOptions()
    options.reportingTriggerByShake = true
    Bugsee.launch(appToken, options)
}
```

### Android

Call it from your `Application.onCreate()`. The `Application` class is in your Android app module, or in the shared module's `androidMain` in a single-module project:

```kotlin
import android.app.Application

class MyApplication : Application() {
    override fun onCreate() {
        super.onCreate()
        launchBugsee("<your_app_token>")
    }
}
```

In KMP projects the `AndroidManifest.xml` often has no `android:name` attribute on the `<application>` tag. Add it, so that your `Application` subclass is used:

```xml
<application
    android:name=".MyApplication"
    ...>
```

Do not also declare the app token in the manifest (`com.bugsee.app-token`): the Android SDK then launches itself at process start, and a later `Bugsee.launch` has no effect: its options are ignored with a warning in Logcat, while its callback still gets `true`. If you keep the token there, add the `com.bugsee.auto-init` meta-data set to `false` (see [Android installation](/sdk/android/installation/)).

`launch` starts Bugsee in every process that calls it. If your app runs other processes, check the process name before calling `launch` to keep Bugsee to the main process.

### iOS

Call it from your Kotlin iOS entry point, for example the function that creates the Compose view controller. On iOS, call `launch` on the main thread.

```kotlin
import androidx.compose.ui.window.ComposeUIViewController
import platform.UIKit.UIViewController

fun MainViewController(): UIViewController {
    launchBugsee("<your_app_token>")

    return ComposeUIViewController {
        App()
    }
}
```

To launch earlier, from your `AppDelegate`'s `application(_:didFinishLaunchingWithOptions:)` or your SwiftUI `App`'s `init()`, call the shared function from Swift (`BugseeSetupKt.launchBugsee(appToken:)`, named after its Kotlin file). Swift sees `Bugsee` itself only if your framework exports the library.

### Knowing when the launch is done

`launch` is asynchronous: right after it returns, `Bugsee.isLaunched()` is still `false`. To learn whether the SDK accepted the launch, use the overload with a callback in your launch function:

```kotlin
Bugsee.launch(appToken, options) { launched ->
    // true: the SDK accepted the launch. false: it did not happen,
    // for example the token is empty or Bugsee is stopping.
}
```

`true` means the launch was accepted, not that capture is up: the `Launched` [lifecycle event](/sdk/kmp/lifecycle/) tells that.

## Testing the setup

- Check that a test report reaches your Bugsee dashboard. The launch callback does not verify the app token: with a token the server does not know it still gets `true`. On iOS the SDK then writes "Application with this AppToken was not found" to the console and stops.
- The report triggers (shake, screenshot, notification) are off by default. Turn one on, or call [`Bugsee.showReportDialog()`](/sdk/kmp/manual/#report-dialog), to file a test report.
- On iOS the SDK sets up no crash handler on the simulator or while a debugger is attached. To test crash reports, run the app on a device, started without the debugger.

See [Configuration](/sdk/kmp/configuration/) for all launch options.
