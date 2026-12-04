---
title: "Manual invocation"
description: "How to programmatically show the report dialog, upload issues from custom UI, and log handled exceptions using the Bugsee Flutter SDK."
sidebar_position: 2
slug: "/sdk/flutter/v9/manual"
---

:::caution[Previous version]
This page documents Bugsee Flutter SDK **9.x** (`bugsee_flutter` 9.x), the current stable release. The new **10.x** SDK is a rewrite for the Bugsee 7.x native SDKs and is in beta (`10.0.0-beta.1`, a prerelease on pub.dev): see [Migrating from 9.x to 10.x](/sdk/flutter/migration/) to evaluate it, or the [10.x overview](/sdk/flutter/overview/).
:::

## Report view

In addition to detection of a shake gesture or screenshot issue report view can be triggered programmatically:

```dart
Bugsee.showReportDialog();

// or pre-fill some fields, user will be able to modify them
Bugsee.showReportDialog('Test summary', 'Test description');
```


## Issue create

You can build your own custom UI for collecting summary, description and severity from a user and use the following call to send it to Bugsee
to upload.

> **Note:** You should not use it for reporting errors automatically from within code, use [handled exceptions](#handled-exceptions) for this instead.

```dart
Bugsee.upload('Test summary', 'Test description');
```

## Handled exceptions

It is possible to report handled exceptions from code. These reports will get combined similar to crashes, and you will be provided with statistics and a breakdown by unique devices, OS versions, etc.

```dart
try {
	// Code, which can throw exception.
} catch (ex, st) {
    Bugsee.logException(ex, st);
}
```

## View hierarchy

By default Bugsee captures the view hierarchy when a report is created (the `viewHierarchyEnabled` launch option, see [Configuration](/sdk/flutter/v9/configuration/)). You can also capture it at a specific moment. Each call adds a snapshot of the current screen to the current recording, timestamped like any other event, so a report includes it when the snapshot falls within the recorded period (see `maxRecordingTime`). The call does nothing while Bugsee is not launched or `viewHierarchyEnabled` is `false`.

```dart
await Bugsee.captureViewHierarchy();
```
