---
title: "Lifecycle events (Beta)"
description: "How to subscribe to Bugsee SDK lifecycle events in KMP, which events each platform reports, and how to pause, stop, relaunch Bugsee and delete its data."
sidebar_position: 9
slug: "/sdk/kmp/lifecycle"
---

Bugsee SDK works silently within your app, recording everything to assist debugging. Lifecycle events let you be notified about internal state changes and important events within the SDK.

## Implementing callback

```kotlin
Bugsee.setLifecycleEventsListener { event ->
    when (event) {
        BugseeLifecycleEvent.Launched -> println("Bugsee launched")
        BugseeLifecycleEvent.ReportUploadFailed -> println("Report upload failed")
        else -> println("Bugsee event: $event")
    }
}
```

- Set the listener before `launch`: on Android an event goes to the listener set when the event happens, so a listener set later misses the launch's events.
- On iOS the listener runs on the main thread. On Android it runs on a background thread of the SDK that also finishes reports, so return quickly: a listener that blocks delays reports.
- Bugsee keeps a strong reference to the listener until you replace it or pass `null`, so don't capture an Activity, a view controller or a view in it.

## Available lifecycle events

|Name|Description|Platforms|
|---|---|---|
|Launched|Bugsee was launched and capture has started|Android, iOS|
|Stopped|Bugsee was stopped|Android, iOS|
|Resumed|Recording resumed after a pause|Android, iOS|
|Paused|Recording was paused|Android, iOS|
|RelaunchedAfterCrash|Bugsee launched with a pending crash report (the app was relaunched after a crash)|Android, iOS|
|BeforeReportShown|About to show the reporting UI|Android, iOS|
|AfterReportShown|Reporting UI is shown|Android, iOS|
|BeforeReportUploaded|Report is about to be uploaded|Android, iOS|
|AfterReportUploaded|Report was uploaded|Android, iOS|
|BeforeReportAssembled|Report assembly is about to start|Android, iOS|
|AfterReportAssembled|Report assembly completed|Android, iOS|
|ReportUploadFailedWithFutureRetry|Upload failed and will be retried later|Android, iOS|
|ReportUploadFailed|Upload failed permanently: no more attempts will be made|Android, iOS|
|BeforeFeedbackShown|About to show the feedback screen|Android, with `bugsee-kotlin-multiplatform-feedback`|
|AfterFeedbackShown|Feedback screen is shown|Android, with `bugsee-kotlin-multiplatform-feedback`|
|Started|Not reported by the native SDKs 7|—|

## Pause and resume

Temporarily pause and resume recording:

```kotlin
Bugsee.pause()

// ... later
Bugsee.resume()
```

`pause()` starts a blackout of the native SDKs 7, and `resume()` ends it: the `Paused` / `Resumed` events are reported when a blackout starts / ends.

- On Android a pause blanks the video and drops touches.
- On iOS a pause hides only what shows the screen: the video, the report screenshot, touches, keyboard and focus breadcrumbs, and the view hierarchy. Logs, network events and traces keep being recorded. Redact sensitive data with the [log](/sdk/kmp/privacy/logs/) and [network](/sdk/kmp/privacy/network/) filters, or call `stop()` to halt all capture.
- `pause()` before `launch()` is honored: the session starts paused. On Android `Launched` is followed by `Paused`; on iOS `Paused` is reported first, before `Launched`.
- Stopping the SDK ends a pause: `Resumed` is reported before `Stopped`. On iOS a relaunch restores the pause; on Android it does not, so call `pause()` again before a relaunch.

## Stop and relaunch

Stop or restart the SDK:

```kotlin
Bugsee.stop()

// Check if running
val isRunning = Bugsee.isLaunched()

// Relaunch with the default options
Bugsee.relaunch()

// Relaunch with new options
Bugsee.relaunch(BugseeLaunchOptions().apply {
    captureVideo = false
})
```

`stop`, `launch` and `relaunch` are asynchronous. `isLaunched()` is `false` while Bugsee is stopped, launching or stopping. The options of a relaunch replace the current ones; they are not merged: an option you don't set takes its default, not the value the running session has.

To act when they are done, use the overloads with a callback. Like the launch itself, call them from your shared module (see [Installation](/sdk/kmp/installation/#shared-launch-function)): a separate Android app module cannot call `Bugsee` itself.

```kotlin
Bugsee.stop {
    // The stop has completed. To launch again, launch from here:
    Bugsee.launch("<your_app_token>", options) { launched -> }
}

Bugsee.relaunch(options) { relaunched ->
    // false: the relaunch did not happen, for example Bugsee was stopped or still launching
}
```

- A launch made while a stop is in progress is refused: launch from the callback of `stop`.
- A relaunch made while another one is in progress joins it: its callback gets that relaunch's result, and its options are ignored.
- On iOS the callbacks run on the main thread. On Android the callbacks of `stop` and `relaunch` run on another thread when the call completes, and that of `launch` on the calling thread's Looper.
- A callback can run before the call returns, for example when the call is refused, or on Android when `stop` finds Bugsee already stopped.

## Data cleanup

Delete the data Bugsee collected on the device: the recorded capture and the reports not sent yet.

```kotlin
Bugsee.stop {
    Bugsee.deleteCollectedDataOnDevice { success ->
        println("Data deleted: $success")
    }
}
```

- Call it while Bugsee is stopped: before `launch`, from the callback of `stop`, or after the `Stopped` event. While Bugsee is launching, launched or stopping, nothing is deleted and the listener gets `false`.
- The listener runs on the main thread and gets `true` when everything was deleted. On Android it gets `false` when a report is being uploaded at that moment; that report is kept.
- Attributes and the user identifier are kept.
- On iOS it also deletes crash data the SDK has not yet made into a report.
