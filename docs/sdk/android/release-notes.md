---
title: "Release notes"
description: "Release history for Bugsee Android SDK 7.x."
sidebar_position: 17
slug: "/sdk/android/release-notes"
---

Release history for Bugsee Android SDK 7.x. Looking for the previous major version? See the [6.x release notes](/sdk/android/v6/release-notes). See the [migration guide](/sdk/android/migration) when planning your upgrade from 6.x.

## 7.7.0 (December 7 2026)

A release that adds per-report video exclusion, reports Android 17 Memory Limiter kills, caps report
attachments, and gives detector-made reports stable exception names. Read **Behavior changes**
before you upgrade.

**Behavior changes**

- **Detector-made reports have stable exception names.** Reports the SDK builds itself (ANR, hang,
  exit, anomaly and similar detections) are now named `Bugsee<Kind>Exception`, derived from their
  domain, instead of a generic name. Issues for these reports **regroup once** after the upgrade:
  expect new issues next to the old ones for the same problem.
- **Attachments are limited to 5 per report and 3 MB each.** The count limit was 1000 and there was
  no size limit. An attachment over either limit is skipped with a warning in the SDK log. See
  [Attachments](/sdk/android/report-handler#attachments).
- **`createReport(...)` and `upload(Report)` are refused unless the SDK is launched.** The
  `createReport` listener receives `null` and `upload(Report)` does nothing, instead of building a
  report with no capture behind it.
- **Android 17 Memory Limiter kills are reported by default.** On devices that enforce the limiter,
  new `AppExit::MemoryLimit` reports appear. Turn them off with `DetectAndReportExitMemoryLimit`.
  See [Abnormal exits](/sdk/android/issue-detection/exits).
- **Reports now carry `app.permissions`.** The permissions the app requests were never written
  before because of a lookup bug. Keys are full permission names, with `.` replaced by `:` on the
  wire (`android:permission:CAMERA`).

**New**

- **Leave the video out of a single report.** `Report.setVideoIncluded(false)` (and
  `Report.isVideoIncluded()`), the `ReportOptions.VideoIncluded` key for `Bugsee.logException(Throwable,
  Map)`, and a new `Bugsee.upload(summary, description, severity, labels, options)` overload. The
  manifest then carries an absent `video` entry with the reason `excluded_by_app`; a video that
  could not be exported for lack of disk or memory is absent with `low_disk_memory`. See
  [Leaving the video out of a report](/sdk/android/manual/bug-reporting#leaving-the-video-out-of-a-report).
- **`DetectAndReportExitMemoryLimit`** (`com.bugsee.option.detect.exit.memory_limit`, default
  `true`) reports Android 17 Memory Limiter kills as `AppExit::MemoryLimit`. Exit reasons the SDK
  does not recognise are now visible under `DetectAndReportExitUnknown`.

**Changes**

- **`Bugsee.logException(Throwable, Map)` is no longer deprecated.** It is the way to pass
  `ReportOptions`.
- **`CaptureLogsUseAllSources` is deprecated and has no effect.** Nothing has read it for some time;
  the SDK always captures the default logcat sources. The key is still accepted.
- **URL credentials and tokens are redacted from exception messages in `crash.json`.** User info,
  query strings and fragments in URLs quoted by an exception message no longer reach the report.
- **A rejected access token is dropped on the launch session request.** Any definitive rejection
  of the stored token (not only HTTP 401) now triggers one retry without it, instead of re-sending
  the dead token on every launch.
- **`setScreenshotAsync` guidance.** Upload from its completion callback, as the
  [documentation](/sdk/android/manual/bug-reporting#replacing-the-screenshot) now says.

**Fixes**

- **Optional-library detection survives R8.** In a minified app the SDK could conclude that an
  optional library (for example AndroidX fragments) was absent although the app shipped it, because
  R8 renamed the probed class. The names are now kept.
- **First-frame time and several startup-trace and tracker fixes** that affect performance traces
  only.

## 7.6.1 (November 26 2026)

A patch release on top of 7.6.0. It fixes a native crash in screen capture.

**Fixes**

- **A native crash (SIGSEGV) during screen capture is fixed.** On Android 7.0 (API 24) and later,
  an Activity or a `SurfaceView` that was torn down while the SDK captured a screenshot or a video
  frame could crash the app inside the system's `PixelCopy` call, with no Java exception. The SDK
  now captures from its own private copy of the surface and releases the copy as soon as the
  request returns. This adds a small amount of work on the SDK's capture thread for each window
  layer and none on the main thread. If the copy cannot be made, that frame is skipped and one
  warning per process is written to the SDK log.

## 7.6.0 (November 16 2026)

A release that turns two report triggers off by default and hardens network capture, the internal
log, crash recovery, privacy masking and report storage. It also includes everything in 7.5.1. Read
**Behavior changes** before you upgrade.

**Behavior changes**

- **The shake and notification-bar triggers are off by default.** `ReportingTriggerByShake`
  (`com.bugsee.option.reporting.triggers.shake`) and `ReportingTriggerByNotification`
  (`com.bugsee.option.reporting.triggers.notification-bar`) now default to `false`, so all four
  built-in triggers are off unless you turn them on. Several launch paths fall back to the SDK
  defaults instead of the app's options, and an on-by-default trigger meant a gesture or a standing
  notification the app never asked for. Apps that set either option explicitly are unaffected. A
  configuration saved by an older SDK keeps the values stored in it. See
  [Bug reporting](/sdk/android/manual/bug-reporting) and the
  [migration guide](/sdk/android/migration).
- **`HttpURLConnection` captures keep the URL as written.** The URL is no longer
  percent-decoded, as with OkHttp and Cronet. Encoded reserved characters (`%23`, `%26`, `%3F`,
  `%40`) used to become live delimiters before the default sanitizer parsed the URL, which could
  leak a user name or a token. A network event filter (`setNetworkEventFilter`), a breadcrumb URL
  and a network entry now see the encoded form (`%20`, `%C3%A9`).
- **An `HttpURLConnection` response body is captured without blocking your call.** With body
  capture on, the SDK used to read the body inside your own `getResponseCode()` or
  `getInputStream()` call, which hung streaming responses such as server-sent events and long
  polls. It now copies what your code reads, and the body reaches subscribers and your network
  event filter as a second event for the same request, marked as an override, after you reach the
  end of the stream, close it, or it fails. The filter runs for that event on an SDK thread, so it
  must make the same keep-or-drop decision for every event of one request id. A body that was not
  read to its end is reported as not there. The memory used to hold pending bodies is bounded.
- **Uploads of recovered reports honour `WifiOnlyUpload`.** After a relaunch, a pending bundle used
  to upload over metered data even with the option set. It is now scheduled with the same network
  requirement the SDK uses for its other uploads when the option is set, and the SDK keeps one
  pending upload job per bundle.
- **The `WifiOnlyUpload` wait notices Wi-Fi joining while mobile data stays up.** It re-evaluates on
  every connectivity change and requires a validated Wi-Fi network that can reach the internet.
- **A WebView client you set now receives `onRenderProcessGone` and `onSafeBrowsingHit`.** Its
  answer is used, so a renderer crash that your client handles no longer kills the app. A plain
  `new WebViewClient()` that you set is no longer mistaken for the platform default, so links are
  not all opened in an external browser.

**Privacy**

- **HTTP breadcrumb URLs are redacted before they reach the report.** The default network
  sanitizer runs on breadcrumbs of type `http` whose URL is text, ahead of your breadcrumb filter.
  It covers the SDK's network capture, the WebView bridge and `Bugsee.addBreadcrumb`, applies when
  `requiresFiltering` is true, and follows `CaptureNetworkUseDefaultSanitizer`.
- **A huge secure-area coordinate still masks.** An edge that saturated and wrapped made the
  rectangle inside out, so the mask was skipped. Edges are computed in `double` and clamped, and a
  `NaN`, an infinity or a non-positive scale covers the whole frame.
- **The Compose secure-area scanner fails closed.** When a node cannot be read, or the scan cannot
  run, the walk covers the whole managing view instead of reporting that nothing is secure, which
  used to unpublish fields that were masked before.
- **A WebView's reported page scale is validated** where it is stored, so secure-field rectangles
  cannot collapse.

**Fixes**

- **Auto-launch after the process is restarted starts the components with the restored options.**
  They used to start with defaults while reporting used the restored options.
- **An uncaught exception is recorded before its report is built.** A cycle in the options you pass
  to `logException` no longer breaks the crash report.
- **A native crash is still reported when its data cannot be fully copied,** and a native crash
  record that was only partly written no longer corrupts the next one.
- **Saved reports are read more reliably.** A saved report whose options can no longer be resolved
  is still read, and an unusable pending report is rebuilt as a corrupt one instead of being read
  as empty. A bug report from the dialog keeps its place in the queue from its first save.
- **The first `logcat` start reads from the session start,** not the whole ring buffer. A large
  backlog used to cost about 0.8 to 1.2 s of CPU on a background logging thread and delayed the
  current lines, so a short-session crash report could carry its log late or not at all.
- **The `logcat` reader parses records by header, not by blank lines,** infers the year per record
  and follows time zone changes, and restarts when its child process ends on its own.
- **The SDK's own log** is written by exactly one thread, and a broken record no longer spoils the
  export.
- **Restored options:** enum options come back as constants when a persisted configuration is read
  back, and API 21 devices restore booleans that were stored as integers.
- **Capture files are not corrupted by a failed write,** and a native view hierarchy larger than
  16 MiB is dropped and marked as truncated.
- **Screen recording:** rotating the device during the screen-capture consent dialog is no longer
  counted as a denial, a deadlock between two recording locks is fixed, and a recording service
  stops only the recording it started.
- **Values in reports are written correctly.** Very large whole numbers no longer wrap, decimals
  keep their exact value, big numbers are written as numbers, map entries with non-text keys are
  kept, and a value that cannot be encoded is replaced by a marker. Maps and sets keep their order.

**Compatibility**

- No new options: the set of option keys is the same as in 7.5.1. The only default that changed is
  the two triggers above.

## 7.5.1 (November 11 2026)

A stability release. It removes a set of memory leaks, hardens out-of-memory handling in the
compression code, fixes several lifecycle problems, and adds two read-only version getters. A few
behaviors change in small ways; read the notes under **Behavior changes** before you upgrade.

**New features**

- **Read the running SDK version.** `Bugsee.getSdkVersion()` returns the version of the SDK that is
  running (for example `"7.5.1"`), and `Bugsee.getSdkBuild()` returns the short commit hash of its
  build. Both are static and read-only, work before `launch()`, and need no application context or
  token. They are kept by name through R8, so wrappers and embedders can look them up by
  reflection. They return the values the SDK writes to the environment of reports built in this
  process as `sdk.version` and `sdk.build`; a recovered report keeps the identity of the session
  that produced it.

**Memory leaks**

Each item below stopped the SDK from holding on to a destroyed Activity, a View, a thread or other
memory longer than needed.

- **WebView.** The interception registry no longer holds a WebView, its wrapper and the Activity
  that the app's `WebViewClient` captures.
- **Startup tracing.** The first Activity is released if it is destroyed before its first draw.
- **Privacy masking.** After a masked view leaves the screen, the SDK checks on the main thread,
  about every 0.5 s and backing off to every 8 s while the view stays attached, until it has
  released the view. Before, a backgrounded app kept the last Activity alive through it.
- **Compose.** The secure-area scanner no longer keeps a view-root handler, and a rebind that raced
  with a detach is handled.
- **Threading and reflection.** The SDK's internal handler caches hold their values weakly so
  stopped looper threads can be collected, and the reflection cache no longer holds classes and
  class loaders.
- **Network.** The `HttpEngine` adapter holds its current callback weakly.
- **Screen capture.** The manual-draw capture engine no longer keeps views after a skipped or
  failed frame or leaves ripple animations altered.
- **Report screenshots, report dialog and screenshot editor.** The screenshot helper is released
  after each report, a report dialog closed for good without Send or Discard releases its request,
  the editor's back-press dialog is dismissed when the editor stops, and the annotated bitmap is
  recycled once it has been written.
- **Displays.** The display tracker takes its `DisplayManager` from the application context.
- **Span attributes.** An object passed as a span attribute value (an Activity or View, for
  example) is no longer kept by the span; see **Behavior changes**.
- **Leak extension.** Navigation observers no longer accumulate, the Compose composition watcher no
  longer holds its target strongly, and a stale ViewModel monitor is dropped.
- **Feedback.** The chat poll is cancelled when the chat closes, and the Compose `FeedbackApp`
  clears only a listener that it set itself.

**Other fixes**

- **Rare out-of-memory failures in compression no longer abort the process.** If the LZ4 or xxHash
  native code cannot allocate memory, it now raises a Java `OutOfMemoryError` instead of aborting.
- **The cached visual context works for secondary displays.** It was returned as `null` when it
  was already cached for the display.
- **Out of memory while drawing annotations keeps the report.** The report is delivered with the
  unannotated screenshot.
- **ViewModel leak detection survives a relaunch.** In an Activity that outlives a `relaunch()`, it
  reports to the current run again.
- **A startup transaction no longer stays open.** If the first Activity is destroyed before its
  first draw (other than for a configuration change), the transaction is now recorded with status
  `CANCELLED` instead of staying open until `stop()`.
- **The screenshot trigger releases its callback on Android 14 and later.** The system
  `ScreenCaptureCallback` is unregistered when the screenshot trigger is disabled.

**Behavior changes**

- **Span attributes are normalized when set.** `Span.getAttributes()` returns plain copies made
  when `setAttribute` is called, not your objects. Strings, booleans, `Character` and the standard
  number types (`Integer`, `Long`, `Double`, `Float`, `Short`, `Byte`, `BigDecimal`, `BigInteger`)
  are kept as they are. Any other number becomes a `Long`, and a subclass of `BigDecimal` or
  `BigInteger` becomes a `Double` or a `BigInteger`. A `CharSequence` becomes a `String`, any
  `Iterable` an `ArrayList`, an object array an `Object[]`, and a map is copied without the
  entries that have a non-`String` key or a `null` value. Any other object becomes its
  `toString()`, and nesting deeper than 8 levels becomes an empty string. At most 10,000 elements
  are kept per value in total; primitive arrays are not counted and are stored as given.

  :::note[Behavior change]
  The copy, including your object's `toString()`, now runs on the thread that calls
  `setAttribute`, often the main thread. Before, it ran at encode time on a background thread.
  :::

  :::note[Behavior change]
  `performance.json` in reports used to leave out attribute values that are not serializable (an
  Activity or View, for example). It now carries their `toString()` text, which sampled
  transactions uploaded to Bugsee already carried. Enum values are written as their name instead
  of their ordinal. That text can include application data, so do not put sensitive objects into
  span attributes.
  :::

- **A report dialog closed for good without Send or Discard** (for example, swiped away from
  the recent-apps list) no longer keeps its report in memory. The report is not sent, and the next launch
  discards the unsent copy, as before.
- **A periodic main-thread timer** runs while the SDK holds a masked view that has left the screen;
  see **Privacy masking** above.
- **Report screenshots use a helper thread per report,** which is freed afterwards. On the one
  device it was measured on, later report screenshots were about 4.5 ms slower and about 3.6 MB of
  native memory was freed.

**Compatibility**

- New public API: `Bugsee.getSdkVersion()` and `Bugsee.getSdkBuild()`. No new options.
- The ProGuard rules shipped in the AAR gain keep rules for an internal WebView class and for
  `Bugsee.getSdkVersion()` / `getSdkBuild()`. No change is needed in your rules.

**Known limitations**

The SDK holds these objects you set strongly until you replace them, set them to `null`, or the
process ends: the report handler, report filters, the lifecycle listener, a wrapper you supply, and
the feedback listener. Do not let them capture an Activity, Fragment or View, and pass `null` when
their owner goes away.

:::note[Known limit]
The `FeedbackListener` you set with `Feedback.setOnNewFeedbackListener` is kept across
`Bugsee.stop()`, `launch()` and `relaunch()`, as in 7.5.0, so set it once. `null` takes effect
asynchronously, so one more callback may still arrive on a worker thread.
:::

:::note[Known limit]
Only one Activity is tracked for the screenshot callback. An Activity on another display can keep
its callback until it is destroyed.
:::

## 7.5.0 (November 6 2026)

A feature and reliability release. The NDK handler can be told which fatal signals to intercept,
and the SDK keeps running when its native libraries are missing or cannot be linked. Report
attachments are safer once a report is submitted, and several capture and trace values are more
accurate.

**New features**

- **Choose the fatal signals the NDK handler intercepts.** The new `NdkOptions.CrashSignals` option
  (`com.bugsee.option.capture.crash-signals`) takes a bit set of the `CrashSignals` constants:
  `ABRT` (1), `SEGV` (2), `BUS` (4), `ILL` (8), `FPE` (16) and `TRAP` (32), or `ALL` (63) for every
  one of them. The bit values are the same as the iOS `BugseeCrashSignals`. The default,
  `CrashSignals.DEFAULT` (128), means every signal and works only on its own, not combined with
  other values. Any other value is used as given, so list every signal you want. A signal you leave
  out keeps its previous handler, so a runtime that turns `SIGSEGV` into a managed exception (Mono,
  for example) is no longer reported as a native crash. `SIGQUIT` and `SIGSYS` are always
  intercepted. The value is read once, when the handler is first armed in the process.
- **New system trace `sound_volume`.** The level of the voice call, system, ring, music, alarm and
  notification streams, from 0.0 to 1.0, recorded when a volume step changes.
- **More display and process data.** The `displays` trace now carries `scale` (device pixels per dp)
  and `max_fps` (the highest supported refresh rate), and the report environment includes
  `app.uptime_s`, the process uptime when the session started. It is left out when the process
  start time is unknown, never written as 0.

**Reliability and privacy**

- **The app token is no longer written into report bundles.** It was stored in clear text as a
  `.apptoken` entry of every bundle. It is now kept in the SDK's private preferences, and crash
  recovery still finds it for bundles written by older SDKs.
- **Missing or unlinked native libraries no longer crash the app.** Without `libbugsee-native`
  (for example after a partial split-APK install), starting capture killed the capture thread and
  the app, and reports went out without their captured data. Video capture is now skipped with a
  warning in that case, reports still carry their captured data, and crashes left on disk are still
  recovered.
- **A crash is no longer followed by AppHang reports.** The main thread sitting in the
  uncaught-exception handler chain (Bugsee's, then the app's or a game engine's) looked like a
  freeze. The hang detector now stays quiet while a crash is being processed.
- **A software signal the app had set to `SIG_IGN` is not reported.** An app that ignores
  `SIGTRAP` and then raises it survives, but the crash handler used to report it as a crash, and a
  later real crash was then not reported.
- **A non-positive `Duration` falls back to 60 s.** A value of 0 or below emptied the retention
  window and started a new recording generation on every return from the background.
- **A background time left by a previous process is not applied to the new one** when deciding
  whether to keep the current recording or start a new generation.

**Reports and attachments**

- **Edits on a restored report are no longer lost.** A report restored after a configuration change
  of a custom report UI, or reloaded from disk, lost the summary, description, severity, email,
  labels, attributes and attachments you had set on it. They now reach the uploaded report.
- **Attachments cannot change after the report is submitted.** An attachment added at that point is
  refused, and a stream still open stops writing: later writes are dropped with one warning per
  stream and `openStream()` returns `null`. Before, a late write could land after the report had
  been read, and a late `addAttachment` returned success for an attachment missing from the
  report, left an orphan file and, with `move = true`, consumed the source file.

  :::note
  The stream returned by `openStream()` is unbuffered. If you wrap it in a `BufferedOutputStream`,
  `GZIPOutputStream` or writer, flush or close the wrapper before the report is submitted.
  :::

**Capture and traces**

- **The report screenshot includes `SurfaceView` content.** Flutter, video, maps and games drew a
  black hole where the surface should be, sometimes an all-black screenshot.
- **No crash in screen capture on API 24** when the capture request was reset mid-frame during
  rapid window changes.
- **OkHttp: a body-less request starts when its headers are sent.** GET, HEAD and DELETE requests
  were timed from the start of the interceptor, while requests with a body were timed after DNS,
  connect and TLS, so their durations were not comparable.
- **Touch capture around a blackout.** A gesture that started during a blackout and continued
  after it is no longer recorded without its start, and a secure gesture whose end was dropped by a
  blackout no longer causes later secure touches to be recorded without a start.
- **Battery and connection values.** An unknown battery level is omitted from the `battery` trace and
  from `hardware.battery` instead of being written as -1, plugging and unplugging the charger no
  longer writes a false charging entry before the real battery state arrives, and the `connection`
  trace writes `not_reachable` while offline instead of `unknown`, matching iOS and JavaScript.

## 7.4.2 (October 19 2026)

A lifecycle and privacy release. `relaunch()` always reports its outcome, and secure fields stay
masked in more situations while they scroll, animate or are removed.

- **`relaunch()` always calls back.** Before, the completion callback was skipped when the SDK was
  not launched, so a caller could not tell a refused relaunch from a slow one. A relaunch that
  cannot run (the SDK is not launched, is launching or is stopping) now calls back with `false`. A
  second `relaunch()` while one is in progress joins it and receives its outcome.
- **`stop()` cancels a pending relaunch.** Calling `stop()` while a relaunch is stopping the SDK,
  or in the gap before it launches again, now leaves the SDK stopped. Before, the relaunch
  launched it again afterwards.
- **Secure fields stay masked while they move.** A password field that scrolls, is flung in a
  list, is removed, or sits in a screen that transitions or pans for the keyboard is masked in the
  recorded video along its whole path, including a short margin around it and a brief trail after
  it moves or disappears. Before, strips of a field could appear next to the mask in those frames.
- **Secure-field rectangles follow what is on screen.** A field that is partly scrolled under a
  bottom bar no longer swallows taps on the bar, so those taps are no longer dropped from the
  report, and a field that was re-attached without a new layout pass (for example in
  `react-native-screens` tabs) is masked again.
- **Lower cost of masking.** Overlapping secure-mask rectangles are merged before they are
  painted, so a list of secure rows no longer makes frame masking several times more expensive
  while it scrolls. The pixels that are masked do not change.

## 7.4.1 (October 13 2026)

A single fix for touch capture.

- **Touches are captured again in apps whose views use small numeric ids.** This affected React
  Native apps in particular, and any native app with a view whose id matched an internal one, since
  7.0.0. Reports from such apps had video but no touch data. No change is needed in your app.

## 7.4.0 (October 13 2026)

A reliability and API-clarity release. Crash reports are registered earlier and carry the crash
time, stopping the SDK always completes, `capture.logs` no longer swallows your own `Bugsee.log()`
lines, and a blackout requested before `launch()` is honored. `deleteCollectedDataOnDevice` can now
also remove finished report bundles.

**New features**

- **`Bugsee.deleteCollectedDataOnDevice` can delete finished report bundles.** The new overload
  `deleteCollectedDataOnDevice(includingIntermediate, includingBundles, callback)` removes unsent
  report bundles too, for example on logout or a privacy request. The existing two-argument method
  behaves as before and keeps the bundles. A bundle that is being uploaded at that moment is kept,
  and the result is `false`.
- **`Bugsee.logException(Throwable, String domain, int skipFrames)`** is the new way to set the
  domain and the number of stack frames to skip.

  :::note[Deprecation]
  `logException(Throwable, Map)` is deprecated. Only its `domain` and `skipFrames` keys ever had an
  effect; `labels` and `includeVideo` were documented but ignored. Add labels with
  `Report.addLabels` in a report handler. Leaving the video out of a single report is not
  supported.
  :::

**Fixes**

- **`capture.logs = false` turns off automatic log capture only.** Lines you send with
  `Bugsee.log()` are always recorded, also when a log filter changes the line's source.
  Previously they were dropped together with logcat.
- **`Bugsee.startBlackout()` before `launch()` is honored.** Capture starts blacked out until
  `endBlackout()`. It was ignored with a warning. A blackout ends when the SDK stops, so call
  `startBlackout()` again before the next `launch()`.

  :::note[Behavior change]
  A launch that starts blacked out reports `BlackoutStarted` right after `Launched`, and a stop of
  a launched SDK reports `BlackoutEnded` before `Stopped` if a blackout was active.
  :::

- **`Bugsee.stop(callback)` during a stop in progress waits for that stop.** The callback used to
  run immediately, before the SDK had stopped; it now runs when the stop completes. A callback that
  throws is logged and no longer affects other callbacks or the stop.
- **Stopping the SDK always completes.** If a part of capture failed while stopping, the SDK could
  stay in the stopping state and refuse every later `launch()`.
- **Crash reports registered earlier.** A crash reported through `Bugsee.logUnhandledException` or
  a wrapper's crash hook could arrive without crash details if the process died while the report
  was being prepared.
- **Uncaught Java crashes carry the crash time.** The crash timestamp was `0`.
- **OkHttp records the body of a POST that failed before it was written** (connection refused, DNS
  failure, timeout) when the body is one OkHttp itself can safely read. Other bodies are reported
  as unreadable and are never read by the SDK. React Native `fetch` requests fall in this group.
- **Reports no longer wait for a crashed system video encoder.** When the device's video codec
  process has died, the SDK stops retrying and the report is sent without video, without the
  5 second delay.
- **A failure while loading the cached chat no longer blocks the feedback greeting.**

**Compatibility**

- New public API: `Bugsee.deleteCollectedDataOnDevice(boolean, boolean, Callback1<Boolean>)` and
  `Bugsee.logException(Throwable, String, int)`. `Bugsee.logException(Throwable, Map)` is
  deprecated.
- No new options.

## 7.3.1 (October 9 2026)

A network-capture and reliability release. Network capture no longer holds large bodies in memory,
requests are reported from the moment they are sent until their transfer really ends, and requests
that fail or are cancelled are no longer left open. Several cases where a crash report was
duplicated, arrived without crash details, or lost its breadcrumbs are fixed.

**Network capture**

- **Large bodies are no longer held in memory, and are never cut off.** Network capture could keep
  a body of any size in memory, and some paths delivered a body truncated at the limit. A body
  within `CaptureNetworkBodySizeLimit` is captured whole; a larger one is skipped whole and the
  event reports `SizeTooLarge`. The request itself is still reported. In detail:
  - **Ktor 2 and 3:** a response was read completely into memory before your code received it, so a
    very large download could run out of memory and an endless stream, such as server-sent events,
    never arrived. Responses now reach your code as it reads them, without being held back.
  - **OkHttp:** request bodies were read once before the call to preview them, so a body that can
    only be sent once could reach the server empty or partial, and a body of unknown length was
    buffered without a limit. Request bodies are now captured while they are sent, and are never
    read ahead. Response bodies no longer hold up your app on a slow or endless stream.
  - **Cronet, HttpEngine and WebSocket text messages:** an oversized body is skipped whole instead
    of truncated.

  :::note[Behavior change]
  With the Ktor plugins, a streamed response (for example `prepareGet().execute { }`) can be read
  once, as in plain Ktor. Bugsee decodes `gzip` and `deflate` bodies itself to capture them; other
  content encodings report `EncodedContent`.
  :::

- **A request is reported from the moment it is sent until its transfer really ends.** This
  applies to OkHttp, Ktor 2 and 3, Cronet and HttpEngine:
  - a request starts when it is on the wire; a request body that only becomes known later follows
    as an additional start event for the same request, with the same id and time;
  - a response or stream too large to capture no longer ends the request early: it completes when
    the transfer ends, with that time;
  - a download that fails partway through is now reported as an error, and keeps the status and
    headers of the response that had arrived;
  - a response your app abandons without finishing is reported as completed, with the outcome that
    was known.

  `HttpURLConnection` also reports the request body as an additional start event, but its error
  reporting is unchanged.

  :::note[Known limit]
  `HttpURLConnection` reports a 4xx or 5xx response as an error, unlike the other clients, which
  report it as completed with its status. It also reports a failure while the body is being read
  as completed, not as an error.
  :::

  :::note[Behavior change]
  A network event filter can now receive more than one event for the same request: the start, then
  an additional start event that carries the request body. The additional event has the new
  `NetworkEvent.isOverride()` set to `true`. Each event reaches the filter on its own, in no
  guaranteed order, so redact each one by what it carries (the body may be on the additional event,
  not on the start) and key any per-request state by event id. A filter that answers with its own
  `NetworkEvent` implementation keeps the flag.
  :::

- **Request bodies sent through Cronet and the framework HttpEngine are captured.** They were never
  included in captured requests before.

- **HttpEngine requests that fail or are cancelled before any response are reported.** A refused
  connection, a failed DNS lookup, a reset, a redirect loop, or a cancel or timeout while waiting
  for the response left the request open: no error or abort event, so performance spans and
  anything waiting for the end of the request never finished. HttpEngine also no longer copies
  response bodies when network capture is turned off.

- **An OkHttp response your app drops without reading or closing is reported as completed** once
  your app lets go of it, with its real status and headers, instead of staying open for the life
  of the app. Always close responses: an unclosed response also holds its connection.

- **`HttpURLConnection` no longer reports a request body twice.**

- **Performance monitoring no longer accumulates spans for network requests that never end.**

- **A device clock change no longer hides or falsely reports a stuck network request.**

**Reports and crashes**

- **An unhandled exception files one crash report, not a crash and an error.** This affected
  exceptions reported through `Bugsee.onUncaughtException`, `Bugsee.logUnhandledException`, and the
  unhandled-error hooks of the Flutter, React Native, Cordova and Capacitor wrappers, throughout 7.x.
  The crash report also names the thread you passed.

  :::note[Behavior change]
  You now get one issue per unhandled error instead of two, and report handlers and lifecycle
  events fire once.
  :::

- **`DetectAndReportCrash` set to `false` now also turns off native crash reporting.** With the
  `bugsee-android-ndk` extension present, native crashes were reported whatever `DetectAndReportCrash`
  said. A native crash that an earlier run with detection on left on the device is still reported
  once.

- **A crash report recovered after a background low-memory kill or a native crash no longer
  arrives without crash details** when the app was killed again at the wrong moment.

- **After repeated crashes shortly after launch, the SDK no longer starts a thread for every
  pending report.** Hundreds of threads could be started within a second, which could crash the app
  again and extend the crash loop.

- **SDK breadcrumbs reach reports again.** The `ui.*` and `app.lifecycle` breadcrumbs the SDK
  records itself were missing.

- **Background report export works in apps shrunk with R8 or ProGuard.** In 7.3.0 the background
  job that exports reports could not be created in such apps.

- **`Bugsee.deleteCollectedDataOnDevice()` removes all captured data.** It reported success while
  leaving capture data on the device.

- **The options listed in a report's environment show their values** (for example `Critical`)
  instead of numbers.

**Video and view hierarchy**

- **A report that ends on a still screen no longer ends in black frames.** The last frame the app
  showed is held until the end of the video. A pause in the middle of the video, or the app going
  to the background, is still shown as black.

- **Fewer reports arrive with a screenshot but no video,** and stopping the SDK no longer waits for
  the video encoder to time out.

- **The view hierarchy reports the same display size as the rest of the report.** On some devices,
  such as virtualized phones, it differed. When the two disagree, the cutout, insets and corner
  radii are left out rather than drawn in the wrong place.

**User interface**

- **`Report::ActionBarColor` is applied** to the report and screenshot-editing screens. It was
  accepted but ignored.

- **`setDefaultFeedbackGreeting` text is shown in an empty chat,** until the first message.

- **The feedback screens honor `Feedback::ActionBarColor`, `Feedback::EmailContinueActiveColor`,
  `Feedback::EmailContinueNotActiveColor` and `Feedback::InputTextHintColor`.** With none of them
  set, the screens look as before.

**Performance monitoring**

- **Performance data in reports now follows the OpenTelemetry trace format.** Transactions are
  recorded as spans, HTTP request spans are named by method instead of by URL, and each span
  carries device, app and network context. Span ids are 16 hexadecimal characters.

**Compatibility**

- New public API: `NetworkEvent.isOverride()` and `NetworkEvent.setOverride(boolean)`. Both have
  default implementations, so your own `NetworkEvent` implementations keep compiling.
- No new options.

## 7.3.0 (September 29 2026)

A security and reliability release. Reports no longer carry your app's request URLs or user values
in the SDK's internal log, and they now say which of their parts is missing and why. Report video
is more reliable, and new options limit how much unsent report data stays on the device.

**Security**

- **The SDK's internal log no longer records your app's URLs or user values.** In 7.0.0-beta1
  through 7.2.0, the "Internal log" attached to every report could include:
  - your app's HTTP request URLs, with any embedded credentials (`user:password@`) and full query
    strings;
  - values passed to `Bugsee.setUserIdentifier()` and `Bugsee.setAttribute()`;
  - URLs in performance transaction names;
  - the text and error messages of filters and listeners your app registers.

  7.3.0 keeps this data out of the internal log, and internal-log data written by an earlier
  version is deleted on the first launch after the upgrade and never attached to a report. The data
  went only to your own Bugsee project; no third party received it. The 6.x SDK is not affected.
  We recommend upgrading any app on 7.0.0-beta1 through 7.2.0.

  :::note[Known limits]
  - If you downgrade after running 7.3.0 and then upgrade again, the internal-log data the older
    version wrote in between is not deleted.
  - Reports already waiting to upload when you upgrade are sent as they are.
  - With the `$$DEBUG` option on, SDK log lines appear in logcat unredacted.
  - Option values the SDK rejects at launch are still logged as given.
  - **React Native:** apps are affected through native code that uses HttpURLConnection and, in
    some cases, through `react-native-webview`. JavaScript `fetch` and `XMLHttpRequest` exposed at
    most a host name, and only when `bugsee-android-okhttp` is in the app.
  :::

**New features**

- **Reports say what is missing, and why.** When a file that belongs to a report goes missing
  before the report is sent, or a crash or error report has no crash details, the report now lists
  that part as missing, with a reason, instead of leaving it out silently. Attachments are never
  listed as missing.

- **Limits on reports waiting to be sent.** Three new options cap how much unsent report data the
  SDK keeps on the device:

  | `Options` constant | Manifest key | Default |
  | --- | --- | --- |
  | `MaxDataSize` | `com.bugsee.option.config.max-data-size` | `150` (MB, minimum `10`) |
  | `MaxPendingReports` | `com.bugsee.option.config.max-pending-reports` | `30` (minimum `1`) |
  | `MaxPendingReportAge` | `com.bugsee.option.config.max-pending-report-age` | `30` (days; `0` or less turns aging off) |

  Past a limit, the oldest reports are deleted, errors before bug reports and bug reports before
  crashes. The newest crash and reports being sent are always kept.

  :::note
  The limits are on by default. A device that stays offline for more than 30 days, or collects
  more than 30 unsent reports, now loses the oldest ones instead of keeping them all.
  :::

- **Report background low-memory kills as errors.** Set
  `DetectAndReportExitLowMemoryBackgroundAsError`
  (`com.bugsee.option.detect.exit.bg_low_memory_as_error`, default `false`) to report a low-memory
  kill of your app while it was not in the foreground as a non-fatal error instead of a crash.
  Foreground kills are still reported as crashes. On devices that don't report low-memory kills,
  background kills are already reported as errors.

- **A public network sanitizer for your network filter.** A network filter replaces the built-in
  redaction; to keep it, call `Bugsee.getDefaultNetworkSanitizer().sanitize(event)` in your
  filter. See
  [Privacy → Network traffic](/sdk/android/privacy/network#a-filter-replaces-the-built-in-redaction).
  The static `com.bugsee.library.shared.security.privacy.NetworkDataSanitizer` is deprecated but
  keeps working.

- **See the options your app passed at launch.** `Bugsee.getHostLaunchOptions()` returns the
  options your app supplied to `Bugsee.launch()` or in the manifest, without the SDK defaults.
  `Bugsee.getLaunchOptions()` still returns the options in effect.

- **Attach large files to a report.** In a report handler, `Report.addAttachment(File file, String
  name, String mimeType, boolean move)` moves or copies a file into the report without loading it
  into memory, and `Report.addAttachment(byte[] data, String name, String mimeType)` adds small
  in-memory content. Both return `null` if the attachment could not be added, including after the
  report has been submitted.

- **Annotated screenshots are marked as such.** Only screenshots the user drew on are now shown as
  annotations on the issue; before, every Android screenshot was. Use
  `Report.setScreenshot(displayId, bitmap, annotated)` and `Report.isScreenshotAnnotated(displayId)`
  to set and read the flag yourself.

- **Fold state on foldable devices.** Reports from foldable devices now include the fold posture
  and hinge angle as system traces.

- **Stylus tilt and direction.** Stylus touches now record the pen's tilt and direction, as on
  iOS.

**Fixes**

- **Report videos no longer show green, stale or blended frames.** This affected some devices,
  and reports sent right after an early crash.

- **Report videos no longer show garbled or frozen frames.**

- **Video right after a rotation is no longer drawn in the old orientation.**

- **Touches line up with the video from the start of the recording.**

- **One report that failed to export no longer stops all other reports from being sent.** A report
  that keeps failing is sent without its video, and eventually deleted.

- **Crash reports always account for their crash details.** When the crash details cannot be
  saved, the report now includes a shorter version of them or lists them as absent, instead of
  arriving without them. `Bugsee.logException()` and `Bugsee.sendBugReport()` no longer do disk
  work on the calling thread.

  :::note[Behavior change]
  `Bugsee.logException(null)` now reports a simulated exception from the calling code. On the
  dashboard these reports now group by call site, instead of all landing in one
  `<missing crash details>` issue.
  :::

- **Report handlers no longer run on the main thread,** so they also run for hang and ANR reports.
  With `ReportHandlerCallbackTimeout` set to `0`, a handler that never completes no longer holds up
  its report indefinitely.

  :::caution[Behavior change]
  If your `ReportHandler` touches views or other UI state, post that work to the main thread
  yourself, for example with `new Handler(Looper.getMainLooper()).post(...)`. While a crash is
  being handled, a handler can still occasionally run on the main thread, so keep it short.
  :::

- **Native crashes and system-reported exits are attributed to the app version that crashed,** not
  to the version installed when they were sent. Some of these reports were previously not
  delivered at all; they now are.

- **A crash on a second thread no longer causes the first crash's report to be lost.**

- **Network events are no longer lost after the device clock changes.** If you create network
  events yourself with `Bugsee.getExchangeFactory()`, stamp them with the new
  `BugseeExchangeFactory.currentTimestamp()`.

- **Breadcrumbs added as your own `Breadcrumb` objects, and breadcrumbs returned late by a
  breadcrumb filter, are no longer lost.** Long performance transactions are no longer missing
  from reports.

- **Report delivery is more reliable.** Fixed:
  - on a full disk, a report was deleted along with its crash details, screenshot and attachments;
    it is now sent with what it has;
  - in apps with several processes, a report could arrive with all of its capture data missing;
  - a retried report could upload extra data;
  - reports could be missing video frames or performance data;
  - with many unsent reports, apps on low-memory devices could run out of memory at launch;
  - a whole log or event stream could be missing from a report.

- **Rare crashes and hangs caused by the SDK are fixed.** Fixed:
  - crashes when stopping or relaunching the SDK;
  - a crash when two reports were exported at the same time;
  - a crash at launch on some Android 16 devices;
  - crashes from SDK background work, and background work that stopped for the rest of the
    session;
  - a crash or ANR when the SDK's saved settings could not be read;
  - black video after the SDK was stopped and started again in quick succession.

- **The Ktor extensions compile again.** With the 7.2.0 `bugsee-android-ktor-2` and
  `bugsee-android-ktor-3` artifacts, `install(BugseeKtor2Plugin)`, `install(BugseeKtor3Plugin.Plugin)`
  and the `bugseeWebSocket` helpers did not compile in Kotlin apps.

- **Enum options can be passed by name in the launch map,** for example `"High"` for
  `VideoQuality`, matched case-insensitively as in the manifest. Before, such a value was accepted
  but did not work.

- **The leak detection extension no longer keeps destroyed fragments' views in memory,** and now
  also watches fragments that are destroyed together with their activity.

- **Anomaly issues no longer split by URL port,** and new endpoints are no longer ignored after
  many others have been seen.

  :::note
  Existing anomaly issues whose URL had an explicit port regroup once.
  :::

- **HTTP-error reports for one endpoint no longer suppress reports for another.**

- **A log or network filter that never calls its callback now logs a warning.** A filter that
  throws after calling its callback no longer corrupts the event.

**Privacy**

- **Filters set before `Bugsee.launch()`, or declared in the manifest, now also apply to data
  captured during launch.**

- **Removing the only screenshot in the bug-report dialog now removes it from the report.**

- **Secure fields are no longer identified by their id or tag** in breadcrumbs, rage-tap reports
  or the view hierarchy. Breadcrumbs for them carry `view.secure: true`.

- **Credentials in URLs (`user:password@`) are now removed.** The built-in redaction removes them
  from captured network URLs and error messages, and performance transactions and HTTP-error
  reports always drop them.

- **Network bodies too large to capture are no longer recorded partially and unredacted,** and
  network error messages are now redacted too.

- **More fields are treated as secure:** input fields in Stripe, Braintree and card.io payment
  views, views with the `creditCardExpirationDay` or `newPassword` autofill hint, and character
  keys specific to Brazilian and Japanese keyboards.

- **A warning when Compose masking is missing.** The SDK logs a warning if your app shows Compose
  UI without the `bugsee-android-compose` extension, which is what masks Compose password fields.

**Compatibility**

- New public API: `Bugsee.getDefaultNetworkSanitizer()` and the `NetworkDataSanitizer` interface,
  `Bugsee.getHostLaunchOptions()`, `Report.addAttachment(...)` (two overloads),
  `Report.setScreenshot(displayId, bitmap, annotated)` and its async variant,
  `Report.isScreenshotAnnotated()`, `BugseeExchangeFactory.currentTimestamp()`, and the
  `MaxDataSize`, `MaxPendingReports`, `MaxPendingReportAge` and
  `DetectAndReportExitLowMemoryBackgroundAsError` options. The new `Report` methods have default
  implementations, so your own `Report` implementations keep compiling.

- `com.bugsee.library.shared.security.privacy.NetworkDataSanitizer` is deprecated. If your code
  wildcard-imports both `com.bugsee.library.contracts.exchange.*` and
  `com.bugsee.library.shared.security.privacy.*`, the compiler reports `NetworkDataSanitizer` as
  ambiguous after the upgrade. Import the one you mean by name, or use
  `Bugsee.getDefaultNetworkSanitizer()`, which needs no import.

- A few members of internal SDK packages that apps are not meant to call were removed from the
  published API listing. The `FeedbackActivity.showActivity()` and `isShown()` companion methods
  were listed as public but were never present in the published artifact; use
  `Feedback.showFeedbackActivity()`.

## 7.2.0 (September 8 2026)

A feature release. Your app can now send a message straight to your Slack or Teams integration
without filing an issue, hang and ANR reports are attributed to the code that actually caused the
freeze rather than wherever the main thread ended up, and the captured view hierarchy now describes
the whole screen — every window on it, and the shape of the display underneath.

**New features**

- **`Bugsee.notify()` sends a message to your messaging integrations without creating an issue.**
  Pass a title, and optionally a body, a severity and extra key/value rows that are rendered
  alongside it. Nothing is uploaded through the report pipeline and no issue is created. The
  notification is written to disk first and delivered in batches, so an offline device queues it and
  sends it once connectivity returns rather than losing it. An urgent variant is posted immediately
  without waiting for older queued items, and the new `NotifyFlushDelay` option (default `0`)
  coalesces nearby calls into one batch. Payloads larger than 256 KiB are rejected rather than sent.

- **Hangs and ANRs are attributed to the culprit code, not to where the main thread was parked.**
  Previously every hang and ANR carried a single main-thread stack captured late — at the level
  crossing, or after the system confirmed the ANR — which shows where the thread ended up rather
  than what put it there, so unrelated root causes collapsed into one bucket. The SDK now samples
  the main thread for the duration of the freeze and derives the culprit stack from that series,
  which becomes the report's signature. The original stack still travels in the report's thread
  list, so nothing is lost. This works on API 30+ as well, where the samples are kept on disk and
  attached to the ANR on the next launch. Controlled by the new `DetectAndReportHangSampling` and
  `DetectAndReportAnrSampling` options — both on by default, and each takes effect only when its
  parent detection option (`DetectAndReportHang`, `DetectAndReportExitNotResponding`) is enabled.
  The sampler exists only while a freeze is in progress, so there is no steady-state cost.

  :::note
  Because the signature moves to the culprit stack, existing hang and ANR issues regroup once after
  you upgrade. Background ANRs on API 30+ keep the old single-snapshot stack for now.
  :::

- **The view hierarchy covers every window on the screen.** The walk used to start and stop at the
  activity's own window, so dialogs, popups, spinner and autocomplete dropdowns, and toasts never
  appeared in a report at all. Every window on the display is now captured, each as its own entry.

- **The view hierarchy describes the display.** The document's root now carries a `display` object
  with the display's size, rotation, absolute orientation, safe-area and waterfall insets, cutout
  rectangles and rounded-corner radii — so a report can be drawn knowing that the top of the screen
  is behind a notch and the corners are rounded. On API 31 and newer the cutout is additionally
  described by its real outline (`display.cutout_outlines`), a closed polygon per contour, so a
  round hole-punch camera is no longer drawn as the rectangle that bounds it.

- **Windows are named and ordered.** Each window node carries a `window_kind` — one of
  `application`, `dialog`, `popup`, `toast`, `input_method`, `system`, `overlay` — instead of
  leaving consumers to recognize Android's internal window classes, and the vocabulary matches what
  the iOS SDK emits. Each view also carries its `Z`, so overlapping siblings can be drawn in paint
  order.

- **More detail on every node.** Views now report the id you gave them in your layout rather than
  the compiled integer, their own clipping behavior (`clip_children`), their resolved background
  color, and whether their pixels come from content or from a background.

- **The view-hierarchy document is now version 3.** Its root is a synthetic node whose children are
  the windows of one capture pass, each with a dense window index. Other exported streams — logs,
  traces, events, network, input — are unchanged and stay at version 2.

**Fixes**

- **Session video lines up with the rest of the timeline again.** The encoder takes its time origin
  from the first frame it is given, and a capture that opened before the first activity had resumed
  handed it a frame from part-way into the window. The video was then shorter than the report — the
  viewer padding the tail with "Sorry, video is not available" — and, less visibly, every frame in
  it was presented earlier than it happened, so the recording ran out of step with the log, network
  and touch timelines. The exported video is now anchored on the start of the snapshot window.
  Fixed alongside it: a tail that could be skipped entirely, leaving the video's length an artifact
  of the capture cadence, and several cases where the timeline could jump backwards and cost you
  the video altogether.

- **Gesture breadcrumbs are stamped when the gesture started.** A gesture was recorded at the moment
  it was recognized — finger-up — so anything with a duration was filed after the video frames that
  show it happening; an 800 ms swipe landed in the timeline once the movement was already over.

- **Compose nodes sit where they actually are.** Compose bounds were reported in window coordinates
  inside a tree whose other coordinates are screen-relative, and the root's bounds hard-coded the
  origin. Both are corrected.

- **`hidden` and `secure` describe the view, not the walk.** Compose nodes no longer claim to be
  visible when they are not, an accessibility flag no longer leaks into `hidden`, and a view's
  background color is now read from the drawable it comes from instead of defaulting to white.
  Where the hierarchy walk had to stop, the document now says so instead of looking complete.

- **Low disk space is detected accurately.** The free-space reading could be up to ~100 seconds
  stale, was taken against a directory the SDK does not necessarily write to, and flapped every poll
  on a device sitting near a threshold — each downward edge marking the current capture part
  truncated. It is now re-read on every poll against the real capture directory, with headroom
  required before recovering, and a write that genuinely fails is treated as authoritative — which
  is the only signal there is where a storage quota, rather than a full volume, rejected the write.

- **Queued notifications drain reliably.** A server error on the oldest batch used to sit at the
  head of the queue and block everything behind it; batches are now reordered so later items still
  send, per-item results are honored so accepted items leave the queue while only failed ones stay,
  and notifications are held in memory rather than dropped when the disk write fails.

- **32-bit ARM native crashes no longer claim the wrong instruction set.** A tombstone does not
  carry the register the ARM-versus-Thumb question is answered from, and the code was falling back
  to "ARM" for every crash. It is now left unset unless it is actually known.

**Privacy**

- **Secure content in dialogs, popups and dropdowns stays out of the hierarchy.** Reaching windows
  the walk never used to visit meant they had to be gated in their own right: a window whose
  contents are covered by `addSecureView()` cannot be recognized by walking parents across a window
  boundary — an autocomplete or spinner dropdown opens as a separate window, and its rows are
  ordinary text views whose tags can carry the secured value — so such a window is excluded
  outright, extra windows are walked for structure only, and app-authored window titles are
  withheld. Compose labels in those windows are withheld too, without the node being marked as
  though your app had declared it secure.

- **A sensitive field is recognized as soon as it appears.** Whether a node's text may be included
  was decided from a set the SDK refreshes on lifecycle and view-tree changes, so a field that
  appeared between two refreshes was treated as ordinary — a recycled list row binding into a
  password field being the common case. The check is now made per node, against the field itself.

**Performance**

- **The view-hierarchy pass and window tracking cost less.** Fetching the window list no longer
  allocates on the two hottest paths, the background-color probe's budget is spent on the views it
  exists to fix, and the theme is consulted only where it can change the answer.

- **Storage polling stops when nothing needs it,** instead of running for the life of the process
  after `Bugsee.stop()`.

**Compatibility**

- The public API is additive in this release — nothing was removed or changed. New surface: the
  `Bugsee.notify()` overloads, the `NotifyFlushDelay`, `DetectAndReportHangSampling` and
  `DetectAndReportAnrSampling` options, and `TimeUtils.uptimeToWallTimeMillis()`. No source changes
  are required to upgrade.

## 7.1.4 (August 26 2026)

A patch release that keeps Bugsee out of your test runs and fixes three crashes that could reach
your users.

- **Your local unit tests pass again.** Bugsee could cause failures in ordinary JVM unit tests — in
  your own code, on lines that had nothing to do with Bugsee. Tests now run unaffected. If you
  turned off `mainThreadMisuse`, `log`, `thread` or `operationDispatch` instrumentation to get a
  green test run, you can turn them back on.

- **Trouble inside Bugsee can no longer surface from your logging calls.** Logging statements in
  your app are now unaffected by anything that happens while Bugsee is capturing.

- **Fixes a crash when the report screen is reopened.** Reporting an issue could crash if Android
  restored the screen after your app had been dropped from memory in the background.

- **Fixes a crash when the theme changes while a report is open.** Switching the device between
  light and dark mode with a notification-opened report on screen crashed the app.

- **The notification icon appears again on devices that need the fallback.** On Huawei devices
  running Android 6.0 and older, Bugsee's notification showed no small icon.

- **Screenshots are no longer lost on some storage configurations.** Where the device restricted how
  Bugsee stores identical screenshots, the screenshot was dropped from the report instead of being
  saved another way.

## 7.1.3 (August 21 2026)

A single fix for how notification-initiated reports are labelled.

- **Reports opened from the Bugsee notification are attributed correctly.** They were recorded as if
  they had been started from code, so they could not be told apart from reports opened with
  `Bugsee.showReportDialog()`.

## 7.1.2 (August 20 2026)

A patch release for native crash reporting. Crashes in the first moments of a launch — a window that
was previously uncovered — are now captured, and crashes that kill the app before it can report are
delivered on the next start.

- **Native crashes are captured from the very start of the first launch.** After an install or an
  update, the SDK needs a moment to prepare its out-of-process native crash handler, and a crash
  during that window went unreported. Bugsee now arms an in-process handler immediately at startup,
  so those crashes arrive with the faulting library, its build ID and a stack, and upgrades to the
  full handler as soon as it is ready. This is the window that used to hide crashes in native
  libraries an app loads early.

- **Crashes during startup, and crash loops, are now reported.** If your app crashes before capture
  is fully running — including a loop where it never stays alive long enough to send anything — the
  report is exported and uploaded during the next launch, instead of being handed to background work
  the app never survives to run. If the device is offline the report is kept and retried.

- **Reports created before capture starts are no longer discarded.** A report produced in that early
  window was assembled without the list of capture providers and then dropped as unprocessable, so
  the crash never arrived at all.

- **A damaged crash handler no longer disables native reporting.** If the helper Bugsee extracts is
  incomplete, or cannot be executed on a particular device, that is now detected during startup and
  the in-process handler is kept instead of arming one that cannot run. Previously the combination
  looked healthy and produced an empty report.

- **Steadier crash handling.** The code that runs inside a crash no longer depends on library
  functions that carry no guarantee of being safe there, and a race between arming the handler and a
  crash arriving on another thread has been closed. Either could previously cost you the report.

- **Optional libraries are no longer loaded merely to detect them.** Bugsee now checks whether
  Material Components, AndroidX or `androidx.fragment` are present without initializing their
  classes, so an app that never uses fragments never loads one on Bugsee's behalf.

- **`addSecureView()` and `removeSecureView()` now take `Object`.** One overload previously took
  `androidx.fragment.app.Fragment`. Passing a fragment still works exactly as before, and behavior is
  unchanged when `androidx.fragment` is on the classpath. This removes the last non-platform type
  from Bugsee's public API, which matters for hosts that inspect its methods reflectively — Unity
  bindings in particular.

  :::note
  Because the method signature changed, rebuild your app against 7.1.2 rather than dropping the new
  AAR onto an existing build. No source changes are required.
  :::

## 7.1.1 (August 12 2026)

A patch release covering dependencies.

- **Bugsee no longer adds the Kotlin standard library to your app.** Previously every project that
  included Bugsee picked it up, even apps written entirely in Java. It is now gone from the core SDK
  and from every extension that does not genuinely need it, so your dependency graph stays smaller
  and Bugsee no longer influences which Kotlin version your build resolves.

  :::note
  If your build was relying on Bugsee to supply the Kotlin standard library or
  `org.jetbrains:annotations` indirectly, declare them yourself. Projects that already use Kotlin are unaffected.
  :::

## 7.1.0 (August 10 2026)

A feature and hardening release. WebSocket traffic is now captured, crash / ANR / exit reports carry
substantially more diagnostic detail, and screens marked as secure by the Android platform are
excluded from capture by default. It also lands a large privacy and performance pass across screen
capture, and restores native crash reporting on older Android versions.

**New features**

- **WebSocket traffic is captured.** WebSocket connections opened through OkHttp are recorded
  alongside your other network activity — connection lifecycle, sent and received frames, close and
  error events — so a realtime feature is no longer a blank space in the timeline. Ktor is covered
  too: on the OkHttp engine it works automatically, and on the CIO engine you can route calls
  through the `bugseeWebSocket` helper to capture them. Automatic instrumentation requires Gradle
  plugin **4.0.3** or newer.
- **Richer ANR and app-exit reports.** ANR reports now understand the native-format traces Android
  produces on some devices, instead of degrading to a single synthetic frame — so you get the real
  stack. App-exit reports carry the full `ApplicationExitInfo` detail, including the sub-reason the
  system recorded. You can optionally have "application not responding" exits reported as crashes
  with the new `DetectAndReportExitNotRespondingAsCrash` option (off by default).
- **Adaptive video capture.** With the new `CaptureVideoAdaptive` option (off by default), the SDK
  skips redundant capture work while the screen is not changing, lowering CPU and battery cost
  during idle periods without losing meaningful frames.
- **Network capture from launch.** The new `CaptureNetworkOnLaunch` option (off by default) starts
  network capture as early as possible, so requests issued during startup are not missed.
- **Nothing is lost between `launch()` and capture starting.** Logs, events, traces, and breadcrumbs
  produced in the short window before capture is fully running are now buffered and folded into the
  session instead of being dropped.
- **Query the SDK state.** `Bugsee.getStatus()` reports whether the SDK is launched, running, or
  stopped, which makes conditional logic in host apps straightforward.
- **More device context.** Reports now include satellite-services state, and window tracking follows
  activity on secondary displays and while the app is in the background.

**Privacy**

- **Screens the platform marks as secure are excluded by default.** Windows with `FLAG_SECURE` — the
  flag apps set on sensitive screens, and the one payment and DRM surfaces set for you — are now
  blanked in video and screenshots, and taps and typed keys on them are not recorded. This is on by
  default; set `CaptureRespectFlagSecure` to `false` to restore the previous behavior.
- **Secure `SurfaceView` content is blanked.** A `SurfaceView` with `setSecure(true)` is now treated
  the same way, so protected media and camera surfaces do not appear in recordings.
- **Secure views are masked where they actually appear.** Views that are scaled, translated, or
  animated are now masked against their on-screen position rather than their layout position, so the
  mask no longer drifts away from the content it is protecting during transitions or while the
  keyboard pans the window.
- **Secure regions registered before the first screen are honored.** Marking views, fragments, or
  rectangles as secure during application startup now takes effect immediately, instead of being
  ignored until the first Activity appeared.
- **Secure content is kept out of the view hierarchy.** Labels and text of secure views are no longer
  included in the captured hierarchy, and everything inside a secure window is treated as secure.
- **Secure regions declared from cross-platform wrappers now filter interaction** as well as pixels.
- **Stronger network scrubbing.** Form-encoded request bodies are now scrubbed, and the list of sensitive
  field names now matches any key containing a sensitive term, not only exact matches.
- **Blackout mode applies everywhere,** including the screenshot attached to a report.

**Fixes**

- **Native crash reporting restored on Android 5.0–9 (API 21–28).** Native (NDK) crashes were not
  being reported on these versions; they are captured again, and the native handler has been
  hardened for signal-safety and multi-process apps.
- **No more duplicate or missing issues.** Report bundles are now named deterministically and
  published atomically, closing a window where a single incident could surface as two issues or be
  lost entirely. Report lifecycle callbacks now fire consistently for crashes and silent uploads.
- **More accurate problem detection.** Hang and ANR watchdogs are immune to device sleep and clock
  jumps, so a phone waking from a long sleep no longer produces a false report. App-exit
  classification now matches what Play Console shows, and long-lived streaming requests are no longer
  flagged as stuck.
- **Reports are no longer dropped on a slow network.** Request timeouts are treated as temporary and
  retried, expired sessions are refreshed automatically, and several upload paths were hardened.
- **Steadier screen and input capture.** Fixed leaks, stalls, and rare crashes in the capture
  pipeline; touch capture now recovers if the SDK is stopped and started again, and gesture tracking
  survives dialogs being dismissed and reopened.
- **Correct network event data.** Removed duplicate request events and fixed cases where a request
  could be recorded without its completion.

**Performance**

- **Screen capture costs substantially less CPU.** Unchanged frames are detected and skipped before
  any expensive work, color conversion is fused into a single pass, and redundant per-frame
  clearing and compositing was removed.
- **Secure-view tracking is roughly twice as cheap per frame,** and interaction hit-testing against
  secure regions is now allocation-free.
- **Compose screens no longer stall capture.** Scanning a Compose hierarchy for secure areas runs off
  the capture thread, removing a pause that was visible on busy screens.
- **Faster startup.** Reduced the SDK's cold-start cost through lazier initialization and a bundled
  baseline profile.

**Compatibility**

- Pairs with **Bugsee Android Gradle plugin 4.0.3**. WebSocket capture requires it; everything else
  works with 4.0.0 or newer.
- **Leaner dependencies.** The OkHttp and Cronet extensions no longer pull the Kotlin standard
  library or `androidx.annotation` into your dependency graph.

## 7.0.4 (July 10 2026)

A follow-up privacy release that keeps WebView redaction reliable on the latest devices and extends it to more kinds of web content.

**Fixes**

- **WebView redaction restored on newer devices.** On devices whose system WebView had updated to a more recent build, redaction could stop reaching content inside iframes and certain embedded components — leaving password and hidden fields visible in the recording. The SDK now applies its protection to every frame in a more resilient way, so those fields stay blacked out regardless of the installed WebView version. No app changes required.
- **Secure fields inside web components are now redacted.** Password and hidden fields rendered inside Shadow DOM — used by many modern web components, in both open and closed modes — are now detected and blacked out like any other secure field.
- **Redaction keeps up as the page changes.** Masks now track more kinds of page updates — layout reflow, images and fonts finishing loading, scrolling inside a nested scroll area, and fields that appear or disappear dynamically — so secure content stays covered instead of briefly drifting out of place.

## 7.0.3 (July 9 2026)

A broad privacy, reliability, and compatibility release.

**New features**

- **More context in every report.** Reports now capture additional device and app signals — a per-app language override, floating-window ("bubble") state, Game Mode, thermal headroom, key accessibility settings, and Doze / app-standby power status — giving you more to correlate against when reproducing an issue.

**Fixes**

- **Interaction on secure fields is no longer recorded.** Taps, gestures, and focus on password fields and other views you mark as secure are now excluded from capture. Previously the on-screen pixels were masked but the surrounding interaction data could still be collected. (Typed text was already protected.)
- **Stronger WebView redaction.** Password and hidden fields inside WebViews are now reliably blacked out across every frame and domain, including cross-origin iframes, and stay correctly positioned after the page is scrolled. If the first redaction attempt on a device doesn't take, the SDK now retries automatically instead of leaving those fields exposed.
- **Consistent network scrubbing.** Closed a path where some captured network events could bypass your data-scrubbing filters.
- **The SDK is guarded against crashing your app at startup.** Automatic initialization is now fully wrapped, so an unexpected failure on an unusual device or OS build makes Bugsee quietly disable itself rather than affecting your app.
- **Compatibility with older Android versions.** Fixed crashes that could occur on Android 5.0–6.0 (API 21–23) when newer platform APIs were used without a fallback.
- **More resilient handling of unexpected data.** Malformed, truncated, or unusually large inputs — crash markers, saved options, encrypted payloads, and server or WebView responses — are now handled gracefully instead of risking a crash or excessive memory use.
- **Thread-safety and resource-leak fixes.** Resolved several rare race conditions and small leaks across the capture, performance-monitoring, and reporting paths for steadier long-running sessions.
- **Cleaner video capture.** Empty or unreadable recordings are now detected and handled gracefully instead of producing a broken video.

**Compatibility**

- Now built against the stable **Bugsee Android Gradle plugin 4.0.0** (previously a 4.0.0 beta). Works with **4.0.0** or newer.


## 7.0.2 (June 25 2026)

**Fixes**

- **Screen-capture crash.** Fixed a rare `NullPointerException` during video capture caused by a thread-safety issue in the internal video frame pipeline — the frame buffer could be recycled on another thread between being written and read. The capture pipeline now reads it through a single safe snapshot and skips the affected frame instead of crashing.
- **More resilient SurfaceView capture.** The `SurfaceView` / `PixelCopy` capture path now recovers if a copy-result callback is never delivered — a watchdog reschedules capture instead of stalling the recording — and additional capture callbacks and bitmap handling are guarded against null and concurrent recycling.


## 7.0.1 (June 24 2026)

- **SurfaceView composition.** Captured SurfaceView may be incorrectly composited (in captured video) outside the app window after scrolling when activity is shown in a bubble (Android 17).


## 7.0.0 (June 23 2026)

The first stable release of the 7.x line. It is the same modular, instrumented SDK as the late betas, with two reliability fixes on top of `7.0.0-beta15`. The full rewrite is summarized in the [migration guide](/sdk/android/migration); the per-beta history below documents how the line evolved.

**Fixes**

- **More resilient report uploads.** Creating an issue is now retried when the initial attempt fails with a transient network or TLS error, instead of dropping the report. Previously a single cold-connection blip at the moment the report was created could lose that report entirely — most visible on slow or flaky links and on older OS versions where the first TLS handshake is more likely to stall.
- **Screenshot-to-report triggering now works across device makers.** Triggering a report by taking a screenshot previously missed some OEMs (notably Samsung and other devices that save screenshots to `DCIM/Screenshots`). The SDK now runs an always-on MediaStore observer as a fallback alongside the Android 14 `ScreenCaptureCallback`, so screenshot detection is consistent regardless of where the device stores the image.

## 7.0.0-beta15 (June 21 2026)

GLSurfaceView capture and the wrapper secure-rectangle API.

**New features**

- **GLSurfaceView / OpenGL content capture.** Surfaces driven by OpenGL are now captured with the same asynchronous `PixelCopy` path used for ordinary `SurfaceView`s, and each surface is composited into the session video according to its z-order (`SurfaceView.mSubLayer`) rather than being assumed to sit on top. OpenGL content — and any controls layered over or under it — now render in the correct order in the recording.
- **`BugseeWrapper.getSecureRects(int display)`.** Cross-platform wrappers can supply per-display secure rectangles, which the SDK redacts from the captured video (see beta14 for the redaction itself).

**Compatibility**

- No plugin upgrade required — continues to work with the Bugsee Android Gradle plugin **4.0.0-beta10** or newer.

## 7.0.0-beta14 (June 18 2026)

A privacy refinement for wrapper-driven redaction, plus packaging fixes.

**New features**

- **Redaction of wrapper-supplied secure rectangles.** Secure rectangles contributed by a cross-platform wrapper (via the wrapper hook) are now blacked out in the captured video, giving wrapper SDKs the same view-level privacy controls available natively.

**Fixes**

- Restored a few public API declarations that were inadvertently missing from the published surface.
- Tightened the bundled R8 / ProGuard keep rules.

**Compatibility**

- No plugin upgrade required — continues to work with the Bugsee Android Gradle plugin **4.0.0-beta10** or newer.

## 7.0.0-beta13 (June 18 2026)

A large release: a new memory & thread leak-detection module, hardened multi-process support, cross-platform wrapper integration, broader input capture, and the groundwork that makes the SDK run cleanly on every Android device type.

**New features**

- **Memory & thread leak detection** (new `bugsee-android-leak` extension module — Phase 1). Detects leaked objects (via a vendored Shark-based analysis) and leaked threads, surfaced as issues in the dashboard. Detection modes are configurable; on debuggable builds a confirmed leak can additionally trigger an in-process heap dump with reference-chain analysis. Deep-dump sampling is configurable through a launch option, frequency caps can be bypassed on debug builds, and a "deep everywhere" mode is available for aggressive local diagnosis. Raw heap dumps are never uploaded.
- **Multi-process support.** Native (NDK) crash handling is now isolated per process, and the feedback database is multi-process-safe (WAL + a cross-process construction lock); the leak module's heap-dump storage is likewise multi-process-safe. The SDK behaves correctly when initialized in more than one process.
- **Cross-platform wrapper integration (`BugseeWrapper`).** A registered wrapper can forward lifecycle events, act as a `ReportHandler`, and contribute metadata to reports — the foundation the cross-platform (React Native / Flutter / etc.) SDKs build on. The early-crash window and activity event names are exposed for wrapper use.
- **Broader input capture.** Input interception now extends beyond touch to hardware keys, gamepad, rotary (Wear OS crown), and trackball, and also covers dialogs and popups — so non-touch interactions are reflected in the session timeline.
- **All Android device types.** Added platform/device-type detection and the changes needed for the SDK to initialize and capture correctly across phones, tablets, Android TV, Wear OS, and Android Automotive (see [Device types & form factors](/sdk/android/overview#device-types--form-factors)).
- **Synthesized `BUILD_UUID` fallback.** Apps that don't use the Bugsee Gradle plugin (for example, fastlane-only mapping uploads) now get a deterministic build identifier derived from the app token and version, so uploaded mapping/symbol files still match the build at symbolication time.
- **Manifest-driven component loading.** Capture components and custom detection providers can be registered from per-key `<meta-data>` entries in the manifest, and event/log/network filters can be initialized early from the manifest — enabling configuration before the first `Bugsee.launch(...)`.
- **HTTP 5xx error detection.** Server-error responses are flagged as issues via subscription-driven network interception.
- **DirectBuffers video pipeline and `FrameRate.Raw`**, plus an `enforceFiltering` option on `Bugsee.log`.

**Improvements & fixes**

- **NDK hardening.** A minidump privacy gate, native crash-report retry, recovery from a previously disabled run, and synchronous recovery for crashes that occur very early in startup.
- **Fixed a `SurfaceView` `PixelCopy` native crash** (uncatchable `SIGSEGV` when a surface died between liveness check and native acquire — ANDROID-11099).
- **Native (JNI) hardening** — capacity guards across the native buffers, plus corrected rotate / I420 frame geometry and a clamp on the empty-frame chroma fill.
- **Cold-start work moved off the critical path** — asynchronous server-session warm-up on launch, and leak setup deferred off the cold-start main thread.
- WebView interception is gated on `FEATURE_WEBVIEW` availability; the feedback database is opened off the main thread; late-registered capture providers are auto-started.

**Compatibility**

- Requires the Bugsee Android Gradle plugin **4.0.0-beta10** or newer.

## 7.0.0-beta12 (May 27 2026)

This release completes the cold-start tracing rollout: per-method spans now correctly bracket the user-method body for Activity lifecycle callbacks on API 29+, the cold-start waterfall uses distinct operation names per source kind, and the underlying event pipeline is driven by an event-folder rather than SDK-centric phase spans.

**New features**

- **Cold-start waterfall — per-kind operation names.** Wrapped methods produce child spans under the cold-start transaction with operation names that reflect the source kind: `app.startup.application`, `app.startup.provider` (now including `androidx.startup.InitializationProvider.onCreate` — see the matching plugin release note), `app.startup.activity` (first Activity `onCreate` / `onStart` / `onResume`), `app.startup.annotated` (`@BugseeTrace`-tagged methods at FULL tier), `app.startup.method` (fallback), `app.startup.call` (per-call wraps at STANDARD+), and `app.startup.loop` (per-loop wraps at DETAILED+). System-phase boundary spans (`app.start.process_init`, `app.start.first_paint`) anchor the timeline.
- **Accurate Activity-body bracketing on API 29+.** The first Activity's `onStart` / `onResume` spans now use the OS `onActivityPreXxx` / `onActivityPostXxx` callbacks to bracket the full user-method body. Previously the legacy `onActivityStarted` callback fired from inside `super.onStart()` (AOSP `Activity.onStart()` calls `dispatchActivityStarted()` mid-body), clipping every line after `super.*`. The fix shows up as user code that previously appeared in the gap before/after the lifecycle span now landing inside it. On API 21-28 no per-method Activity spans are emitted (the legacy callbacks fire mid-body on those APIs too — the same blind spot Sentry has).
- **WebView WebSocket / SSE support.** `WebViewClientWrapper` now captures WebSocket and Server-Sent-Events traffic alongside conventional requests, and orphan sub-resource spans are paired with their completion or error callback rather than left hanging.
- **`BugseeCompose` extension facade.** Consolidates extension-loading wiring so Compose-aware initialization happens through a single named entry point.

**Improvements**

- **`BUILD_UUID` read from asset file (post-R8 channel).** The per-build UUID injected by the Gradle plugin is now also accessible via a packaged asset, surviving R8 string-pool repacking that would otherwise corrupt the manifest-meta-data channel on some R8 configurations.
- **OkHttp interceptor injection is idempotent.** `BugseeOkHttpInterceptor.addIfAbsent` prevents duplicate interceptor registration when the host app re-creates its `OkHttpClient` or the SDK is launched more than once.
- **APM span/transaction stores.** Replaced the per-store `CopyOnWriteArrayList` with a `synchronized ArrayList` to remove churn on high-frequency span finalization paths.
- **Retroactive span insertion in cold-start waterfall.** Spans backdated to their real emit time are inserted at their chronological position rather than appended, keeping the waterfall ordered.
- **MediaCodec pre-M compatibility.** Video capture handles the absence of the `Handler`-taking callback API on pre-M devices.
- **Deferred extension launch.** `BugseeFeedback.launch` is deferred until the first API call so the extension contributes no work to cold-start when unused.
- **Pre-launch extension installer deferred on Compose.** The Compose installer no longer fires before SDK launch, removing a known cold-start regression.

**Fixes**

- **Outdated public API declaration file regenerated** so the Kotlin Binary Compatibility Validator no longer flags the bytecode-emitted extension entry points.
- **Internal init providers self-instrument** so every Bugsee init provider's `onCreate` shows up in the waterfall under the same `app.startup.provider` row as user-defined providers.
- **`IOUtils.writeBitmapToStream`** properly guards null inputs (logged + swallowed; previously could throw mid-write in the catch-any boundary).

**Build**

- Requires Bugsee Android Gradle plugin **4.0.0-beta10** or newer. The plugin gates instrumentation against `MIN_SDK_VERSION_WITH_DISPATCHER = 7.0.0-beta11` at configuration time; pairing an older plugin with this SDK won't crash, but pairing this plugin with an older SDK (`< 7.0.0-beta11`) is refused with a Gradle warning rather than a runtime `NoClassDefFoundError`.

## 7.0.0-beta11 (May 20 2026)

This release rewrites the UI performance provider for accurate TTID/TTI metrics, ships privacy scaling for screen capture, closes a year-long screen-capture memory + concurrency audit, and adds frustration detection.

**New features**

- **TTID / TTI bring-up metrics.** `UIPerformanceProvider` is rewritten end-to-end. For each Activity bring-up it emits a detached `ui.activity` transaction whose child spans `ui.load` (cold) and `ui.display` (warm) measure the time-to-initial-display and time-to-interactive intervals through the pre-draw and first-idle signals, surviving transparent overlays and `onPause`/`onResume` flips. Multiple activities in the back stack are tracked independently via an `IdentityHashMap`.
- **Privacy scaling for screen capture.** A new option scales redaction overlays (secure views, password fields, custom regions) consistently with the captured frame's resolution, so blackout rectangles stay aligned through quality-scaling changes. Applies to both video and screenshot paths.
- **Frustration-detection provider.** A new detection provider watches APM transactions for four parity signals — rage taps, dead clicks, slow renders, and excessive scroll — and reports the matching pattern as a frustration event. Off by default; enable with the new option in the detection group.

**Improvements**

- **View-hierarchy off-main best-effort fallback.** When the main thread is hung, view-hierarchy capture now falls back to an off-main best-effort pass rather than producing an empty hierarchy.
- **Endpoint resolution.** Deduplicated across reporting paths so a single source of truth handles `Bugsee.endpoint` / `Options.Endpoint` / manifest meta-data.
- **APM "finished" property always emitted.** The piped binary→JSON output now always emits the `finished` flag on spans/transactions.
- **Threading: postAndAwait timeouts cancel late wrappers** so a slow handler can't leak its delayed body once the awaiter has timed out.

**Fixes**

- **Screen-capture memory + concurrency leaks (audit cycles A–J).** Closes a 10-cycle audit pass against the screen-capture pipeline: muxer crashes during finalization, encoder hangs under load, listener-list lifecycle leaks, secure-view single-frame leaks, and several oblique threading races between the capture and APM coordinators.

**Build**

- Requires Bugsee Android Gradle plugin **4.0.0-beta7** or newer.

## 7.0.0-beta10 (May 10 2026)

Maintenance release shipping the frustration-detection provider's parity detectors and a tracker-initialization refactor for tests.

**New features**

- **Frustration-detection parity detectors.** Backed by the `Bugsee.setFrustrationListener(...)` and `Options.DetectAndReportFrustration` surface introduced here. The detectors land in beta10 but the bulk of the user-facing frustration-detection feature graduates in `7.0.0-beta11` — see that release for the full description.

**Improvements**

- **`BugseeTrackerActivity` test seam.** Tracker initialization no longer depends on a process-wide singleton during tests; the refactor makes the activity tracker injectable, unblocking unit-level coverage of consumers (notably the new APM providers).
- **`finished` property is now always stored on spans / transactions** so consumers reading from the capture pipeline don't have to special-case the in-progress state.

**Build**

- Requires Bugsee Android Gradle plugin **4.0.0-beta6** or newer.

## 7.0.0-beta9 (May 2 2026)

This release adds dynamic debug logging, hardens tracker initialization and report uploads against early-launch and session-expiry edge cases, and decouples touch capture from breadcrumb capture.

**Improvements**
- **Activity-discovery fallback.** `BugseeTrackerActivity` now falls back to scanning attached, visible root views (via `BugseeTrackerUI`) when standard lifecycle tracking and reflection both fail to populate the activity map during early initialization. The discovered activities are filtered to skip finishing/destroyed instances.
- **Lifecycle-callback registration is always retried.** The previous "registered once" guard inside `BugseeTrackerActivity#initialize()` could leave activity lifecycle monitoring permanently disabled when the very first registration attempt happened before the global context/application was available. The check is removed; explicit initialization always re-attempts registration.
- **Managed-profile detection on Android 11+.** `EnvironmentInfoProvider` now uses the official `UserManager#isManagedProfile()` API on API 30+, with null-safety on the system-service lookup.
- **Launch robustness.** `Bugsee.launch(...)` now auto-registers the supplied context as the current top activity if it is an `Activity` instance, and aborts cleanly with no side effects if no application context can be resolved.

**Fixes**
- **Touch capture is no longer gated by `CaptureBreadcrumbs`.** Touch data is primarily used for video overlays, so the input capture provider is now controlled solely by `Options.CaptureVideo` and remains active when breadcrumbs are disabled.
- **Session-expiry recovery during upload.** Report-upload jobs that hit an expired access token (`AUTH_EXPIRED`, including the newly-mapped `SessionNotFoundError` / code 14002) now invalidate the cached session, clear the stale token, and re-queue for retry with fresh credentials instead of failing permanently. Server error parsing now reads the error code from the nested `error` object in the JSON response.
- **MediaProjection startup diagnostics.** `ScreenCaptureEngineMediaProjection` now logs a warning when `start()` / `startWithRequestingPermission()` exits early because of a missing context or a foreground-service restriction; previously these paths returned silently.

**Build**
- No Gradle plugin upgrade required — continues to work with **4.0.0-beta4** or newer.

## 7.0.0-beta8 (April 29 2026)

This release adds an exchange factory for constructing `Breadcrumb` and `NetworkEvent` containers without allocating them yourself, makes hang detection thresholds configurable, and reduces GC pressure on the network-event fallback path.

**New features**

  - **`Bugsee.getExchangeFactory()`** — returns a shared `BugseeExchangeFactory` for constructing the exchange objects you pass to [`addBreadcrumb`](/sdk/android/privacy/breadcrumbs) and [`addNetworkEvent`](/sdk/android/network). The factory delegates to the SDK's pooled capture-side containers, so you do not allocate per event:
  - `createBreadcrumb()` / `createBreadcrumb(timestamp, category, message, level, type, data)` — short and fully-populated overloads for breadcrumbs.
  - `createNetworkEvent(timestamp, stage, id, mechanism, httpMethod)` plus a fully-populated 16-argument overload covering URL, headers, body, response code, error fields, and timings.

  Each `create*` method may return `null` when the underlying capture subsystem isn't yet available (for example, before launch) — always null-check. Once populated, hand the returned object to the matching `Bugsee.add*` method and don't retain it: instances are pooled and the SDK recycles them after submission.
  - **Configurable hang detection thresholds.** Three new options control the millisecond thresholds that trigger Fair, Medium, and Severe hang reports. Previously these were hardcoded to 3 s, 5 s, and 10 s.
  - `Options.DetectAndReportHangFairLevel` (default `3000`)
  - `Options.DetectAndReportHangMediumLevel` (default `5000`)
  - `Options.DetectAndReportHangSevereLevel` (default `10000`)

  Thresholds must be strictly increasing and positive; invalid configurations fall back to the documented defaults. Detection resolution is approximately 1 second — values smaller than that are rounded up by the watchdog tick. See [Issue detection → Hangs](/sdk/android/issue-detection/hangs).

**Improvements**
- The fallback `NetworkEvent` allocation path used when no capture-side pool entry is available now reuses instances via an intrusive 15-slot free list. Producers see no API change; the SDK's network coordinator recycles each instance after dispatch, eliminating allocation churn for hub-only consumers (APM, extension listeners) when the network capture provider isn't running.
- Network event listeners (`NetworkEventListener.onNetworkEvent`) now have an explicit "do not retain past the callback" clause in the contract — matching the long-standing log-listener convention. The event instance may be pooled and reused for a subsequent network event; copy any values that need to outlive the callback.

**Build**
- No Gradle plugin upgrade required — continues to work with **4.0.0-beta4** or newer.

## 7.0.0-beta7 (April 27 2026)

This release adds three small public APIs for inspecting blackout state and injecting custom network events and breadcrumbs into the capture pipeline.

**New features**
- **`Bugsee.isBlackout()`** — returns `true` while a complete blackout is active (i.e. between `startBlackout()` and `endBlackout()`). Reads the same state the existing pair already manages, with no separate cache; safe to call before launch.
- **`Bugsee.addNetworkEvent(NetworkEvent, boolean)`** — record a `NetworkEvent` produced outside of the SDK's built-in interception (custom HTTP clients, native bridges, hand-built request/response pairs). The event is forwarded to the same capture pipeline that automatically intercepted events go through, so it appears in reports and session recordings alongside them. The `requiresFiltering` flag controls whether the event is run through the registered [`setNetworkEventFilter`](/sdk/android/network#filtering-and-redacting-network-events) — pass `true` for raw payloads that may need redaction, `false` when the caller has already sanitized the event. See [Network events](/sdk/android/network).
- **`Bugsee.addBreadcrumb(Breadcrumb)`** — record a `Breadcrumb` produced outside of the SDK's automatic breadcrumb sources (custom navigation events, business-domain checkpoints, breadcrumbs forwarded from a wrapper SDK). The breadcrumb runs through the registered [`setBreadcrumbFilter`](/sdk/android/privacy/breadcrumbs#filtering-breadcrumbs) before being recorded. See [Privacy → Breadcrumbs](/sdk/android/privacy/breadcrumbs).

**Improvements**
- The internal network-event delivery path now goes directly to the shared network interception coordinator rather than resolving the consumer through the capture coordinator on every call. No behavior change for SDK users; one fewer hop on the producer hot path.

**Build**
- No Gradle plugin upgrade required — continues to work with **4.0.0-beta4** or newer.

## 7.0.0-beta6 (April 27 2026)

This release introduces anomaly detection, splits NDK crash reporting into its own optional module, and consolidates how the SDK captures logs, network, input, and WebView events.

**Breaking changes**
- Native (NDK) crash detection now ships as a separate `bugsee-android-ndk` extension. Apps that need native crash capture must add `implementation("com.bugsee:bugsee-android-ndk:7.x.x")` and switch from `Options.DetectAndReportCrashNdk` to `NdkOptions.DetectAndReport`. The underlying option key is unchanged. See the updated [Native crashes guide](/sdk/android/issue-detection/native-crashes).
- The legacy WebView capture provider has been removed. WebView content now flows through the new unified interception layer, so no action is needed beyond updating to this version.

**New features**
- **Anomaly detection.** A new built-in provider watches APM transactions and surfaces statistical outliers — using exponentially weighted mean/variance baselines maintained per bucket (e.g. HTTP method + host + path template) and a z-score threshold. High-severity outliers are reported as errors; medium-severity ones as breadcrumbs. Off by default — enable with `Options.DetectAndReportAnomaly` and ensure APM is on. Baselines persist across sessions.
- **Breadcrumb filtering.** A new public `Bugsee.setBreadcrumbFilter(...)` lets you inspect, modify, or drop breadcrumbs before they're recorded — mirroring the existing log and network filters. The previous hardcoded URL sanitization on HTTP breadcrumbs has been removed in favour of this user-controlled filter. See [Privacy → Breadcrumbs](/sdk/android/privacy/breadcrumbs).
- **Adaptive APM sampling.** A new `Options.PerformanceAdaptiveSampling` option (on by default) lets the SDK automatically tune transaction sampling based on observed traffic.
- **Richer NDK crash reports.** Native crashes are now matched against the system's historical exit records, attaching the matching tombstone to the report when one is available.
- **Extension APIs.** New public hooks let extension modules listen for completed transactions, log events, and input events, and register custom capture data entries synchronously at startup.
- **Breadcrumbs.** HTTP-request breadcrumbs now carry a mechanism field, and producer types have been aligned with the icons shown in the report viewer.
- New optional `:ai` base module providing a `TfliteModel` abstraction. Reserved for a future AI-based anomaly detection extension; the built-in anomaly detector that ships today is purely statistical.

**Improvements**
- A new unified interception layer routes logs, network calls, input events, and WebView traffic through shared hubs, so capture and APM no longer duplicate work.
- Extension content providers initialize in a guaranteed order relative to the core SDK.
- WebView debugging initialization no longer runs on a background thread.

**Fixes**
- Secure views no longer leak a single frame around asynchronous screen captures.
- The V2 video encoder no longer stalls under load.
- ANR and NDK trace payloads are smaller and contain less duplicate data.
- Bluetooth state is now reported as "unknown" on error rather than being dropped.
- Updated ProGuard rules keep extension-facing APIs intact through R8.
- Internal option keys on the wire now match the backend's expected format.

**Build**
- Requires the Bugsee Android Gradle plugin **4.0.0-beta4** or newer.
- Adds new `:ndk` and `:ai` modules and enables Bugsee's own build size analysis in CI.
- Expanded test coverage: end-to-end tests for anomaly detection, load tests across all interception paths, and new encoder and leak benchmarks.

## 7.0.0-beta5 (April 15 2026)

- Network monitoring is now driven by a single shared coordinator consumed by both capture and APM, removing duplicated work between the two pipelines.
- A new capture data entry registry eliminates a class of startup race conditions around provider and exporter discovery.
- Requires the Bugsee Android Gradle plugin 4.0.0-beta2 or newer.
- Adds comprehensive instrumentation tests for network interception.

## 7.0.0-beta4 (April 14 2026)

This release focuses on startup performance and resource footprint.

- Capture sources, codec metadata, HTTP connection pools, and internal thread pools all initialize lazily or with leaner defaults, reducing startup overhead and steady-state resource use.
- The first captured frame is now tied to a launch timestamp recorded earlier in the process, tightening alignment between launch and the first frame.
- Improves thread safety of listener management in tracker internals.
- Removes a redundant back-press override in the feedback activity.
- Adds behavioral tests for the connection and thread pool configurations.

## 7.0.0-beta3 (April 14 2026)

- Cold start is faster — non-critical initialization has been moved off the startup path.
- The feedback activity now supports Android's predictive back gesture.
- Fix: Provider discovery in minified builds — runtime annotations used by capture and detection are now preserved through ProGuard/R8.
- Adds annotation-integrity checks and release-AAR verification to the test suite.

## 7.0.0-beta2 (April 13 2026)

- All SDK modules are now published to Maven Central as `bugsee-android-*` artifacts (core, feedback, okhttp, ktor-2, ktor-3, cronet, compose), with proper Javadoc and source JARs.
- All extension modules are now built with R8 minification and self-obfuscation enabled.
- The public API surface is now validated and tracked using the Kotlin Binary Compatibility Validator; obfuscated classes are filtered out of the surface.
- Detection contracts have been refined and stabilized for the public API.
- Fix: ProGuard rules updated to keep capture data classes, exporter constructors, and the LZ4 / XXHash JNI-bound classes from being stripped.
- Requires the Bugsee Android Gradle plugin 4.0.0-beta1 or newer.
- Adds fuzz tests for capture data entries, core utilities, native components, and the screen-capture bitmap cache.

## 7.0.0-beta1 (April 13 2026)

First public beta of the 7.x line — a ground-up rewrite of every major subsystem.

**What's new**
- **Multi-display and foldable support.** Each display is tracked independently and composited into the report.
- **New screen capture engine.** Multiple strategies are selected automatically based on device, Android version, and display, with encoding decoupled from the capture thread.
- **Modular detection.** Independent providers for Java/Kotlin crashes, native (NDK) crashes via Breakpad, hangs, abnormal exits (ANR/OOM/user-stop/package-update), and main-thread misuse.
- **Expanded system telemetry.** 9 system event types and 23 system trace types covering display state, thermal, connectivity, FPS, memory, power, orientation, UI mode, and more.
- **Breadcrumb capture (beta).** Built-in app, UI, network, and system breadcrumb sources, opt-in via `CaptureBreadcrumbs`.
- **Modular architecture.** A core library plus separate extension modules for feedback and HTTP clients (OkHttp, Ktor 2, Ktor 3, Cronet, Jetpack Compose). Extensions auto-register at startup.
- **Automatic initialization.** Adding the `com.bugsee.app-token` manifest entry is enough to launch the SDK; programmatic launch with async completion callbacks is still supported.
- **Application Performance Monitoring.** Built-in providers for UI load/display, cold-start, HTTP, database, and file I/O, plus custom `Transaction` and `Span` APIs that propagate context across threads.
- **New Gradle plugin (4.0.0-beta1) — required.** Provides bytecode instrumentation for logcat, OkHttp, `HttpEngine`, Compose touch capture, native threads, and APM, plus mapping/NDK-symbol upload and extension auto-install.

**Breaking changes**
- `LaunchOptions` is gone — configure via a `Map<String, Serializable>` keyed by `Options.*` constants, or via manifest `meta-data`.
- Network-client helpers for OkHttp, Ktor, and Picasso have been replaced by extension modules. OkHttp 2 is no longer supported.
- Feedback now lives in the `bugsee-android-feedback` extension; access it via `Bugsee.ext(Feedback.class)`.
- Option keys have been renamed across detection, capture, reporting UI, and trigger groups.
- `pause()`, `resume()`, and `isResumed()` have been replaced by the blackout APIs `startBlackout()` and `endBlackout()`.
- `getDeviceId()`, `setEmail()`, and `getEmail()` have been removed. Use `setUserIdentifier()` / `getUserIdentifier()` / `clearUserIdentifier()`.
- The `ExtendedReport` / `ExtendedReportCreatedListener` / `setReportFieldsFilter` / `setReportAttachmentsProvider` APIs are replaced by the new `Report` and `ReportHandler` contracts. `createReport(...)` is unchanged; a new `showReportDialog(...)` API has been added for opening the report UI directly.
- The public-field `BugseeAppearance` is replaced by the typed `Appearance` contract with `setColor` and `setString` accessors.

See the [migration guide](/sdk/android/migration) for a complete change-by-change walkthrough.
