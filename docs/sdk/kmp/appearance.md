---
title: "Appearance (Beta)"
description: "Reference for the color and text customization of the Report and Feedback UI in the Bugsee KMP SDK on iOS and Android, with the platforms of each property."
sidebar_position: 7
slug: "/sdk/kmp/appearance"
---

You can customize the colors and texts of the [Report](/sdk/kmp/manual/) and [Feedback](/sdk/kmp/feedback/) UI through the `Bugsee.appearance` property.

Colors are ARGB `Int` values (`0xAARRGGBB`):

```kotlin
Bugsee.appearance.reportBackgroundColor = 0xFF6496B4.toInt()
Bugsee.appearance.feedbackBackgroundColor = 0xFF4CAF50.toInt()
Bugsee.appearance.reportSummaryPlaceholder = "Describe the issue..."
```

- Each property applies to the platforms the tables below name. On the other platform, setting it is ignored (logged once per property), and reading it returns `null`.
- Reading a property returns `null` until it is set, on both platforms, and the native SDK's value after that. On iOS a color counts as set once it is set through `Bugsee.appearance`: one your app sets only on the SDK's `BugseeTheme` reads `null` here.
- Setting `null` goes back to the native SDK's default. On iOS many defaults follow light and dark mode, which an ARGB `Int` cannot.
- The feedback properties take effect only in apps that use [`bugsee-kotlin-multiplatform-feedback`](/sdk/kmp/feedback/).
- Some properties are declared by a native SDK but may have no effect: the tables name the native SDK version found not to apply them.

## Common properties

These properties apply on both platforms.

### Placeholders

|Property|Description|
|---|---|
|reportSummaryPlaceholder|Placeholder of the summary field on the report screen|
|reportDescriptionPlaceholder|Placeholder of the description field on the report screen|
|reportLabelsPlaceholder|Placeholder of the labels field on the report screen|
|reportEmailPlaceholder|Placeholder of the e-mail field on the report screen|

### Report colors

|Property|Description|
|---|---|
|reportVersionColor|Text color of the app version label|
|reportTextColor|Text color on the report screen|
|reportBackgroundColor|Background color of the report screen|

### Feedback colors

|Property|Description|
|---|---|
|feedbackBackgroundColor|Background color of the feedback screen|
|feedbackEmailBackgroundColor|Background color of the feedback e-mail screen|
|feedbackEmailContinueNotActiveColor|Continue button background on the feedback e-mail screen while the e-mail is not valid|
|feedbackEmailContinueActiveColor|Continue button background on the feedback e-mail screen once the e-mail is valid|
|feedbackEmailSkipTextColor|Skip button text color on the feedback e-mail screen|
|feedbackIncomingBubbleColor|Background color of incoming message bubbles. May have no effect: the feedback screens of iOS SDK 7.0 did not apply it.|
|feedbackOutgoingBubbleColor|Background color of outgoing message bubbles. May have no effect: the feedback screens of iOS SDK 7.0 did not apply it.|
|feedbackIncomingTextColor|Text color of incoming messages. May have no effect: the feedback screens of iOS SDK 7.0 did not apply it.|
|feedbackOutgoingTextColor|Text color of outgoing messages. May have no effect: the feedback screens of iOS SDK 7.0 did not apply it.|
|feedbackTitleTextColor|Title text color of the feedback screen. May have no effect: the feedback screens of iOS SDK 7.0 did not apply it.|
|feedbackInputTextColor|Text color of the message input. May have no effect: the feedback screens of iOS SDK 7.0 did not apply it.|

## Android-only properties

### Report

|Property|Description|
|---|---|
|reportActionBarColor|Action bar color of the report screen|
|reportActionBarTextColor|Action bar text color of the report screen|
|reportEditTextBackgroundColor|Background color of the report input fields|
|reportHintColor|Hint text color of the report input fields|
|reportSeverityLabelActiveColor|Color of the selected severity label|
|reportActionBarButtonBackgroundClickedColor|Background of a pressed action bar button. May have no effect: Android SDK 7.5 did not apply it.|

### Feedback

|Property|Description|
|---|---|
|feedbackActionBarColor|Action bar color of the feedback screen|
|feedbackDateTextColor|Text color of message dates|
|feedbackInputTextHintColor|Hint text color of the message input|
|feedbackBottomDelimiterColor|Color of the line above the message input|
|feedbackVersionChangedBackgroundColor|Background color of the "app version changed" notice in the feedback thread|
|feedbackVersionChangedTextColor|Text color of the "app version changed" notice in the feedback thread|
|feedbackActionBarButtonBackgroundClickedColor|Background of a pressed action bar button. May have no effect: Android SDK 7.5 did not apply it.|
|feedbackEmailSkipBackgroundClickedColor|Background of the pressed Skip button on the feedback e-mail screen. May have no effect: Android SDK 7.5 did not apply it.|
|feedbackEmailContinueClickedColor|Background of the pressed Continue button on the feedback e-mail screen. May have no effect: Android SDK 7.5 did not apply it.|
|feedbackLoadingBarBackgroundColor|Background color of the feedback loading bar. May have no effect: Android SDK 7.5 did not apply it.|
|feedbackLoadingTextColor|Text color of the feedback loading bar. May have no effect: Android SDK 7.5 did not apply it.|
|feedbackErrorTextColor|Text color of feedback errors. May have no effect: Android SDK 7.5 did not apply it.|

### Notification

|Property|Description|
|---|---|
|notificationTitle|Title of the reporting notification|
|notificationTitleResId|String resource for the title of the reporting notification. It is resolved to a string when you assign it, and stored as `notificationTitle`.|

## iOS-only properties

### Report

|Property|Description|
|---|---|
|reportCellBackgroundColor|Background color of the report table cells|
|reportPlaceholderColor|Placeholder text color of the report input fields|
|reportNavigationBarColor|Navigation bar color of the report screen|
|reportSendButtonColor|Deprecated: not applied by iOS SDK 7, whose report screen uses the system Done button|
|reportCloseButtonColor|Deprecated: not applied by iOS SDK 7, whose report screen uses the system Cancel button|

### Feedback

|Property|Description|
|---|---|
|feedbackBarsColor|Navigation bar and bottom bar color of the feedback screen. May have no effect: the feedback screens of iOS SDK 7.0 did not apply it.|
|feedbackInputBackgroundColor|Background color of the message input. May have no effect: the feedback screens of iOS SDK 7.0 did not apply it.|
|feedbackCloseButtonColor|Close button color of the feedback screen. May have no effect: the feedback screens of iOS SDK 7.0 did not apply it.|
|feedbackNavigationBarColor|Navigation bar color of the feedback screen. May have no effect: the feedback screens of iOS SDK 7.0 did not apply it.|

### Theme colors (read-only)

|Property|Description|
|---|---|
|mainBugseeColor|Main Bugsee color: the logo and the high, critical and blocker severity marks|
|lowBugColor|Color of the low severity mark|
|mediumBugColor|Color of the medium severity mark|
|dotSelectorColor|Selection color of the screenshot drawing tools|

The style of the report dialog on iOS is the `reportingUIStyle` [launch option](/sdk/kmp/configuration/#reporting).
