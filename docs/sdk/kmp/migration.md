---
title: "Migrating from 0.1.x to 0.2.0 (Beta)"
description: "What changes for apps that move the Bugsee KMP SDK from 0.1.x to 0.2.0: requirements, Swift Package Manager on iOS, behavior changes, and the renamed launch options and APIs."
sidebar_position: 12
slug: "/sdk/kmp/migration"
---

0.2.0 moves the library to the Bugsee native SDKs 7.x: Android SDK 7.7.0 and iOS SDK 7.2.0. This page lists what changes for apps that upgrade from 0.1.x. For a new setup, start with [Installation](/sdk/kmp/installation/).

## Requirements

- **iOS 15.0 or later.** The minimum iOS deployment target is raised from 12.0 to 15.0.
- **Kotlin 2.4 or later in your project.** The library is built with Kotlin 2.4.21 and depends on
  `kotlin-stdlib` 2.4.21. Its iOS klibs carry metadata version 2.4.0, which older compilers cannot
  read; Android consumers on Kotlin 2.3 may work but are not supported.
- **iOS: Bugsee SDK 7.2.0 through Swift Package Manager; CocoaPods is not supported.** iOS SDK 7
  is published only as the Swift package `https://github.com/bugsee/spm`, not to CocoaPods, so
  remove `pod 'Bugsee'` from your Podfile. The library declares the package as a SwiftPM
  dependency (Kotlin SwiftPM import) and publishes it with the library, so you do not add Bugsee
  to your app yourself:
  - Build your shared module into the app with `embedAndSignAppleFrameworkForXcode` (direct
    integration). The Kotlin Gradle plugin links Bugsee into your Kotlin tests and framework. The
    first Xcode build fails with the command that adds the Kotlin linkage package, which brings
    Bugsee into the app, to your Xcode project (`integrateLinkagePackage`); run it, build again,
    and commit `KotlinMultiplatformLinkedPackage`, the project and the `Package.resolved` that
    Xcode writes.
  - The linkage package names its subpackage after the library version. After you update the
    library, the first Xcode build regenerates the package and fails with "Synthetic project
    regenerated"; resolve the packages in Xcode (File > Packages > Resolve Package Versions) and
    build again. Delete the previous version's folder under
    `KotlinMultiplatformLinkedPackage/subpackages`, which is left behind.
  - The Kotlin CocoaPods plugin (`kotlin("native.cocoapods")`) does not work with the library: it
    does not accept SwiftPM dependencies, and its `syncFramework` task, which the Xcode build
    runs, fails with "You are using CocoaPods integration with SwiftPM dependencies". Move the
    shared module to direct integration before upgrading
    ([migration guide](https://kotl.in/cocoapods-to-swiftpm-migration)).
- **Android: Bugsee SDK 7.7.0 and Bugsee Gradle plugin 4.x.** Apply `com.bugsee.android.gradle`
  (4.0.7 or newer) to your Android application module; plugin 3.x does not work with SDK 7.x.
- **Android: `compileSdk` 35 or later in your app.** The library's AARs declare `minCompileSdk`
  35, so the build of an app module with a lower `compileSdk` fails in
  `check<Variant>AarMetadata` (for example `checkDebugAarMetadata`: "requires libraries and
  applications that depend on it to compile against version 35 or later"). The 0.1.x AARs
  declared no minimum, although Compose 1.9, which `bugsee-kotlin-multiplatform-protect` depends
  on, already required 35. This concerns only the SDK your app compiles against: `minSdk` stays
  24.
- **Android: network and Compose extensions are not added automatically in KMP modules.** The
  Bugsee Gradle plugin does not see dependencies declared in Kotlin Multiplatform source sets, so
  add the extensions you need to your app yourself (for example
  `com.bugsee:bugsee-android-okhttp`, `com.bugsee:bugsee-android-compose`).
  `bugsee-kotlin-multiplatform-protect` and `bugsee-kotlin-multiplatform-compose` bring
  `bugsee-android-compose` with them.
- **Android: Ktor needs the Ktor extension only with an engine Bugsee does not capture.** The SDK
  captures Ktor's `Android` engine through its `HttpURLConnection` capture, and the `OkHttp`
  engine through `bugsee-android-okhttp` in the app. Do not install the Ktor extension on such a
  client: each request would be reported twice. With another engine, such as `CIO`, add
  `com.bugsee:bugsee-android-ktor-3` to the shared module's `androidMain` and install its plugin
  in the Android client, since Ktor plugins are set per client:
  `HttpClient(CIO) { install(BugseeKtor3Plugin.Plugin) }` (`com.bugsee.library.ktor3`). The
  plugin is Android-only, so create that client in `androidMain` (for example behind an
  `expect`/`actual` factory), not in `commonMain`. On iOS the `Darwin` engine is captured as any
  `NSURLSession` traffic.

## Android behavior changes

- `launch` starts Bugsee in any process that calls it. In 0.1.x it returned with only a debug log
  wherever the library's context provider had not run: in a process other than the app's main
  one, or when the app removed the provider from its manifest. The SDK now finds the application
  context itself there, as the native SDK does, and a launch that still fails logs a warning. An
  app that calls `launch` from `Application.onCreate` and runs other processes now gets Bugsee in
  each of them; check the process name before calling `launch` to keep it to the main process.
  Where the provider has not run, attachments given as `file://` or `content://` URIs (including
  `file:///android_asset/`) and `appearance.notificationTitleResId` cannot be read: they are
  skipped with an error in the log.
- `BugseeProtect` marks its content with the SDK's `Modifier.bugseeSecure()` (from
  `bugsee-android-compose`) instead of registering an overlay view with `addSecureView`. Android
  SDK 7 erases views registered with `addSecureView` on `stop()`, so an overlay view would no
  longer hide the content after a stop or a relaunch; the semantics mark survives both.
- `pause()` / `resume()` map to the SDK 7 blackout API. The `Paused` / `Resumed` lifecycle events
  are reported when a blackout starts / ends. `pause()` before `launch()` is now honored: capture
  starts paused and `Launched` is followed by `Paused`. A pause ends when the SDK stops (`Resumed`
  is reported before `Stopped`), so call `pause()` again before a relaunch.
- The lifecycle event `Started` is no longer reported on Android. `BeforeFeedbackShown` and
  `AfterFeedbackShown` are reported only when the app uses `bugsee-kotlin-multiplatform-feedback`
  (see [Feedback](#feedback)). The SDK 7 events `Launching`, `Stopping` and `ReportAssemblyFailed` have no
  0.1.x counterpart and are not reported either.
- Messages sent with `Bugsee.log(...)` are not passed through the log filter set with
  `setLogFilter`: Android SDK 7 treats them as already sanitized by your app. Only captured
  Logcat output is filtered.
- `BugseeNetworkEventStage.Cancel` is now reported on Android for aborted requests. Network
  timing updates bypass the network filter.
- The network filter can receive two `Before` events for one request on Android; the second one
  carries the request body. Redact each event by what it carries rather than by its stage.
- `BugseeExtendedReport.screenshot` returns only an image you assigned to it; Android SDK 7
  exposes the captured screenshot asynchronously, so the getter no longer returns it.
- `appearance.notificationTitleResId` is resolved to a string when you assign it.
- `deleteCollectedDataOnDevice` still deletes everything, including unsent reports. Call it after
  `stop()`; on Android the callback receives `false` when a report is being uploaded at that
  moment (that report is kept).
- Network event header values are stored as strings.
- A report fields post-filter now uses the `BugseeReportFields` it returns.
- The internal `endpoint` / `debug` custom options are now `com.bugsee.option.$$ENDPOINT` /
  `com.bugsee.option.$$DEBUG` on Android.

## iOS behavior changes

- Compose content is in the view hierarchy only with the new artifact
  `com.bugsee:bugsee-kotlin-multiplatform-compose` (Compose Multiplatform 1.9.3 or later) and only
  where you tag it with `Modifier.bugseeTag(name)` (`com.bugsee.kmp.compose`). iOS SDK 6, which
  0.1.x used, read the accessibility elements Compose Multiplatform exposes; iOS SDK 7 does not,
  and sees a Compose screen as one view. The artifact adds the Compose tree itself, for every
  composition on screen that has at least one `bugseeTag`:
  - tag the root of each screen, for example
    `ComposeUIViewController { Box(Modifier.bugseeTag("App")) { App() } }`, and the content of each
    Dialog, which is a composition of its own;
  - a node is named by its tag, then by its semantics (Button, Text, TextField, ...), then by its
    layout (Column, Row, Box, ...); the text of Text and TextField is not captured. The subtree of
    a password field, of a field with a sensitive autofill content type (password, credit card) and
    of `BugseeProtect` content is marked `secure` and sends no tags or test tags, as on Android;
  - the tree reaches Compose internals. On a Compose Multiplatform version whose internals differ
    from the ones the artifact was built against, it holds only the tagged composables, with their
    bounds and nesting. It still withholds the tags inside `BugseeProtect`, but sends those inside
    password and content type fields.

  Apps with native UI (Android views, UIKit, SwiftUI) do not need the artifact: the native SDKs
  capture their hierarchy. On iOS, `bugsee-kotlin-multiplatform-protect` depends on it:
  `BugseeProtect` marks its content secure in the tree.

  On Android nothing changes: the SDK walks Compose content by itself, with or without the
  artifact, and a tag names its node.
  Android SDK 7.7.0 does not send the tags of a Dialog's content, which is a window of its own.

- `pause()` / `resume()` map to the SDK 7 blackout API. The `Paused` / `Resumed` lifecycle events
  are reported when a blackout starts / ends. Stopping the SDK ends a blackout (`Resumed` is
  reported before `Stopped`); unlike on Android, a relaunch restores it.
- `pause()` no longer stops logs and network capture. iOS SDK 6 paused the video and the loggers;
  a blackout hides only what shows the screen (video, report screenshot, touches, keyboard and
  focus breadcrumbs, view hierarchy), while logs, network events and traces keep being recorded.
  Redact sensitive data with the log and network filters, or call `stop()` to halt all capture.
- Messages sent with `Bugsee.log(...)` are not passed through the log filter set with
  `setLogFilter`, as on Android; iOS SDK 6 filtered them. Only captured console logs are
  filtered.
- WebSocket events (open, send, message, close and error) reach the network filter as
  `BugseeNetworkEventStage.WebSocket`, as on Android. 0.1.x reported them as `Before`, and a
  WebSocket error as `Errors`.
- `pause()` before `launch()` is now honored: the session starts paused, and `Paused` is reported
  right away, before `Launched`. iOS SDK 6 ignored it.
- The lifecycle events `Started`, `BeforeFeedbackShown` and `AfterFeedbackShown` are no longer
  reported on iOS. The SDK 7 event `ReportAssemblyFailed` has no 0.1.x counterpart and is not
  reported.
- The report fields pre- and post-filters (`setReportFieldsPreFilter` / `setReportFieldsPostFilter`)
  and the attachments provider run on the SDK 7 report handler, as on Android:
  - the filters run for every report (`logException`, `upload`, crashes), not only for the report
    dialog;
  - they run on a background thread of the SDK, not the main thread, also for a hang report, and
    one at a time for the reports the running app raises: a hook that touches UIKit must post that
    work to the main thread and not wait for it (see `setReportAttachmentsProvider`);
  - the pre-filter receives the report's current fields (for `showReportDialog(summary, ...)`, the
    ones you passed) instead of empty ones, and a field it leaves unchanged is kept;
  - the report dialog opens with the severity you pass or `reportingDefaultBugPriority` (High by
    default); 0.1.x always opened it at Medium.
- A Kotlin exception's causes are reported on iOS: the reason of a logged exception or a Kotlin
  crash lists them after the message, one `Caused by: <cause>` line each (up to 10). The stack
  frames are those of the exception itself, not of its causes.
- The stack frames of a logged exception or a Kotlin crash on iOS start where the exception is
  created, as on Android, when the frames carry Kotlin symbols (a debug build); without them
  nothing changes. 0.1.x also sent the frames of the exception's constructors (`Throwable`'s, its
  superclasses' and its own), and the iOS SDK titles a `logException` report with the first frame,
  so the title read `… at …kfun:kotlin.Throwable#<init>…`. A Kotlin crash's report is titled with
  the exception name only.
- The Kotlin bindings of the native SDK moved from the package `cocoapods.Bugsee` to
  `swiftPMImport.com.bugsee.library`, and `com.bugsee.kmp.internal.ExceptionLoggingOptions` and the
  iOS `BugseeInternal.logFilterHandler` are removed. This matters only for code that calls the
  native SDK directly.
- The log filter set with `setLogFilter` is given to the SDK as a block
  (`+[Bugsee setLogEventFilter:]`) only while one is set; 0.1.x implemented the delegate's
  `bugseeFilterLog:` at all times. This matters only for code that calls the native SDK directly:
  - the SDK has one log filter block, so `setLogFilter` replaces one your app set with
    `setLogEventFilter:`, `setLogFilter(null)` removes it, and a later `setLogEventFilter:` replaces
    the KMP filter;
  - while the KMP filter is set, the SDK does not call a `bugseeFilterLog:` of your own delegate,
    because the block takes precedence over it.

## Attribute, trace and event values

0.1.x handed these values to the native SDK unchanged, so which types were kept depended on the SDK
and the platform. 0.2.0 converts them the same way on both platforms before the SDK gets them:

- `setAttribute` takes a String, a Boolean or a finite number. A value of another type, a
  collection included, NaN or infinity, and a Double that does not fit a Float (such as `1e39` or
  `1e-50`) are not set, and an error is logged. Byte, Short, UByte and UShort values are stored as
  Int, UInt and ULong values as Long.
- On Android a `Set<String>` attribute is not set either, although Android SDK 7 stores one: the
  rule is the same on both platforms.
- `trace` values, `event` params and report attributes (`BugseeExtendedReport.setAttribute`) take
  any value:
  - arrays and collections are recorded as lists, and maps as maps, copied during the call;
  - a date is recorded as an ISO 8601 string in UTC, such as `2026-01-31T09:30:00.250Z`: a
    `kotlin.time.Instant`, a `java.util.Date` on Android, an `NSDate` on iOS;
  - on Android a `BigDecimal` or a `BigInteger` is recorded as an exact number;
  - any other value, such as an enum or a data class, and a map key that is not a String, are
    recorded as their `toString()`, taken during the call;
  - NaN and infinity are recorded as text, `NaN`, `Infinity` or `-Infinity`: JSON has no such
    numbers, and the SDKs would write them differently (iOS SDK 7.2.0 as null);
  - on Android an enum is recorded as its name, as on iOS: Android SDK 7 records an enum passed to
    it as its ordinal.
- A custom launch option (`setCustomOption`, or an unknown key in the `Map` overload of `launch`)
  that is not a String, a Boolean or a finite number is dropped, and an error is logged: given a
  NaN or infinite launch option, iOS SDK 7.2.0 does not initialize the session.
- On Android the SDK stores a Double attribute as a Float: reports get the Float, and so does
  `getAttribute` after a restart. A Double that does not fit a Float would be dropped or become
  `-Infinity` or 0, so it is not set on either platform.
- On iOS the SDK records a Boolean in a trace value, an event param or a report as `1` or `0`, and
  `getAttribute` returns a Boolean attribute as a Byte, `1` or `0`.

## Network filter and redaction

The SDKs 7 redact captured network events: the `Authorization` and `Cookie` headers, `token` query
values, `password` body fields and the like (`captureNetworkUseDefaultSanitizer`, on by default).
They do it only while no network filter is set: a filter set with `setNetworkEventFilter` turns
this redaction off, and the events it keeps are recorded as the filter returns them. To keep the
redaction, call the new `Bugsee.defaultNetworkSanitizer` in the filter:

```kotlin
Bugsee.setNetworkEventFilter { event ->
    event?.let { Bugsee.defaultNetworkSanitizer.sanitize(it) }
    // your own redaction
    event
}
```

## Filters that throw

0.1.x recorded the event when the log or network filter threw an exception. 0.2.0 drops it, as the
SDKs 7 drop an event whose filter fails: a filter that throws partway may have redacted only part of
the event. The first failure of each filter is written once to the Bugsee log and the console,
with the exception's class only: its message may quote the event. Later failures of that filter
are not reported.

## Attachments

A report holds at most 5 attachments of at most 3 MB each on both platforms; the SDKs 6 kept 3.
The attachments of `setReportAttachmentsProvider` and `BugseeExtendedReport.addAttachment` count
together. An attachment over 3 MB is not added, and a warning is logged.

A file attachment (`BugseeAttachment.create(name, filePath)`) takes an absolute path or a `file://`
URI; on Android also a `content://` URI or `file:///android_asset/<path>`. For a file packaged with
the app, Compose Resources' `Res.getUri()` returns one of these on both platforms. A relative path
is not added on either platform, and an error is logged. 0.1.x read a relative path from the app
bundle on iOS and passed it to the Android SDK as it was.

## Extended reports

The SDKs 7 create no report while `isLaunched()` is `false` (Bugsee is stopped, launching or
stopping), or when they cannot prepare one. `createReport(provider)` then does not call `provider`
and logs a warning. To learn about it, use one of the new functions:

- `createReport(provider, onNotCreated)` calls `onNotCreated` instead of `provider`;
- `createReportOrNull { report -> … }` passes `null` instead of a report.

On Android `upload(report)` sends nothing while `isLaunched()` is `false` (Bugsee is stopped,
launching or stopping), and the SDK logs a warning. That includes a report created before `stop()`
and uploaded while Bugsee is stopped.

`BugseeExtendedReport.setScreenshotAsync(screenshot, onSet)` is new. On Android the `screenshot`
setter decodes the bytes, then encodes the image and writes it on the calling thread, which takes
over 100 ms for a screen-sized image, and the `createReport` callbacks run on the main thread
there. Use `setScreenshotAsync` in them, and upload the report from `onSet`:

```kotlin
Bugsee.createReport { report ->
    report.setScreenshotAsync(pngBytes) { Bugsee.upload(report) }
}
```

Until `onSet` runs, do not change the value you passed (a `Bitmap` or the `ByteArray`), and do not
set the `screenshot` property of the same report.

`BugseeExtendedReport.includeVideo` is new: `false` leaves the video out of the report when it is
uploaded, like `BugseeReportOptions.includeVideo` (see [Report options](#report-options)).

## Report options

`upload(...)` and `logException(ex, options)` take the per-call options of the report they create
as `BugseeReportOptions` and `BugseeExceptionOptions`. They mirror the per-call report options of
the SDKs 7: each class has only the options its call passes to the SDKs. The 0.1.x overloads still
work, and are deprecated:

| 0.1.x (deprecated) | 0.2.0 |
|---|---|
| `upload(summary, description, severity, labels, includeVideo)` | `upload(summary, description, severity, labels, BugseeReportOptions().also { it.includeVideo = includeVideo })` |
| `logException(ex, BugseeExceptionLoggingOptions)` | `logException(ex, BugseeExceptionOptions)` |
| `exceptionDomain` | `domain` |
| `rules.skipFrames` | `skipFrames` |
| `includeVideo` | `includeVideo` |
| `labels`, custom merging rules (`rules.setCustomOption`) | none: the SDKs 7 have no such options, so they are ignored (a debug message is logged for `labels`) |

In Kotlin, `logException(ex, null)` still compiles, with a deprecation warning, and logs the
exception as `logException(ex)` does. From Java, `Bugsee.INSTANCE.logException(ex, null)` no longer
compiles, because a `null` literal matches both two-argument overloads. In either language, call
`logException(ex)` instead.

To label a report, set its labels in a report fields filter (`setReportFieldsPreFilter` or
`setReportFieldsPostFilter`). The filter gets the report's fields, not the options of the call that
created the report.

## User identifier

`setEmail` / `getEmail` / `clearEmail` are removed: the native SDKs 7 replaced the email with a
user identifier. Use `setUserIdentifier` / `getUserIdentifier` / `clearUserIdentifier` instead.
The identifier is attached to every report and kept across app restarts; if it is an email
address, the server may link the reports to that user's account. `setUserIdentifier(null)` and
`setUserIdentifier("")` clear it on both platforms, and `getUserIdentifier()` returns `null` when
none is set. The email field of the report dialog edits the same value.

An email set with 0.1.x is carried over on iOS only: iOS SDK 7 reads the identifier from the
Keychain item iOS SDK 6 stored the email in, while Android SDK 7 does not read the email Android
SDK 6 stored. Call `setUserIdentifier` again after the upgrade, for example at app start, rather
than only when the user logs in.

## Feedback

The feedback chat is a separate artifact, as in the native SDKs 7, where it became an optional
add-on. Add `com.bugsee:bugsee-kotlin-multiplatform-feedback` (the same version as
`bugsee-kotlin-multiplatform`) and use `com.bugsee.kmp.feedback.BugseeFeedback`:

| 0.1.x | 0.2.0 |
|---|---|
| `Bugsee.showFeedback()` | `BugseeFeedback.show()` |
| `Bugsee.setDefaultFeedbackGreeting(greeting)` | `BugseeFeedback.setGreeting(greeting)` |
| `Bugsee.setOnNewFeedbackListener { messages -> … }` | `BugseeFeedback.setListener(object : BugseeFeedbackListener { override fun onNewMessagesReceived(messages: List<String>) { … } })` |

- `BugseeFeedbackEventListener` is removed. `BugseeFeedbackListener` also reports the messages
  the user sends (`onNewMessageSent`), and both callbacks run on the main thread.
- The artifact brings the Feedback add-ons: `com.bugsee:bugsee-android-feedback` on Android and
  the Swift package `github.com/bugsee/feedback-spm` on iOS. The Kotlin Gradle plugin adds the
  Swift package to the app through the linkage package, as it does for the core package; the
  first Xcode build after adding the artifact fails once with "Synthetic project regenerated".
- On Android the feedback screen does not open before `Bugsee.launch`.
- Android: the Feedback add-on needs Android Gradle plugin 8.1.1 or newer (its
  `androidx.dynamicanimation` 1.1 dependency requires it). Its Compose UI 1.8 also needs
  `compileSdk` 35, which every artifact requires anyway (see [Requirements](#requirements)).
- The greeting set with `setGreeting` is kept across app restarts on Android, but only until the
  app exits on iOS: set it at every start.
- The lifecycle events `BeforeFeedbackShown` and `AfterFeedbackShown` are reported on Android
  only: the iOS Feedback add-on does not report them.

## Appearance

`BugseeAppearance` keeps its properties; each property's KDoc names the platforms it applies to.

- Setting a property of the other platform is still ignored, but now logged once per property;
  reading it still returns `null`.
- On iOS a color reads `null` until it is set through `Bugsee.appearance`, as on Android. 0.1.x read
  the native `BugseeTheme`, so it also returned the SDK default and a color your app set only there.
  Many iOS SDK 7 defaults follow light and dark mode (the feedback backgrounds are the system
  background), which an ARGB `Int` cannot: written back, it would fix the color, and the feedback
  chat and e-mail screen would keep one style. Setting `null` still goes back to the SDK default.
  The read-only colors (`mainBugseeColor`, …) still return the SDK's colors.
- `feedbackEmailSkipTextColor` now also works on iOS (`BugseeTheme.feedbackEmailSkipColor`).
- `reportSendButtonColor` and `reportCloseButtonColor` (iOS) are deprecated: iOS SDK 7 does not
  apply them.
- On iOS an unset placeholder (`reportSummaryPlaceholder`, …) reads as `null` instead of `""`.
- The feedback colors take effect only in apps that use `bugsee-kotlin-multiplatform-feedback`.
- The native SDKs do not apply every property they declare; the property KDoc says so:
  - the iOS SDK 7.0 feedback screens use only `feedbackBackgroundColor` and the feedback e-mail
    screen colors (`feedbackEmailBackgroundColor`, `feedbackEmailContinueActiveColor`,
    `feedbackEmailContinueNotActiveColor`, `feedbackEmailSkipTextColor`);
  - Android SDK 7.5 ignores `reportActionBarButtonBackgroundClickedColor`,
    `feedbackActionBarButtonBackgroundClickedColor`, `feedbackEmailSkipBackgroundClickedColor`,
    `feedbackEmailContinueClickedColor`, `feedbackLoadingBarBackgroundColor`,
    `feedbackLoadingTextColor` and `feedbackErrorTextColor`.

## Launch options

`BugseeLaunchOptions` is generated from the option manifests of the native SDKs (Android 7.7.0,
iOS 7.2.0) and follows the Android SDK 7 naming.

- **Keys** are the shared SDK 7 keys (`com.bugsee.option.*`), available as constants on the new
  `BugseeOptions` object. Use them with `setCustomOption` or the `Map` overload of `launch`.
- **Defaults** are the native SDK defaults of the current platform; they can differ between
  platforms (today only `captureVideoAdaptive`).
- **Every option the platform knows is passed to the SDK on launch**, so on Android the launch
  options override options declared as `<meta-data>` in the app manifest.
- Options of the other platform can be set but are not sent; each property's KDoc names its
  platforms and, for Android extension options, the required module.
- Values are checked against the option type when set: numbers, unsigned ones included, are
  converted between Int and Float (a fraction is dropped, as the Android SDK does), and enum
  options also accept the native Int value or a native constant name of either SDK (`1`, `"Low"`,
  `"DEEP_DEBUG_ONLY"`). A value that does not fit, or an enum value the platform does not support
  (`BugseeFrameRate.Raw` on iOS), is ignored with an error in the log, and the option keeps its
  previous value. A number does not fit an Int option when it is NaN, infinite or outside the Int
  range, an enum option unless it is a whole number in the Int range, or a Float option when it is
  NaN, infinite, outside the Float range, or not 0 but so close to 0 that it would become 0 as a
  Float.
- The `Map` overloads of `launch` and `relaunch` go through `BugseeLaunchOptions` on both platforms,
  so they also get the defaults and the type checks.
- **The keys of 0.1.x and SDK 6 are no longer read.** In 0.1.x the `BugseeLaunchOptions(Map)`
  constructor and iOS `launch(token, Map)` translated the 0.1.x keys (`VideoEnabled`,
  `MaxRecordingTime`, ...), while Android `launch(token, Map)`, Android `relaunch(Map)` and iOS
  `relaunch(Map)` passed the map to SDK 6, which read its own keys (`LogLevel`,
  `DetectAppLaunchCrash`, ...). In 0.2.0 these keys are ignored on both platforms, with an error in
  the log that names the `BugseeOptions` constant to use instead, such as
  `BugseeOptions.CaptureVideo`, when SDK 7 has one. This applies to the keys of the 0.1.x raw map,
  the keys that `BugseeLaunchOptions`, `BugseeLaunchOptionsAndroid` and `BugseeLaunchOptionsIos`
  sent, the Android SDK 6 keys, and the iOS SDK 6 keys that iOS SDK 7 still reads under their old
  names (`BuildType`, `SanitizeNetworkData`, ...), except `endpoint`. A constant has the name of the
  property in the table below with a capital first letter: `captureVideo` is
  `BugseeOptions.CaptureVideo`.
- Any other key is passed to the SDK unchanged. A key that does not start with
  `com.bugsee.option.` gets a warning in the log: Android SDK 7 ignores it.
- Some defaults change with SDK 7.
  - `maxDataSize` is 150 (was 50).
  - `detectAndReportExit` is on (`detectAppExit` was off).
  - The report triggers are off by default. On Android `reportingTriggerByShake` and
    `reportingTriggerByNotification` are off (0.1.x had `shakeToReport` and
    `notificationBarTrigger` on). On iOS `reportingTriggerByScreenshot` is off (0.1.x had
    `screenshotToReport` on), and `reportingTriggerByShake` is off as in 0.1.x (iOS SDK 7.0.x had
    it on, 7.1.0 turned it off). Turn on the triggers you want to keep.
  - iOS: `detectAndReportEarlyCrash` and `captureVideoAdaptive` are on; iOS SDK 6 had neither.
  - iOS: `captureCrashHandlerType` is `MachAndBSD`. 0.1.x used BSD signal handlers only
    (`enableMachExceptions` was off).
- `captureScreenshot` does not depend on `captureVideo` on either platform: with video off, a
  report still gets a screenshot unless `captureScreenshot` is off.
- `captureCrashSignals` is a bit set of the signals the native crash handler intercepts; combine
  the `BugseeCrashSignals` constants with `or` (`BugseeCrashSignals.ABRT or BugseeCrashSignals.TRAP`).
  The default `BugseeCrashSignals.Default` lets the SDK choose (every signal); combined with other
  bits it is ignored. It is read once per process, so a relaunch with another value takes effect
  after the app restarts. On Android it needs the `bugsee-android-ndk` module. On iOS, leaving out
  `ABRT` also stops uncaught Objective-C and C++ exceptions from being reported.
- `BugseeLaunchOptionsAndroid` and `BugseeLaunchOptionsIos` are removed; all options live on
  `BugseeLaunchOptions`. The class is no longer `open`.

Renamed properties:

| 0.1.x | 0.2.0 |
|---|---|
| `maxRecordingTime` | `duration` |
| `shakeToReport` / `screenshotToReport` | `reportingTriggerByShake` / `reportingTriggerByScreenshot` |
| `notificationBarTrigger` (Android) | `reportingTriggerByNotification` |
| `crashReport` | `detectAndReportCrash` |
| `detectAppExit` | `detectAndReportExit` |
| `ndkCrashReport` (Android) | `ndkDetectAndReport` (needs `bugsee-android-ndk`) |
| `videoEnabled` / `screenshotEnabled` | `captureVideo` / `captureScreenshot` |
| `videoMode` / `videoQuality` (Android) | `captureVideoMode` / `captureVideoQuality` |
| `videoScale` (iOS, `Double`) | `captureVideoScale` (`Float`) |
| `frameRate` / `minFrameRate` / `maxFrameRate` | `captureVideoFrameRate` / `captureVideoMinFrameRate` / `captureVideoMaxFrameRate` |
| `viewHierarchyEnabled` | `captureViewHierarchy` |
| `monitorNetwork` / `maxNetworkBodySize` | `captureNetwork` / `captureNetworkBodySizeLimit` |
| `monitorWebSocket` (iOS) | `captureWebSocket` |
| `monitorDiskSpace` / `monitorBluetoothStatus` (iOS) | `captureDiskSpace` / `captureBluetoothStatus` |
| `enableMachExceptions` (iOS, `Boolean`) | `captureCrashHandlerType` (`BugseeCrashHandlerType`): `true` → `Mach`, `false` → `BSD`; the new default is `MachAndBSD` |
| `statusBarInfo` (iOS) | `captureStatusBarInfo` |
| `defaultCrashPriority` / `defaultBugPriority` / `defaultErrorPriority` | `reportingDefaultCrashPriority` / `reportingDefaultBugPriority` / `reportingDefaultErrorPriority` |
| `reportSummaryRequired` / `reportDescriptionRequired` / `reportEmailRequired` | `reportingUISummaryRequired` / `reportingUIDescriptionRequired` / `reportingUIEmailRequired` |
| `reportLabelsEnabled` / `reportLabelsRequired` | `reportingUILabelsEnabled` / `reportingUILabelsRequired` |
| `reportPrioritySelector` | `reportingUIPrioritySelectorEnabled` |
| `bugseeStyle` (iOS, `String`) | `reportingUIStyle` (`BugseeStyle`) |

Unchanged names: `captureLogs`, `wifiOnlyUpload`, `maxDataSize`, `captureAVPlayer`, `captureOSLogs`,
`captureDeviceAndNetworkNames` (now iOS only). iOS SDK 7.2.0 accepts `captureOSLogs` and ignores
it: it does not capture `os_log` output.

Removed without a direct replacement: `serviceMode` and `fallbackVideoMode` (Android; use
`captureVideoMode`), `handleAnr` (Android; see the `detectAndReportExitNotResponding` family),
`killDetection` (iOS; out-of-memory kills are reported through `detectAndReportExit`).

Enums: `BugseeFrameRate` gains `Raw` (Android); `BugseeVideoMode.V3` / `V4` are replaced by
`Fullscreen` / `DirectBuffers`. New: `BugseeMemoryLeakMode`, `BugseeDataEncryptionMode`, `BugseeStyle`,
`BugseeCrashHandlerType`, and the `BugseeCrashSignals` constants.
