---
title: "Logging (Beta)"
description: "How console logs are captured, and how to send custom log messages with severity levels into Bugsee reports using the KMP SDK logging API."
sidebar_position: 4
slug: "/sdk/kmp/logs"
---

Out of the box Bugsee captures the application's console output: Logcat on Android, stdout and stderr on iOS. Turn it off with the `captureLogs` launch option, or set the least severe level to keep with `captureLogsLevel` (see [Configuration](/sdk/kmp/configuration/#capture)). On iOS console output is recorded at the `Debug` level, so a stricter level drops all of it. iOS SDK 7.2.0 does not capture `os_log` output.

You can also log messages directly into Bugsee reports. These methods keep the log level of each message and allow filtering in the Bugsee report viewer.

## Logging API

```kotlin
// With default log level
Bugsee.log("User navigated to settings")

// With explicit log level
Bugsee.log("Payment failed", BugseeLogLevel.Error)
Bugsee.log("Retrying connection", BugseeLogLevel.Warning)
Bugsee.log("Session started", BugseeLogLevel.Info)
Bugsee.log("Cache hit for key=user_123", BugseeLogLevel.Debug)
Bugsee.log("Raw response body received", BugseeLogLevel.Verbose)
```

Available log levels: `Error`, `Warning`, `Info`, `Debug`, `Verbose`.

- Messages sent with `Bugsee.log` are not passed through the [log filter](/sdk/kmp/privacy/logs/): the SDKs treat them as already sanitized by your app.
- What is logged right after `launch`, before capture has started, can be lost on iOS. Capture has started when the `Launched` [lifecycle event](/sdk/kmp/lifecycle/) arrives.
