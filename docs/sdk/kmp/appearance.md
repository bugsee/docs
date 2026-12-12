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
- Some properties are declared by a native SDK but not applied by its current UI. The tables say so.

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
|feedbackIncomingBubbleColor|Background color of incoming message bubbles. Not applied by the iOS SDK 7.0 feedback screens.|
|feedbackOutgoingBubbleColor|Background color of outgoing message bubbles. Not applied by the iOS SDK 7.0 feedback screens.|
|feedbackIncomingTextColor|Text color of incoming messages. Not applied by the iOS SDK 7.0 feedback screens.|
|feedbackOutgoingTextColor|Text color of outgoing messages. Not applied by the iOS SDK 7.0 feedback screens.|
|feedbackTitleTextColor|Title text color of the feedback screen. Not applied by the iOS SDK 7.0 feedback screens.|
|feedbackInputTextColor|Text color of the message input. Not applied by the iOS SDK 7.0 feedback screens.|

## Android-only properties

### Report

|Property|Description|
|---|---|
|reportActionBarColor|Action bar color of the report screen|
|reportActionBarTextColor|Action bar text color of the report screen|
|reportEditTextBackgroundColor|Background color of the report input fields|
|reportHintColor|Hint text color of the report input fields|
|reportSeverityLabelActiveColor|Color of the selected severity label|
|reportActionBarButtonBackgroundClickedColor|Background of a pressed action bar button. Not applied by Android SDK 7.5.|

### Feedback

|Property|Description|
|---|---|
|feedbackActionBarColor|Action bar color of the feedback screen|
|feedbackDateTextColor|Text color of message dates|
|feedbackInputTextHintColor|Hint text color of the message input|
|feedbackBottomDelimiterColor|Color of the line above the message input|
|feedbackVersionChangedBackgroundColor|Background color of the "app version changed" notice in the feedback thread|
|feedbackVersionChangedTextColor|Text color of the "app version changed" notice in the feedback thread|
|feedbackActionBarButtonBackgroundClickedColor|Background of a pressed action bar button. Not applied by Android SDK 7.5.|
|feedbackEmailSkipBackgroundClickedColor|Background of the pressed Skip button on the feedback e-mail screen. Not applied by Android SDK 7.5.|
|feedbackEmailContinueClickedColor|Background of the pressed Continue button on the feedback e-mail screen. Not applied by Android SDK 7.5.|
|feedbackLoadingBarBackgroundColor|Background color of the feedback loading bar. Not applied by Android SDK 7.5.|
|feedbackLoadingTextColor|Text color of the feedback loading bar. Not applied by Android SDK 7.5.|
|feedbackErrorTextColor|Text color of feedback errors. Not applied by Android SDK 7.5.|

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
|feedbackBarsColor|Navigation bar and bottom bar color of the feedback screen. Not applied by the iOS SDK 7.0 feedback screens.|
|feedbackInputBackgroundColor|Background color of the message input. Not applied by the iOS SDK 7.0 feedback screens.|
|feedbackCloseButtonColor|Close button color of the feedback screen. Not applied by the iOS SDK 7.0 feedback screens.|
|feedbackNavigationBarColor|Navigation bar color of the feedback screen. Not applied by the iOS SDK 7.0 feedback screens.|

### Theme colors (read-only)

|Property|Description|
|---|---|
|mainBugseeColor|Main Bugsee color: the logo and the high, critical and blocker severity marks|
|lowBugColor|Color of the low severity mark|
|mediumBugColor|Color of the medium severity mark|
|dotSelectorColor|Selection color of the screenshot drawing tools|

The style of the report dialog on iOS is the `reportingUIStyle` [launch option](/sdk/kmp/configuration/#reporting).
