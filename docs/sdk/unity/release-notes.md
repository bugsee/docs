---
title: "Release notes"
description: "Release history for Bugsee Unity SDK 7.x (beta), with the native SDK versions each release is built on."
sidebar_position: 23
slug: "/sdk/unity/release-notes"
---

:::warning[Beta]
This page documents Bugsee Unity SDK **7.x**, which is in beta and can change between betas. The stable release is **6.x**: see the [6.x documentation](/sdk/unity/v6/installation). Upgrading? See [Migrating from 6.x to 7.x](/sdk/unity/migration).
:::

Release history for Bugsee Unity SDK 7.x, the package `com.bugsee.unity`. Looking for the stable release? See the [6.x release notes](/sdk/unity/v6/release-notes). Upgrading from 6.x? See the [migration guide](/sdk/unity/migration).

Each release lists the native SDKs it is built on. Their own changes are in the native SDK release notes: [Android](/sdk/android/release-notes) and [iOS](/sdk/ios/release-notes).

## 7.0.0-beta.4 (December 9, 2026)

The fourth beta of the 7.x line. It moves to Bugsee Android SDK 7.7.0 and Bugsee iOS SDK 7.2.0, lets a report leave its video out, and caps report attachments. Several native changes alter what a report sends or how it is grouped: read **Behavior changes** before you upgrade. It is a beta: it can contain rough edges, and the API can change in later betas.

**Breaking changes**

- **Code that implements `IReport` or `IBugseeNativeBridge` itself** must add the new `IReport.VideoIncluded` property, and `IBugseeNativeBridge.Upload` takes an `options` argument. Code that only calls the SDK is not affected: the existing `Bugsee.Upload` overloads are unchanged.

**Behavior changes**

- **iOS: the report handler is no longer called on the main thread by the SDK** (iOS SDK 7.2.0). The package queues it to Unity's main thread, as on Android, so your handler still runs on Unity's main thread. It now waits while Unity's loop is paused (in the background), and it is skipped if it cannot start within the SDK's 30 seconds. Hang reports, which the handler did not see before, now reach it once the hang is over, if that is within 30 seconds.
- **A report keeps at most 5 attachments, of at most 3 MB each, however they were added** (Android SDK 7.7.0, iOS SDK 7.2.0). An attachment past the fifth or over 3 MB (and on iOS an empty one) is dropped, and the SDK logs a warning naming it. Before, Android and the iOS report handler took up to 1000 attachments per report with no size limit, and an iOS report from `CreateReport` kept at most 3. On Android, a report handler's `AddAttachmentFile` and `AddAttachmentBytes` now return `null` for an attachment that is refused. Keep each report to 5 attachments of at most 3 MB each.
- **Android: reports the SDK raises itself (ANR, hang, app exit, anomaly and similar) get a stable exception name, `Bugsee<Kind>Exception`** (Android SDK 7.7.0). Existing dashboard issues for these reports regroup once after the upgrade, so expect some new issues next to the old ones for the same problem. Managed exceptions are not affected.
- **Android: a report from `CreateReport` is not sent when the SDK is not launched at `Upload(report)`** (Android SDK 7.7.0). The SDK refuses to make the report, and the Unity console logs the error `[Bugsee] CreateReport failed: the SDK made no report (it refuses one while it is not launched).` Call `Upload(report)` only while the SDK is launched.
- **Android: reports include the app's requested permissions** (Android SDK 7.7.0). `app.permissions` lists each permission the manifest requests and whether it is granted, keyed by the full permission name with `.` replaced by `:`, such as `android:permission:CAMERA`. Earlier SDKs meant to send them, but a lookup bug left them out.
- **Android: kills by the Android 17 Memory Limiter are reported** as `AppExit::MemoryLimit` exits, through the new `DetectAndReportExitMemoryLimit` option, which is on by default (see **Added**). Also new in Android SDK 7.7.0: exit reasons the SDK does not recognize are reported as `AppExit::Unknown` when `DetectAndReportExitUnknown` is on. It is off by default, but an app that turned it on can get exit reports it did not get before.

