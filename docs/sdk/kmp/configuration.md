---
title: "Configuration (Beta)"
description: "Launch options of the Bugsee KMP SDK 0.2.0: BugseeLaunchOptions, the BugseeOptions keys, custom options, and every option with its platforms and default."
sidebar_position: 1
slug: "/sdk/kmp/configuration"
---

:::warning[Beta release]
This page documents the Bugsee KMP SDK **beta**. Option names, defaults, and behavior may change before the stable release.
:::

## Launching with options

Bugsee behavior is set with launch options. Set them on a `BugseeLaunchOptions` and pass it to `Bugsee.launch`:

```kotlin
import com.bugsee.kmp.*

val options = BugseeLaunchOptions()
options.captureVideo = true
options.reportingTriggerByShake = true
options.wifiOnlyUpload = true
Bugsee.launch("<your_app_token>", options)
```

Put this code in your shared launch function (see [Installation](/sdk/kmp/installation/#shared-launch-function)): a separate Android app module cannot call `Bugsee` itself.

`BugseeLaunchOptions` is generated from the option lists of the native SDKs (Android 7.7.0, iOS 7.2.0) and follows the Android SDK 7 naming.

- **Defaults** are the native SDK defaults of the current platform. They can differ between platforms; today only `captureVideoAdaptive` does.
- **Every option the platform knows is passed to the SDK on launch.** On Android the launch options therefore override options declared as `<meta-data>` in the app manifest. Do not declare the app token there: the SDK would launch itself and ignore `Bugsee.launch` (see [Installation](/sdk/kmp/installation/#android-1)).
- **Options of the other platform** can be set from common code, but are not sent. The tables below name the platforms of each option, and the Android extension module an option needs.
- **Values are checked when set.** Numbers are converted between Int and Float (a fraction is dropped). A value that does not fit the option, such as NaN, infinity or a number out of range, or an enum value the platform does not support (`BugseeFrameRate.Raw` on iOS), is ignored with an error in the log, and the option keeps its previous value.

To stop Bugsee, or relaunch it with other options, see [Lifecycle events](/sdk/kmp/lifecycle/#stop-and-relaunch).

## Option keys

Each option has a key shared by both native SDKs, such as `com.bugsee.option.capture.video`. The keys are constants of the `BugseeOptions` object, named after the property with a capital first letter: `captureVideo` is `BugseeOptions.CaptureVideo`.

Use the keys with the `Map` overload of `launch`:

```kotlin
Bugsee.launch("<your_app_token>", mapOf(
    BugseeOptions.CaptureVideo to true,
    BugseeOptions.Duration to 120,
))
```

The map goes through `BugseeLaunchOptions`, so it gets the same defaults and checks. The same holds for `relaunch(Map)`.

### Custom options

`setCustomOption` sets an option by its key:

```kotlin
val options = BugseeLaunchOptions()
options.setCustomOption("com.bugsee.option.some-option", true)
Bugsee.launch("<your_app_token>", options)
```

- A `BugseeOptions` key sets the matching property.
- Any other key is passed to the native SDK unchanged when the value is a String, a Boolean or a finite number. A key that does not start with `com.bugsee.option.` gets a warning in the log: Android SDK 7 ignores it. A value of another type, NaN or infinity is dropped, with an error in the log.
- The keys of 0.1.x and of the native SDKs 6 (`VideoEnabled`, `MaxRecordingTime`, ...) are ignored, with an error in the log that names the `BugseeOptions` key to use, when there is one. See the [migration guide](/sdk/kmp/migration/#launch-options).

## Available options

The **Default** column gives the value on both platforms unless it says otherwise. Enum values are the KMP enums: `BugseeFrameRate`, `BugseeVideoMode`, `BugseeVideoQuality`, `BugseeLogLevel`, `BugseeSeverity`, `BugseeStyle`, `BugseeCrashHandlerType`, `BugseeMemoryLeakMode` and `BugseeDataEncryptionMode`.

### Capture

|Property|Platforms|Default|Description|
|---|---|---|---|
|`advancedWebViewCapture`|Android, iOS|`true`|Inject Bugsee's script into WebView pages, which captures the requests the page makes and the elements to hide. See [Android WebView capture](/sdk/android/webview/).|
|`captureAVPlayer`|iOS|`false`|Record video played through `AVPlayerLayer` and `AVPlayerViewController`.|
|`captureBluetoothStatus`|iOS|`false`|Record the Bluetooth state as a trace. Your `Info.plist` must contain `NSBluetoothAlwaysUsageDescription` ("Privacy - Bluetooth Always Usage Description"). With `false`, Bugsee creates no Bluetooth manager.|
|`captureBreadcrumbs`|Android, iOS|`false`|Capture the breadcrumb trail of user and system events.|
|`captureBreadcrumbsExtras`|Android, iOS|`false`|Attach extra data to automatically collected breadcrumbs: on Android the `Intent` extras of system-event broadcasts, on iOS the notification `userInfo`.|
|`captureCameraPreview`|iOS|`false`|Record the live camera image shown in an `AVCaptureVideoPreviewLayer`. See [iOS configuration](/sdk/ios/configuration/#capture).|
|`captureCrashHandlerType`|iOS|`BugseeCrashHandlerType.MachAndBSD`|How the crash reporter intercepts crashes. See [Crash handler](/sdk/ios/configuration/#crash-handler).|
|`captureCrashSignals`|Android (needs `bugsee-android-ndk`), iOS|`128`|Which fatal signals the native crash handler intercepts. See [Crash signals](#crash-signals).|
|`captureDeviceAndNetworkNames`|iOS|`false`|Capture the device name, the Wi-Fi network name (SSID) and the mobile carrier name. See [Device and network names](/sdk/ios/configuration/#device-and-network-names).|
|`captureDiskSpace`|iOS|`false`|Include free and total disk space in reports, as device properties and system traces. See [Disk space](/sdk/ios/configuration/#disk-space).|
|`captureLogs`|Android, iOS|`true`|Capture console output: Logcat on Android, stdout and stderr on iOS. See [Console logs](/sdk/kmp/logs/).|
|`captureLogsLevel`|Android, iOS|`BugseeLogLevel.Verbose`|Least severe level kept; lower-priority lines are dropped. On iOS console output is recorded at the `Debug` level, so a stricter level drops all of it.|
|`captureLogsUseAllSources`|Android|`false`|Deprecated. Android SDK 7.7.0 accepts it and ignores it.|
|`captureNetwork`|Android, iOS|`true`|Monitor and capture network requests and responses.|
|`captureNetworkBodySizeLimit`|Android, iOS|`20480`|Maximum captured request/response body size, in bytes.|
|`captureNetworkBodyWithoutType`|Android, iOS|`false`|Also attach request/response bodies that have no declared content type; otherwise only textual bodies are kept.|
|`captureNetworkOnLaunch`|Android, iOS|`false`|Start network capture during `launch()` instead of when capture starts, so requests made during app startup are not missed. Costs a few milliseconds on the launching thread. On iOS it has no effect while a launch waits for the app to become active.|
|`captureNetworkUseDefaultSanitizer`|Android, iOS|`true`|Redact known sensitive keys in URL query parameters, HTTP headers and JSON bodies (`Bugsee.defaultNetworkSanitizer`). It runs only while no network filter is set. See [Privacy and network traffic](/sdk/kmp/privacy/network/).|
|`captureOSLogs`|iOS|`false`|iOS SDK 7.2.0 accepts it and ignores it: `os_log` output is not captured.|
|`captureOnDeviceSymbolication`|iOS|`false`|Symbolicate system frames on the device.|
|`captureRespectFlagSecure`|Android|`true`|Honor the platform's `FLAG_SECURE`: windows that set it are blanked in video and screenshots, excluded from the view hierarchy, and their input is dropped. An app that sets `FLAG_SECURE` broadly will see empty recordings after upgrading — set to `false` to restore pre-7.1.0 behavior.|
|`captureSampleBufferDisplayLayer`|iOS|`false`|Record video the app renders through `AVSampleBufferDisplayLayer`, such as WebRTC or custom players. Only samples backed by a pixel buffer are captured.|
|`captureScreenshot`|Android, iOS|`true`|Attach a screenshot to the report. Independent of `captureVideo`: with video off, a report still gets a screenshot.|
|`captureScreenshotScale`|Android, iOS|`1.0f`|Below `1.0`, reduces the detail of the report screenshot, for privacy, as `captureVideoScale` does for the video. `1.0` leaves it unchanged.|
|`captureStatusBarInfo`|iOS|`false`|On-screen indicators of pending reports and recording state, for testing the SDK itself. Has an effect only in a Debug build of the SDK; the published SDK accepts and ignores it.|
|`captureVideo`|Android, iOS|`true`|Record screen video for reports.|
|`captureVideoAdaptive`|Android, iOS|`false` on Android, `true` on iOS|Skip capturing new frames while nothing on screen has been redrawn, lowering CPU and battery cost on idle screens. A frame is still taken at least once per second.|
|`captureVideoFrameRate`|Android, iOS|`BugseeFrameRate.High`|How often frames are captured: `Low`, `Medium` or `High`. `Raw` (Android only; no cap) is meaningful only with `BugseeVideoMode.DirectBuffers`, otherwise the SDK uses `High`. `Raw` on iOS is ignored, with an error in the log.|
|`captureVideoFullscreenKeepRunning`|Android|`true`|Keep the MediaProjection session running in background (`true`: small ongoing CPU/battery cost plus a persistent foreground-service notification, but no re-prompt) versus tearing it down and re-acquiring on return to foreground (`false`: no background cost, but re-prompts on Android 14+).|
|`captureVideoFullscreenRememberUserDecision`|Android|`true`|Persist the user's MediaProjection (screen-capture) consent decision across launches, so they aren't asked again.|
|`captureVideoMaxFrameRate`|iOS|`0`|Highest capture frame rate. `0` uses the rate the frame-rate option picks.|
|`captureVideoMinFrameRate`|iOS|`0`|Lowest capture frame rate. `0` uses the rate the frame-rate option picks.|
|`captureVideoMode`|Android|`BugseeVideoMode.V2`|Screen-capture mode: `None`, `V1`, `V2` or `Fullscreen`. `DirectBuffers` records frames supplied from outside the SDK, which the KMP API cannot supply. See [Android configuration](/sdk/android/configuration/#enum-reference).|
|`captureVideoPrivacyBlur`|iOS|`true`|Blur the frames of a screen transition instead of leaving them out. `false` freezes the video for the transition; it is never recorded unprotected.|
|`captureVideoQuality`|Android, iOS|`BugseeVideoQuality.Default`|Quality of the recorded video: `Default`, `Medium` or `High`.|
|`captureVideoScale`|Android, iOS|`1.0f`|Additional down-scaling applied to recorded video (e.g. `0.5` halves both width and height).|
|`captureVideoSecureScrolling`|Android|`false`|In `BugseeVideoMode.V1`, skip more frames while secure views are on screen.|
|`captureVideoUsingCustomMuxer`|Android|`false`|Use Bugsee's lightweight MP4 muxer instead of Android's `MediaMuxer` for video encoding; produces less verbose log output.|
|`captureViewHierarchy`|Android, iOS|`true`|Capture the view hierarchy with reports. For Compose content on iOS, see [View hierarchy](/sdk/kmp/view-hierarchy/).|
|`captureWebSocket`|iOS|`true`|Capture WebSocket traffic.|
|`webViewDomainAllowlist`|Android|`""`|Deprecated by Android SDK 7.1.2.|
|`webViewReportTrigger`|Android, iOS|`false`|Whether an incident inside a WebView may open a native bug report.|

### Detection

|Property|Platforms|Default|Description|
|---|---|---|---|
|`detectAndReportAnomaly`|Android, iOS|`false`|Enable the built-in statistical performance-anomaly detector (per-bucket EWMA baselines persisted across sessions).|
|`detectAndReportAnrSampling`|Android|`true`|Sample the main thread's stack during an ANR and attribute the report to the derived culprit frames rather than to a single snapshot. Has an effect only with `detectAndReportExitNotResponding`.|
|`detectAndReportCrash`|Android, iOS|`true`|Catch and report crashes, uncaught Kotlin exceptions included. See [Android](/sdk/android/issue-detection/crashes/) and [iOS](/sdk/ios/issue-detection/crashes/).|
|`detectAndReportEarlyCrash`|Android, iOS|`true`|Handle crashes during app startup, so that their reports are sent first on the next launch. See [Android](/sdk/android/configuration/#detection) and [iOS](/sdk/ios/issue-detection/crashes/#early-crashes).|
|`detectAndReportExit`|Android, iOS|`true`|Report abnormal app exits, such as out-of-memory terminations, on the next launch. On Android the `detectAndReportExit…` options below select the exit reasons.|
|`detectAndReportExitDependencyDied`|Android|`false`|Report exits caused by a dependency process dying.|
|`detectAndReportExitExcessiveResourceUsage`|Android|`false`|Report exits caused by excessive resource usage.|
|`detectAndReportExitLowMemory`|Android|`true`|Report exits where the OS killed the app to reclaim memory.|
|`detectAndReportExitLowMemoryBackgroundAsError`|Android|`false`|Report a low-memory or Memory Limiter exit of an app that was not in the foreground as an error instead of a crash. An exit of an app in the foreground is a crash either way. See [Android configuration](/sdk/android/configuration/#detection).|
|`detectAndReportExitMemoryLimit`|Android|`true`|Report exits caused by the Android Memory Limiter (Android 17 and later), on the next launch, under the domain `AppExit::MemoryLimit`, as a crash. When `false`, such an exit is not reported at all.|
|`detectAndReportExitNotResponding`|Android|`true`|Report exits caused by the app not responding (ANR).|
|`detectAndReportExitNotRespondingAsCrash`|Android|`false`|Report ANR exits as crashes rather than as exits, so they group with crashes in the dashboard. Needs `detectAndReportExitNotResponding`.|
|`detectAndReportExitOther`|Android|`false`|Report exits the OS classifies with an "other" reason.|
|`detectAndReportExitPackageStateChanged`|Android|`false`|Report exits caused by a package state change.|
|`detectAndReportExitPackageUpdated`|Android|`false`|Report exits caused by the app package being updated.|
|`detectAndReportExitPermissionChanged`|Android|`false`|Report exits caused by a runtime-permission change.|
|`detectAndReportExitUnknown`|Android|`false`|Report exits with an unknown reason.|
|`detectAndReportExitUserRequested`|Android|`false`|Report exits triggered by the user (e.g. force-stop).|
|`detectAndReportExitUserWasStopped`|Android|`false`|Report exits caused by the system stopping the app.|
|`detectAndReportHang`|Android, iOS|`false`|Detect and report when the main (UI) thread is blocked long enough to count as a hang.|
|`detectAndReportHangFairLevel`|Android, iOS|`3000`|Main-thread block duration, in milliseconds, reported as a Fair hang. Must be smaller than the Medium level.|
|`detectAndReportHangMediumLevel`|Android, iOS|`5000`|Main-thread block duration, in milliseconds, reported as a Medium hang. Must be between the Fair and Severe levels.|
|`detectAndReportHangSampling`|Android|`true`|Sample the main thread's stack during a hang and attribute the report to the derived culprit frames rather than to a single snapshot. Has an effect only with `detectAndReportHang`.|
|`detectAndReportHangSevereLevel`|Android, iOS|`10000`|Main-thread block duration, in milliseconds, reported as a Severe hang. Must be greater than the Medium level. On iOS, levels that do not ascend all fall back to their defaults.|
|`detectAndReportHttpErrors`|Android, iOS|`false`|Convert HTTP 5xx (500–599) responses into error reports sent to Bugsee.|
|`detectAndReportMainThreadMisuse`|Android, iOS|`false`|Report blocking work done on the main thread, such as file I/O, network and database access. See [Android](/sdk/android/issue-detection/main-thread-misuse/) and [iOS](/sdk/ios/issue-detection/main-thread-misuse/).|
|`detectCrashFillEmptyExceptionStacks`|iOS|`false`|Fill in the stack of an uncaught `NSException` that has none from the crashing thread. This can change how such crashes are grouped.|
|`detectCrashSwiftAsyncStackTraces`|iOS|`true`|Stitch Swift async frames into the stacks recorded for C++ exceptions.|
|`detectFrustration`|Android, iOS|`false`|Detect user-frustration patterns (rage taps, dead taps, stuck loading, frozen UI) and report them as simulated errors grouped by screen and element.|
|`detectMemoryLeaks`|Android (needs `bugsee-android-leak`)|`true`|Detect and report memory leaks. See [Memory & thread leaks](/sdk/android/issue-detection/leaks/).|
|`detectMemoryLeaksDeepSampleRate`|Android (needs `bugsee-android-leak`)|`1.0f`|From `0` to `1`: the share of leaks eligible for a heap dump in the deep modes.|
|`detectMemoryLeaksMode`|Android (needs `bugsee-android-leak`)|`BugseeMemoryLeakMode.Fast`|`Fast`: retained-object detection without heap dumps. `DeepDebugOnly` adds a heap dump and leak-trace analysis on debuggable builds, `DeepEverywhere` in production builds too.|
|`detectThreadLeaks`|Android (needs `bugsee-android-leak`)|`false`|Detect and report thread leaks. See [Memory & thread leaks](/sdk/android/issue-detection/leaks/).|
|`ndkDetectAndReport`|Android (needs `bugsee-android-ndk`)|`true`|Catch and report native (NDK) crashes. See [Native crashes](/sdk/android/issue-detection/native-crashes/).|
|`ndkIncludeTombstoneLogs`|Android (needs `bugsee-android-ndk`)|`false`|Include the raw log buffers of the OS tombstone in native crash reports.|

### Reporting

|Property|Platforms|Default|Description|
|---|---|---|---|
|`reportingDefaultBugPriority`|Android, iOS|`BugseeSeverity.High`|Default severity of bug reports. The report dialog opens with it unless you pass one.|
|`reportingDefaultCrashPriority`|Android, iOS|`BugseeSeverity.Blocker`|Default severity assigned to crash reports.|
|`reportingDefaultErrorPriority`|Android, iOS|`BugseeSeverity.High`|Default severity assigned to error reports.|
|`reportingTriggerByBroadcast`|Android|`false`|Allow a report to be triggered by an Android broadcast intent.|
|`reportingTriggerByNotification`|Android|`false`|Show a notification that opens the report dialog when tapped.|
|`reportingTriggerByScreenshot`|Android, iOS|`false`|Open the report dialog when the user takes a screenshot.|
|`reportingTriggerByShake`|Android, iOS|`false`|Open the report dialog when the device is shaken.|
|`reportingUIDescriptionRequired`|Android, iOS|`false`|Make the Description field mandatory in the bug-reporting UI.|
|`reportingUIEmailRequired`|Android, iOS|`false`|Make the Email field mandatory in the bug-reporting UI.|
|`reportingUILabelsEnabled`|Android, iOS|`false`|Show the Labels input field in the bug-reporting UI.|
|`reportingUILabelsRequired`|Android, iOS|`false`|Make the Labels field mandatory in the bug-reporting UI (implies it is shown).|
|`reportingUIPrioritySelectorEnabled`|Android, iOS|`false`|Let the user set the report priority manually in the bug-reporting UI.|
|`reportingUIStyle`|iOS|`BugseeStyle.System`|Style of the report dialog: `Light`, `Dusk`, `BasedOnStatusBar` or `System`.|
|`reportingUISummaryRequired`|Android, iOS|`false`|Make the Summary field mandatory in the bug-reporting UI.|

### Storage and upload

|Property|Platforms|Default|Description|
|---|---|---|---|
|`buildTarget`|iOS|`null`|Name of the build target, sent with reports.|
|`buildType`|iOS|`null`|Build type, such as `debug` or `release`, sent with reports.|
|`dataEncryption`|iOS|`BugseeDataEncryptionMode.None`|Encryption of the data Bugsee collects: `None`, `OnDevice` or `EndToEnd`.|
|`duration`|Android, iOS|`60`|Length, in seconds, of the recording kept for a report (video, logs, breadcrumbs); older data rolls off.|
|`maxDataSize`|Android, iOS|`150`|Most disk space, in MB, that reports waiting to be sent may take. Past it, the oldest reports are deleted, errors before bug reports and bug reports before crashes; the newest crash is kept. Minimum `10`.|
|`maxPendingReportAge`|Android, iOS|`30`|Days a report may wait to be sent before it is deleted. `0` or less keeps reports with no time limit.|
|`maxPendingReports`|Android, iOS|`30`|Most reports that may wait to be sent; past it, the oldest are deleted, in the same order as for `maxDataSize`. Minimum `1`.|
|`notifyFlushDelay`|Android, iOS|`0`|Upload coalescing delay, in milliseconds, of the native SDKs' notification relay, which the KMP API does not expose. See [Android](/sdk/android/notification-relay/) and [iOS](/sdk/ios/notification-relay/).|
|`reportHandlerCallbackTimeout`|Android|`30`|Seconds the SDK waits for the report hooks (report fields filters, attachments provider) before it goes on without them. `0` disables the timeout. Not applied to crash reports.|
|`reportProcessingInProcess`|Android|`true`|When `true`, report export and upload run in-process on background threads; when `false` they go through Android's `JobScheduler` so they survive process death, at the cost of upload latency.|
|`wifiOnlyUpload`|Android, iOS|`false`|Defer report uploads until the device is on Wi-Fi.|

### Performance

|Property|Platforms|Default|Description|
|---|---|---|---|
|`performanceAdaptiveSampling`|Android, iOS|`true`|On top of the static sample rate, promote "interesting" unsampled transactions — scored at finish by status, duration outlier-ness, and span-tree complexity — into the standalone upload. Not active yet.|
|`performanceMonitoring`|Android, iOS|`true`|Master switch for performance monitoring (APM).|
|`performanceSampleRate`|Android, iOS|`0.01f`|Probability that a transaction is sampled for a standalone APM upload, which is not active yet. Does not affect capture — every transaction still flows into the report pipeline.|
|`performanceUploadMode`|Android|`"batched"`|How the standalone APM upload would send data: `"batched"` (30 s flush) or `"realtime"`. Not active yet.|

## Crash signals

`captureCrashSignals` is a bit set of the fatal signals the native crash handler intercepts. Combine the `BugseeCrashSignals` constants with `or`:

```kotlin
val options = BugseeLaunchOptions()
options.captureCrashSignals = BugseeCrashSignals.ABRT or BugseeCrashSignals.ILL or BugseeCrashSignals.TRAP
```

The constants are `ABRT`, `SEGV`, `BUS`, `ILL`, `FPE` and `TRAP`, one per signal, plus `All` (every signal), `None` (no signals) and `Default` (`128`, the default: the SDK chooses, which is every signal; combined with other bits it is ignored and the other bits are used as given).

- A signal left out keeps the handler it had before.
- The value is read once per process, so a launch or relaunch with another value takes effect after the app restarts.
- On Android the handler is the NDK one: the option takes effect only with the `bugsee-android-ndk` module in the app. SIGQUIT and SIGSYS are always intercepted there.
- On iOS, leaving out `ABRT` also stops uncaught Objective-C and C++ exceptions from being reported. With a Mach handler (`captureCrashHandlerType` `Mach` or `MachAndBSD`) a bad memory access is intercepted when either `SEGV` or `BUS` is selected. The SDK sets up no crash handler on the simulator or while a debugger is attached.
- `None` stops native crashes from being reported. Uncaught Kotlin and Java exceptions are still reported; turn `detectAndReportCrash` off to stop those too.
