---
title: "Logging"
description: "How to send custom log messages with severity levels directly into Bugsee reports using the Flutter SDK logging API."
sidebar_position: 4
slug: "/sdk/flutter/v9/logs"
---

:::caution[Previous version]
This page documents Bugsee Flutter SDK **9.x** (`bugsee_flutter` 9.x), the current stable release. The new **10.x** SDK is a rewrite for the Bugsee 7.x native SDKs and is in beta (`10.0.0-beta.1`, a prerelease on pub.dev): see [Migrating from 9.x to 10.x](/sdk/flutter/migration/) to evaluate it, or the [10.x overview](/sdk/flutter/overview/).
:::

Out of the box Bugsee captures the application's console output: logcat on Android, and `stdout` and `stderr` on iOS (for example, `NSLog` from native code).

Dart `print` is recorded on both platforms when it runs in the app you start from `Bugsee.launch(appRunCallback: ...)`, as shown in [Installation](/sdk/flutter/v9/installation/): the plugin runs the app in a zone that also passes each `print` line to `Bugsee.log`. On iOS, `print` outside that zone goes to the system log, not to `stdout`, and is not recorded.

On iOS, `os_log` and `Logger` entries are not recorded. Up to 9.0.4 an app could turn their capture on by calling `setCustomOption('CaptureOSLogs', true)` on its launch options (`BugseeLaunchOptions`). From 9.0.5 (iOS SDK 6.3.2) that option has no effect.

Alternatively, we provide other methods to log messages directly into Bugsee reports. These methods maintain log levels for each message and later allow filtering
in Bugsee report viewer.

## Logging API

You can use the Bugsee logging interface directly, we provide two API functions for sending a message to a log:

```dart
// With default log level (info)
Bugsee.log("Some log message");

// Set the log level explicitly
// Levels are error, warning, info, debug, verbose
Bugsee.log("Some log message", BugseeLogLevel.info);
```