**Added**

- **Leave the video out of one report** (both platforms). `IReport.VideoIncluded` (`true` by default) on a report from `CreateReport` and on the report a report handler receives, and the new `ReportOptions.VideoIncluded` key (`"videoIncluded"`, a `bool`), read by `Bugsee.LogException(exception, options)` and by a new overload `Bugsee.Upload(summary, description, severity, labels, options)`. Everything else in the report is kept, and the report lists the video as absent with the reason `excluded_by_app`. Only that report's video is left out: frames already captured are not redacted.
- **`ReportOptions.SkipFrames`** names the existing `skipFrames` key.
- **`AndroidLaunchOptions.DetectAndReportExitMemoryLimit`** and `Options.DetectAndReportExitMemoryLimit` (`com.bugsee.option.detect.exit.memory_limit`, Android only, default `true`): reports a kill by the Android 17 Memory Limiter as an `AppExit::MemoryLimit` exit. It needs `DetectAndReportExit`, which is on by default. Set it to `false` to turn those reports off.

**Changed**

- **Native SDKs moved to Bugsee Android SDK 7.7.0** (`bugsee-android`, `bugsee-android-ndk` and the optional `bugsee-android-feedback`) **and Bugsee iOS SDK 7.2.0**. See their release notes: [Android 7.7.0](/sdk/android/release-notes#770-december-7-2026) and [iOS 7.2.0](/sdk/ios/release-notes#720-december-7-2026). Besides the behavior changes above, on Android URL credentials, tokens, query strings and fragments are now removed from exception messages in `crash.json`.
- **iOS: `Bugsee.LogException` passes `videoIncluded`** to the iOS SDK, with the package's domain and `skipFrames`. The one-time warning about the dropped `labels`, `includeVideo` and `mergingRules` keys now points to `videoIncluded`: `includeVideo` is an older name that neither SDK reads.
- **Android: a network event filter's reply that would come more than 10 seconds after the SDK asked is withheld**, as the log filter's already was, and the package logs a warning. The Android SDK has dropped that event by then, and a late reply (for example from a filter queued behind a paused Unity loop) could have been applied to another request's event.

**Deprecated**

- **`AndroidLaunchOptions.CaptureLogsUseAllSources`** and `Options.CaptureLogsUseAllSources` are marked `[Obsolete]`. Android SDK 7.7.0 deprecated the option and does nothing with it (the key is still accepted). Remove it from your launch options.

**Fixed**

- **iOS: a shorter wait after a launch that ended before the app became active** (iOS SDK 7.2.0). The next launch blocks the main thread for at most about half a second, and for up to about 8 seconds only after two such launches in a row. With iOS SDK 7.1.0 (7.0.0-beta.1 to 7.0.0-beta.3) it could block for up to about 8 seconds after one such launch.
- **iOS: a crash reported with `LogUnhandledException` while a launch waits for the app to become active** is stored and reported at the next launch (iOS SDK 7.2.0). Nothing is stored while crash reporting is off.

**Known issues**

- Handled managed exceptions in a Release IL2CPP build on Android without IL2CPP line information stay unsymbolicated (no file and line) when the symbols are Public (symbol table only). Use Debugging symbols plus the IL2CPP line map. Development builds send no addresses on Android, and Debugging symbols do not change that. See [Symbolication: Android](/sdk/unity/symbolication/android#public-and-debugging-symbols).
- Switching the symbol level from Public to Debugging for the same `libil2cpp.so` build id may leave frames raw on the dashboard. This is open and under investigation ([issue 263](https://github.com/bugsee/bugsee-unity/issues/263)).
- iOS: the next launch after two launches in a row that ended before the app became active may still block the main thread for up to about 8 seconds (see **Fixed**). The SDK's hang detector does not report that wait. Normal Unity launches do not hit it, because the SDK starts while the app is active. The opt-in iOS native early launch starts the SDK before the app is active, so an app that uses it can hit this.
- A report handler that throws does not drop the report, and is not a redaction boundary ([bugsee-unity#293](https://github.com/bugsee/bugsee-unity/issues/293)). See [Privacy: Report](/sdk/unity/privacy/report).

**Compatibility**

- Unity 2021.3 or later. iOS 15.0 or later, Android API 21 or later.
- Android: Bugsee Android SDK 7.7.0 (with `bugsee-android-ndk` 7.7.0), Bugsee Gradle plugin 4.1.1.
- iOS: Bugsee iOS SDK 7.2.0.
- `bugsee-cli` 0.9.0.

## 7.0.0-beta.3 (December 4, 2026)

The third beta of the 7.x line. It reworks the managed view hierarchy: object names are now an opt-in, the tree and the 3D scene are read in one walk, and the tree is limited by time instead of a 1500-node cap. It ships with Bugsee Android SDK 7.6.1 and Bugsee iOS SDK 7.1.0, as 7.0.0-beta.2 did. It is a beta: it can contain rough edges, and the API can change in later betas.

**Breaking changes**

- **`CaptureSceneGraph` was reworked, and the managed view hierarchy no longer sends object names by default.** The `SceneGraphCapture` values now choose names and positions independently:

  | Value | Positions (2D `bounds` and the `scene` block) | Object and scene names |
  | --- | --- | --- |
  | `Scene` (the default) | Yes | No |
  | `SceneWithNames` (was `All`) | Yes | Yes |
  | `Structure` | No | No |
  | `StructureWithNames` (was `NamesOnly`) | No | Yes |
  | `None` | No managed tree | |

  The members `NamesOnly` and `All` are removed, so code that names them no longer compiles: replace them as listed. The stored strings `"NamesOnly"` and `"All"` (set through `SetCustomOption`) are still read as `StructureWithNames` and `SceneWithNames`, and the numbers are kept (`StructureWithNames` is 1, `SceneWithNames` is 2), so a value stored as a string, or as a `SceneGraphCapture` number (for example in a serialized field), still means what it did. Only an omitted option changes meaning: it used to send names and now does not. At the default `Scene`, the SDK reads no GameObject or scene name from the engine: a node is identified by its class (`class_name`), its component list and its `id`, and a loaded scene is a `Scene` node without its name. To keep names, set `CaptureSceneGraph = SceneGraphCapture.SceneWithNames` (or `StructureWithNames`). Reading a name allocates a string per object on the main thread, so a capture with names reads less of a large scene in its time window. Names are also free text that a game can fill at run time (a player's name, a room, user content), and by default none of it is collected. See [How much of the scene is sent](/sdk/unity/view-hierarchy#how-much-of-the-scene-is-sent).
- **A node's `class_name` is the component that says best what the object is, not its first component**, at every `CaptureSceneGraph` level. The rank is: a script from outside Unity's namespaces (your own scripts and those of third-party assets), then a uGUI control (a type derived from `Selectable`, such as `Button`, `Toggle` or `Slider`), then any other component, then a `MeshFilter`. A mesh object now reads `MeshRenderer` instead of `MeshFilter`, a button `Button` instead of `Image`, and an object with your `PlayerController` reads `PlayerController`. An object with no component besides its transform and `CanvasRenderer` is still `RectTransform` or `GameObject`. `options.components` still lists the component type names in their order. Adjust anything that matched on the old value of `class_name`, such as a saved search or a script that reads the report's view tree.

**Added**

- **`"names_omitted": true` on the root node** of a managed view hierarchy captured without object names. It tells the dashboard that names were not captured, so it can say how to turn them on instead of showing objects that look nameless. A tree captured with names carries no marker, and an older viewer ignores it.

**Changed**

- **The tree is no longer cut at 1500 nodes.** Time is its limit, with a ceiling of 8000 nodes and 24 levels, whichever comes first, and a cut is marked `truncated` on the node where it happened, as before. A larger tree makes a larger report: a capture at the ceiling is about 0.8 to 0.9 MB of JSON.
- **The tree and the 3D scene are read in one walk, so every box in the `scene` block has its node in the tree** under the same `id`. In 7.0.0-beta.2 the scene was read after the tree, and many boxes had no node, so clicking them in the viewer selected nothing. A cut (time, the node ceiling, the depth limit, or a pause) now leaves the same objects out of both: the tree marks the node `truncated`, and the scene says it is `truncated`, or `skipped` when it holds no object. The walk lists every root object of every scene first and then reads their subtrees, the smallest first, so one big root object no longer takes the time from the others. The children of every node keep their hierarchy order. The trade-off: a scene too large for the time window can carry fewer 3D objects than before, only those whose node the walk reached.
- **The walk takes 5% of a frame, and up to 10% when the rest of the scene needs it** to be read by its deadline. A scene estimated to fit at 5% stays at 5%. The 10% is a fixed limit, not an option.
- **At a pause** (a manual report's native screen), the capture takes at most 25 ms of the main thread, for the tree and the scene together. What it does not reach is marked `truncated`.
- **The walk does less for each object it reads**, so more of a large scene fits into its time window.
- **The capture allocates about half the memory it did, and writes its JSON several times faster**, with the same output. The buffers of a capture of ordinary size (at most about 1.1 MB) are kept for the next capture, and dropped after 30 seconds without one or on `Application.lowMemory`.
- **The first capture after a cold start is faster.** When a launch turns the managed view hierarchy on, the package writes a small made-up capture once on a pool thread to warm its code up. Nothing of it is kept.

**Fixed**

- **The 3D scene is no longer empty or left out when the tree used up the capture's time.** In 7.0.0-beta.2 the tree could take the whole time window, so on a slower phone a report could carry a truncated tree and no scene objects, and the viewer's 3D scene was empty. The single walk above fixes this.

**Known issues**

- Handled managed exceptions in a Release IL2CPP build on Android without IL2CPP line information stay unsymbolicated (no file and line) when the symbols are Public (symbol table only). Use Debugging symbols plus the IL2CPP line map. Development builds send no addresses on Android, and Debugging symbols do not change that. See [Symbolication: Android](/sdk/unity/symbolication/android#public-and-debugging-symbols).
- Switching the symbol level from Public to Debugging for the same `libil2cpp.so` build id may leave frames raw on the dashboard. This is open and under investigation ([issue 263](https://github.com/bugsee/bugsee-unity/issues/263)).
- After an iOS launch that ended before the app became active, the next launch may block the main thread for up to about 8 seconds while the crash report uploads. The fix is in the native iOS SDK and is not released yet. Normal Unity launches do not hit it, because the SDK starts while the app is active. The opt-in iOS native early launch starts the SDK at app launch, before the app is active, so an app that uses it can hit this.
- A report handler that throws does not drop the report, and is not a redaction boundary ([bugsee-unity#293](https://github.com/bugsee/bugsee-unity/issues/293)). See [Privacy: Report](/sdk/unity/privacy/report).

**Compatibility**

- Unity 2021.3 or later. iOS 15.0 or later, Android API 21 or later.
- Android: Bugsee Android SDK 7.6.1 (with `bugsee-android-ndk` 7.6.1), Bugsee Gradle plugin 4.1.1.
- iOS: Bugsee iOS SDK 7.1.0.
- `bugsee-cli` 0.9.0.

## 7.0.0-beta.2 (November 27, 2026)

The second beta of the 7.x line. It adds the 3D scene to the view hierarchy and moves the Android SDK to 7.6.1. It ships with Bugsee Android SDK 7.6.1 and Bugsee iOS SDK 7.1.0. It is a beta: it can contain rough edges, and the API can change in later betas.

**Added**

- **The managed view hierarchy carries the 3D scene.** A report now has a `scene` block next to the tree: the enabled cameras, the renderers that were drawn and sit inside a camera's view volume (meshes and sprites as oriented boxes), and the World Space and Screen Space - Camera canvases as planes, in glTF axes and metres. The new Unity-only launch option `CaptureSceneGraph` (`com.bugsee.option.unity.capture-scene-graph`) chooses how much is sent: `All` (the default), `NamesOnly` (names and no positions: no `bounds` and no `scene` block) or `None` (no managed tree). A capture can truncate the scene or leave it out when the tree could not be written in time. **With the default `All`, an AR app can upload the device pose and the geometry of the AR planes and meshes it renders: set `NamesOnly` or `None` to avoid that.**

**Changed**

- **Native Android SDK moved from 7.6.0 to 7.6.1** (`bugsee-android`, `bugsee-android-ndk` and the optional `bugsee-android-feedback`). It is a patch release that fixes a native crash (SIGSEGV) in screen capture: on Android 7.0 and later, an Activity or `SurfaceView` torn down while the SDK captured a screenshot or video frame could crash the app inside the system's `PixelCopy` call. The public API and the option manifest are unchanged. iOS stays on 7.1.0.
- **The view hierarchy capture does less work.** The walk allocates less, reads a `RectTransform`'s corners with one native call fewer, and the scene block reuses what the tree walk already read instead of walking every transform a second time. The report JSON is unchanged, except that the scene block now reflects the instants of the tree walk: an object re-layered or deactivated between the tree and the scene read is seen as the tree saw it.

**Fixed**

- **The view hierarchy hides the name and components of every node under a secure rectangle at any render resolution.** With Resolution Scaling, `Screen.SetResolution` below the display size, a surface that is offset in the window (status bar, cutout) or an iOS render scale that differs from the screen scale, a covered node could keep `options.name` and `options.components`. A node without bounds still counts as covered, and while the surface cannot be read or is mid-rotation every node does, for the rest of that capture.

**Known issues**

- Handled managed exceptions in a Release IL2CPP build on Android without IL2CPP line information stay unsymbolicated (no file and line) when the symbols are Public (symbol table only). Use Debugging symbols plus the IL2CPP line map. Development builds send no addresses on Android, and Debugging symbols do not change that. See [Symbolication: Android](/sdk/unity/symbolication/android#public-and-debugging-symbols).
- Switching the symbol level from Public to Debugging for the same `libil2cpp.so` build id may leave frames raw on the dashboard. This is open and under investigation ([issue 263](https://github.com/bugsee/bugsee-unity/issues/263)).
- After an iOS launch that ended before the app became active, the next launch may block the main thread for up to about 8 seconds while the crash report uploads. The fix is in the native iOS SDK and is not released yet. Normal Unity launches do not hit it, because the SDK starts while the app is active. The opt-in iOS native early launch starts the SDK at app launch, before the app is active, so an app that uses it can hit this.
- A report handler that throws does not drop the report, and is not a redaction boundary ([bugsee-unity#293](https://github.com/bugsee/bugsee-unity/issues/293)). See [Privacy: Report](/sdk/unity/privacy/report).

**Compatibility**

- Unity 2021.3 or later. iOS 15.0 or later, Android API 21 or later.
- Android: Bugsee Android SDK 7.6.1 (with `bugsee-android-ndk` 7.6.1), Bugsee Gradle plugin 4.1.1.
- iOS: Bugsee iOS SDK 7.1.0.
- `bugsee-cli` 0.9.0.

## 7.0.0-beta.1 (November 23, 2026)

The first beta of the 7.x line, which continues the sequence from 6.x. It is a new package with a new C# API. It ships with Bugsee Android SDK 7.6.0 and Bugsee iOS SDK 7.1.0. It is a beta: it can contain rough edges, and the API can change in later betas.

**Highlights**

- **A new package and a new C# API.** You install `com.bugsee.unity` from a git tag with the Unity Package Manager, and you call the static class `Bugsee` (namespace `Bugsee`). See [Installation](/sdk/unity/installation).
- **Typed launch options** for Android and iOS, `AndroidLaunchOptions` and `IOSLaunchOptions`, with the same keys the native SDKs read. See [Configuration](/sdk/unity/configuration).
- **iOS Crash Report Extension** (Xcode 27 and later) and opt-in **iOS native early launch**. See [Crash Report Extension](/sdk/unity/issue-detection/crash-report-extension).
- **Symbol upload from the build** for Android and iOS. See [Symbolication](/sdk/unity/symbolication/overview).

**Breaking changes**

The [migration guide](/sdk/unity/migration) lists every change from 6.x, with the old and the new code. These are the main ones.

- **New package, new API.** The `.unitypackage` and the `Assets/Plugins/Bugsee` files, the `BugseeLauncher` component and the namespace `BugseePlugin` are replaced by the git package and the namespace `Bugsee`. Remove the 6.x plugin files and the old AAR, and port your calls.
- **Shake-to-report and the Android notification-bar trigger are off by default** (iOS SDK 7.1.0 and Android SDK 7.6.0). In 6.x, shake was on for Android and off for iOS, the Android notification-bar trigger was on, and the iOS screenshot trigger was on. The iOS screenshot trigger is also off in 7.x: set `ReportingTriggerByScreenshot = true` to keep it. Set `ReportingTriggerByShake = true` (both platforms) and `AndroidLaunchOptions.ReportingTriggerByNotification = true` (Android) to turn them on.
- **`ShowReportDialog` and `Upload` take `IssueSeverity? severity = null`.** `null` uses the `ReportingDefaultBugPriority` option. They used to always send High.
- **Attribute values read back as `long` and `double` on Android**, as on iOS: `GetAttribute`, `GetAllAttributes` and `IReport.GetAttribute`. Replace `(int)` unboxing with `Convert.ToInt32` or a cast to `long`.
- **There is no typed `Debug` or `Endpoint` launch option.** Set an endpoint with `SetCustomOption("com.bugsee.option.$$ENDPOINT", url)`.
- **The iOS key `BugseeEnableMachExceptions` is not supported.** Use `IOSLaunchOptions.CrashHandlerType`.
- **The client signature of managed exceptions changed**, so existing issues can regroup after the update.
- **If your CI sets `BUGSEE_BUILD_UUID`,** the Android mapping upload is now keyed by the build id the built app carries. The variable applies only when the app has none and the value is a UUID.
- **An iOS export on Xcode 27 or later can add a `BugseeCrashReport` extension target** and an App Group entitlement. Set `BUGSEE_IOS_CRASH_EXTENSION=0` to keep the export as before.

**Added**

- **`DeleteScope` and `DeleteCollectedDataOnDeviceAsync`.** `Bugsee.DeleteCollectedDataOnDeviceAsync(DeleteScope scope = DeleteScope.Everything)` returns a `Task<bool>`, and `DeleteCollectedDataOnDevice(DeleteScope scope)` is the fire-and-forget form: it returns before the data is deleted and has no result, and a failure is only logged. Use `DeleteCollectedDataOnDeviceAsync` when you need to know that the delete finished. On Android, `DeleteCollectedDataOnDevice()` also deletes finished reports that were not uploaded yet, and stops the SDK first. Use `DeleteScope.CaptureAndIntermediate` to keep them. See [Lifecycle & status](/sdk/unity/lifecycle#delete-collected-data).
- **`IReport.Severity` is `IssueSeverity?`.** `null` is unset.
- **Typed options.** Android options such as `MaxDataSize` and iOS options such as `CrashSignals`, `CaptureOnDeviceSymbolication`, `CrashSwiftAsyncStackTraces`, `CrashFillEmptyExceptionStacks` and `CaptureWebSocket` have typed properties and `Options` constants. They were reachable only through `SetCustomOption`.
- **`CaptureUnobservedTaskExceptions`.** A Unity-only option, `true` by default, that needs `CaptureManagedExceptions`. Set it to `false` to stop reporting `TaskScheduler.UnobservedTaskException` as a handled error.
- **`Bugsee.ApplyDefaultNetworkSanitizer`** runs the SDK's built-in network redaction on an event, on Android and now on iOS (it returns `false` in the Editor). Call it first in a network filter to keep the redaction. See [Network events](/sdk/unity/network).
- **iOS native early launch** (opt-in, off by default). With `BUGSEE_IOS_EARLY_LAUNCH=1` and `BUGSEE_IOS_APP_TOKEN`, or **Bugsee > iOS > Early Launch**, the iOS SDK starts at app launch, before Unity's first scene, and the first `Bugsee.Launch` adopts that session. The SDK then starts before any C# consent check. See [Lifecycle & status](/sdk/unity/lifecycle#ios-early-launch).
- **iOS Crash Report Extension.** On Xcode 27 and later the iOS export adds a `BugseeCrashReport` extension target, so that devices on iOS 27 and later report foreground (crash) and background (non-fatal) out-of-memory kills and exits. See [Crash Report Extension](/sdk/unity/issue-detection/crash-report-extension).
- **Built-in module declarations.** The package declares the Unity modules `com.unity.modules.androidjni`, `jsonserialize` and `ui`. Without them, a project that had those modules disabled failed to compile. `com.unity.modules.screencapture` stays optional.

**Changed**

- **`CrashSignals` reaches Android.** It is a shared launch option with a typed property. Before, the iOS key was reachable only through `SetCustomOption` and was not sent to Android. On Android it is read by the NDK module. A mask meant only for iOS, such as `CrashSignals.None`, also narrows or switches off native signal capture on Android when the NDK module is present, for example when iOS and Android share one options object. Leave it out of the Android options to keep every signal. See [Configuration](/sdk/unity/configuration#crashsignals).
- **Native SDKs moved to Android SDK 7.6.0 and iOS SDK 7.1.0.** Their option defaults changed: see the shake and notification-bar item under Breaking changes.
- **Feedback is opt-in and works when on.** Add the scripting define `BUGSEE_FEEDBACK` (or set the environment variable `BUGSEE_FEEDBACK=1` for the export) to link the feedback add-on. See [Feedback](/sdk/unity/feedback).
- **Android symbols.** The Editor's upload of Unity's `symbols.zip` now gives `libunity.so`, `libil2cpp.so` and `libmain.so` the unwind tables that Unity strips from that copy, taken from the same-build-id libraries in the built APK or AAB.
- **Option constants.** The package's tests check the `Options` constants against the option manifests that the native SDKs publish.
- **`Relaunch` and `RelaunchAsync` replace the whole option set** on both platforms. Pass the full set again. See [Lifecycle & status](/sdk/unity/lifecycle).
- **Breadcrumbs and log lines.** `CaptureBreadcrumbs` is off by default on both native SDKs, so `Bugsee.AddBreadcrumb` records nothing until you set it. `Bugsee.Log(message, level)` lines skip the log filter on both platforms.
- **`ResetVideoCapturePermission()` on iOS** logs a warning once, because iOS has no capture permission to reset.
- **`Bugsee.SetAttribute` in the Editor and on unsupported platforms** applies the same validation as on a device and throws `ArgumentException` for an invalid key or value. It still stores nothing.
- **The iOS Simulator.** The SDK logs a warning once at the first launch on the iOS or tvOS Simulator: its build has no crash reporter, so crashes, hangs and managed exceptions are reported only from a device.
- **`Bugsee.IsBlackout` on iOS** reads the state from the iOS SDK.

**Fixed**

- The Android Mono Portable PDB upload fetches `bugsee-cli` 0.9.0 when the installed CLI is older. Before, a machine with CLI 0.8.1 or 0.8.2 got a warning and no mapping, and managed frames stayed IL offsets.
- iOS: `xcodebuild` of an export with `BUGSEE_APP_TOKEN` and the Crash Report Extension on no longer fails with `Cycle inside Unity-iPhone`.
- iOS: an Append export no longer lists the Run Script phase twice after the IL2CPP arguments change.
- iOS: the symbol upload Run Script no longer passes an empty `--version` or `--build` when the export has no `MARKETING_VERSION` or `CURRENT_PROJECT_VERSION`. The values come from `BUGSEE_VERSION` and `BUGSEE_BUILD`, then from the built app.
- Android, Export Project: `assembleRelease` no longer fails in `:unityLibrary:buildIl2Cpp` on Unity 6 and 2021.3 because of the IL2CPP line map arguments.
- Android, Unity 6: a Minify build no longer stops in `:launcher:minifyReleaseWithR8` with a missing class such as `android.telephony.satellite.SatelliteManager`.
- Android: native (NDK) crash capture is set up on a Unity 6 build with AGP 9.0.0.
- Android, Windows: a build output under a path over 260 characters no longer breaks the symbol upload's reads or uploads a mapping under a wrong build id.
- The Bugsee Editor assembly compiles in an Editor without iOS Build Support.
- The build-output scans no longer stop at one bad folder or hide it silently.
- iOS: `BUGSEE_NO_SYMBOL_UPLOAD` also turns off the IL2CPP line map upload, as it does for the R8 mapping and native symbol uploads. Before, the line map upload ran when a token was set even with the switch set.
- The symbol upload also sends the native libraries that Unity's `symbols.zip` does not hold, when they are the build's own and still carry symbols.
- The client signature of a managed exception no longer depends on the Java call site on Android, and is the same recipe on both platforms.
- `Bugsee.Trace` with a map, list or array records the same JSON on both platforms (at most 8192 UTF-16 units). On Android, maps, lists and arrays you pass to the SDK are sent as JSON text and not as their type name.
- `AddAttachmentFile` on a report from `CreateReport` copies the file under the app's cache directory, not `/data/local/tmp`, which some Android 11 devices do not let the app write.
- Values that cross to native or become identifiers no longer follow the device's culture: a device with a decimal comma wrote `1,5`, and a bool was `"True"`.
- iOS: lifecycle events that arrive before the managed callback is registered are held (up to 128) and replayed in order after the registering `Launch` or `Relaunch` call, as on Android. A lifecycle payload that is a dictionary reaches your listener as a `Dictionary<string, object>`.
- Managed exceptions the SDK reports from Unity's log text no longer forward a hex value found in that text as a frame address.

**Known issues**

- Handled managed exceptions in a Release IL2CPP build on Android without IL2CPP line information stay unsymbolicated (no file and line) when the symbols are Public (symbol table only). Use Debugging symbols plus the IL2CPP line map. Development builds send no addresses on Android, and Debugging symbols do not change that. See [Symbolication: Android](/sdk/unity/symbolication/android#public-and-debugging-symbols).
- Switching the symbol level from Public to Debugging for the same `libil2cpp.so` build id may leave frames raw on the dashboard. This is open and under investigation ([issue 263](https://github.com/bugsee/bugsee-unity/issues/263)).
- After an iOS launch that ended before the app became active, the next launch may block the main thread for up to about 8 seconds while the crash report uploads. The fix is in the native iOS SDK and is not released yet. Normal Unity launches do not hit it, because the SDK starts while the app is active. The opt-in iOS native early launch starts the SDK at app launch, before the app is active, so an app that uses it can hit this.
- Secure rectangles and scaled or offset surfaces: with Resolution Scaling, `Screen.SetResolution` or a surface that is offset in the window, a view hierarchy node under a secure rectangle can keep its name and components ([bugsee-unity#291](https://github.com/bugsee/bugsee-unity/issues/291)). Set `CaptureViewHierarchy = false` if those names must not reach Bugsee. See [Privacy: Video](/sdk/unity/privacy/video).
- A report handler that throws does not drop the report, and is not a redaction boundary ([bugsee-unity#293](https://github.com/bugsee/bugsee-unity/issues/293)). See [Privacy: Report](/sdk/unity/privacy/report).

**Compatibility**

- Unity 2021.3 or later. iOS 15.0 or later, Android API 21 or later.
- Android: Bugsee Android SDK 7.6.0 (with `bugsee-android-ndk` 7.6.0), Bugsee Gradle plugin 4.1.1.
- iOS: Bugsee iOS SDK 7.1.0.
- `bugsee-cli` 0.9.0.

## Earlier releases

The 6.x release history is in the [6.x release notes](/sdk/unity/v6/release-notes).
