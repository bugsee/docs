---
title: "Manual invocation (Beta)"
description: "How to show the report dialog, upload reports, log handled exceptions, build extended reports and filter report fields with the Bugsee KMP SDK."
sidebar_position: 2
slug: "/sdk/kmp/manual"
---

## Report dialog

Besides the report triggers (shake, screenshot, notification; see [Configuration](/sdk/kmp/configuration/#reporting)), the report dialog can be shown from code:

```kotlin
Bugsee.showReportDialog()

// Pre-fill the fields (the user can still change them)
Bugsee.showReportDialog("Test summary", "Test description", BugseeSeverity.Medium)

// With labels
Bugsee.showReportDialog("Test summary", "Test description", BugseeSeverity.Medium, listOf("qa", "ui"))
```

The dialog opens with the severity you pass, or with the `reportingDefaultBugPriority` launch option (`High` by default). The values of `BugseeSeverity`, from the lowest, are `VeryLow`, `Medium`, `High`, `Critical` and `Blocker`.

## Programmatic upload

You can build your own UI and upload reports directly:

> **Note:** Do not use this for reporting errors automatically from code. Use [handled exceptions](#handled-exceptions) instead.

```kotlin
Bugsee.upload("Test summary", "Test description", BugseeSeverity.High)

// With labels
Bugsee.upload("Test summary", "Test description", BugseeSeverity.High, listOf("critical"))

// With the options of this report: leave the video out
val options = BugseeReportOptions()
options.includeVideo = false
Bugsee.upload("Test summary", "Test description", BugseeSeverity.High, listOf("critical"), options)
```

`BugseeReportOptions.includeVideo` (`true` by default) set to `false` leaves the recorded video out of this report and keeps the rest of it.

## Handled exceptions

Report handled exceptions from code. These reports are grouped like crashes, with statistics and breakdowns by device, OS version, etc.

```kotlin
try {
    // Code that may throw
} catch (ex: Exception) {
    Bugsee.logException(ex)
}
```

For more control, pass `BugseeExceptionOptions`:

```kotlin
try {
    // Code that may throw
} catch (ex: Exception) {
    val options = BugseeExceptionOptions()
    options.domain = "com.example.payments"
    options.skipFrames = 1
    options.includeVideo = false
    Bugsee.logException(ex, options)
}
```

|Option|Default|Description|
|---|---|---|
|`domain`|`null`|The exception domain, recorded with the report. On Android it is also part of the report's signature, which groups reports into issues.|
|`skipFrames`|`0`|How many top frames of the stack to leave out of the report's signature. A negative value counts as `0`.|
|`includeVideo`|`true`|`false` leaves the recorded video out of this report.|

To label the report, set labels in a [report fields filter](#report-field-filters).

On iOS:

- On the simulator the iOS SDK files no report for `logException`.
- The reason of the report lists the exception's causes after its message, one `Caused by: <cause>` line each (up to 10).
- With Kotlin symbols in the binary (a debug build), the stack frames start where the exception is created.

## Extended reports

For full control over the contents of a report, create it, change it and upload it:

```kotlin
Bugsee.createReport { report ->
    report.summary = "Checkout failed"
    report.description = "Payment gateway returned 500"
    report.addLabel("payments")
    report.setAttribute("order_id", "12345")
    report.addAttachment(BugseeAttachment.create("log.txt", logBytes))
    Bugsee.upload(report)
}
```

The callbacks run on the main thread, always after `createReport` returns.

The SDK creates no report while `Bugsee.isLaunched()` is `false` (Bugsee is stopped, launching or stopping), or when it cannot prepare one. `createReport(provider)` then does not call `provider` and logs a warning. To learn about it, use one of these:

```kotlin
// onNotCreated is called instead of the provider
Bugsee.createReport(
    provider = { report -> Bugsee.upload(report) },
    onNotCreated = { /* no report */ },
)

// The provider gets null instead of a report
Bugsee.createReportOrNull { report ->
    report?.let { Bugsee.upload(it) }
}
```

Upload every report you create: a report you don't upload is never sent. On Android the SDK keeps it in memory until the app exits; on iOS its data stays on the device until [`deleteCollectedDataOnDevice`](/sdk/kmp/lifecycle/#data-cleanup). On Android `upload(report)` sends nothing while `isLaunched()` is `false`, including a report created before `stop()`.

`BugseeExtendedReport` provides:

- `type`: the report type (`Bug`, `Error`, `Crash`). On iOS it is always `Bug`.
- `summary`, `description`: the report text fields.
- `includeVideo`: `false` leaves the video out when the report is uploaded. Set it before `upload`.
- `screenshot`, `setScreenshotAsync()`, `screenshotChanged`: the report screenshot (see below).
- `setAttribute()` / `getAttribute()` / `clearAttribute()`: report attributes. Values are recorded as [traces](/sdk/kmp/custom/#custom-traces) record them.
- `addLabel()` / `removeLabel()` / `clearLabels()` / `getLabels()`: labels.
- `addAttachment()`: attachments, at most 5 per report of at most 3 MB each, counted together with the [attachments provider](/sdk/kmp/custom/#file-attachments). On Android the call stores the attachment on the calling thread, so do not add a large attachment on the main thread.

### Screenshot

The `screenshot` setter takes PNG or JPEG bytes (`ByteArray`) from common code, an `android.graphics.Bitmap` on Android or a `UIImage` on iOS. The getter returns the platform image, or `null`; on Android only an image you assigned, because Android SDK 7 provides the captured screenshot asynchronously.

On Android the setter decodes and encodes the image on the calling thread, which takes over 100 ms for a screen-sized image, and the `createReport` callbacks run on the main thread. Use `setScreenshotAsync` there, and upload the report from its callback:

```kotlin
Bugsee.createReport { report ->
    report.setScreenshotAsync(pngBytes) { Bugsee.upload(report) }
}
```

Until the callback runs, do not change the value you passed (do not recycle or draw on a `Bitmap`, or write into the `ByteArray`), and do not set `screenshot` on the same report.

## Report field filters

Change the fields of a report (summary, description, severity, labels) before the report is created (pre-filter), or after it is created (post-filter):

```kotlin
// Before the report is created
Bugsee.setReportFieldsPreFilter { fields ->
    fields.summary = "Bug: ${fields.summary}"
    fields.labels = fields.labels + listOf("kmp")
}

// After the report is created: return the fields to keep
Bugsee.setReportFieldsPostFilter { fields ->
    fields.description = "${fields.description}\n\nApp version: 1.0.0"
    fields
}
```

- The filters run for every report: those of the report dialog, `upload`, `logException` and crashes.
- The pre-filter receives the report's current fields (for `showReportDialog(summary, ...)`, the ones you passed); a field it leaves unchanged is kept.
- They run on a background thread of the SDK, not the main thread. To touch the UI, post that work to the main thread and return without waiting for it. On iOS they run one at a time for the reports the running app raises, and the SDK waits for them at most 30 seconds.
- Set them, and the [attachments provider](/sdk/kmp/custom/#file-attachments), before `launch`: the report of a crash in the previous run is finished during the launch, with the hooks set at that moment.
- Bugsee keeps a strong reference to each filter until you replace it or pass `null`, so don't capture an Activity, a view controller or a view in it.

For a report from `createReport`, Android runs the pre-filter before the provider gets the report, so the provider sees its changes and can overwrite them. iOS runs it in `upload`, after the provider's changes, and can overwrite those.

## View hierarchy

The view hierarchy is captured with reports while the `captureViewHierarchy` launch option is on (the default). To record it at a moment of your choice:

```kotlin
Bugsee.captureViewHierarchy()
```

Compose Multiplatform content on iOS needs the `bugsee-kotlin-multiplatform-compose` artifact: see [View hierarchy](/sdk/kmp/view-hierarchy/).
