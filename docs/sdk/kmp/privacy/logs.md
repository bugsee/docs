---
title: "Privacy and console logs (Beta)"
description: "How to disable console log collection or sanitize log content in the KMP SDK to remove personally identifiable information before it is recorded."
sidebar_position: 2
slug: "/sdk/kmp/privacy/logs"
---

## Disabling log collection

Console log collection can be disabled completely using the **captureLogs** launch option. See [configuration](/sdk/kmp/configuration/) for more info.

## Sanitizing console logs

Bugsee captures the application's console output (Logcat on Android, stdout and stderr on iOS), and you can filter it before it is recorded.

For every captured line, Bugsee calls your filter with a `BugseeLogEvent`. Change its `message` to remove user-identifiable data and return the event, or return `null` to drop the line:

```kotlin
Bugsee.setLogFilter { logEvent ->
    logEvent?.let {
        it.message = it.message.replace(Regex("\\b[\\w.]+@[\\w.]+\\b"), "[REDACTED]")
        it
    }
}
```

- Messages sent with [`Bugsee.log`](/sdk/kmp/logs/) are not passed through the filter.
- Don't write to the console from the filter (`println`, `NSLog`, `android.util.Log`): Bugsee captures that line too and passes it to the filter again.
- If the filter throws, the line is dropped: a filter that throws partway may have redacted only part of it. The first failure of the filter is written once to the Bugsee log and the console, with the exception's class only.
- `setLogFilter(null)` removes the filter. Bugsee keeps a strong reference to it until you replace it or pass `null`, so don't capture an Activity, a view controller or a view in it.
