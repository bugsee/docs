---
title: "Feedback (Beta)"
description: "How to add the in-app feedback chat to a KMP app with the bugsee-kotlin-multiplatform-feedback artifact: show it, set a greeting and receive messages."
sidebar_position: 6
slug: "/sdk/kmp/feedback"
---

Bugsee implements a built-in single-threaded messenger to allow your users to communicate with your support and development team.

## Installation

The feedback chat is a separate artifact, as in the native SDKs 7, where it is an optional add-on. Add it next to the SDK, with the same version:

```kotlin
commonMain.dependencies {
    implementation("com.bugsee:bugsee-kotlin-multiplatform:0.2.0")
    implementation("com.bugsee:bugsee-kotlin-multiplatform-feedback:0.2.0")
}
```

- The artifact brings the Feedback add-ons of the native SDKs: `com.bugsee:bugsee-android-feedback` on Android and the Swift package `github.com/bugsee/feedback-spm` on iOS.
- On iOS the Kotlin Gradle plugin adds the Swift package to the app through the linkage package, as it does for the core package (see [Installation](/sdk/kmp/installation/#ios)). The first Xcode build after adding the artifact fails once with "Synthetic project regenerated": resolve the packages in Xcode (**File > Packages > Resolve Package Versions**) and build again.
- On Android the Feedback add-on needs Android Gradle plugin 8.1.1 or newer, and `compileSdk` 35, which every artifact requires.

## Feedback UI

To show the feedback screen from within your application:

```kotlin
import com.bugsee.kmp.feedback.BugseeFeedback

BugseeFeedback.show()
```

Launch Bugsee first: on Android the feedback screen does not open before `Bugsee.launch`.

## Notifications

To receive the messages of the conversation, set a listener:

```kotlin
import com.bugsee.kmp.feedback.BugseeFeedback
import com.bugsee.kmp.feedback.BugseeFeedbackListener

BugseeFeedback.setListener(object : BugseeFeedbackListener {
    override fun onNewMessagesReceived(messages: List<String>) {
        // New messages from your team arrived
    }

    override fun onNewMessageSent(message: String) {
        // The user sent a message from the feedback screen
    }
})
```

Override only the callbacks you need. Both run on the main thread. Bugsee keeps a strong reference to the listener until you replace it or pass `null`, so don't capture an Activity, a view controller or a view in it.

## Default greeting

The default greeting can be set on the server in your application settings. For cases when the network is not available, you can set a greeting on the client:

```kotlin
BugseeFeedback.setGreeting("Hi! How can we help?")
```

Android keeps the greeting across app restarts, iOS only until the app exits, so set it at every start. `setGreeting(null)` removes it.

## Appearance and events

- The feedback colors of [`Bugsee.appearance`](/sdk/kmp/appearance/) take effect only in apps that use this artifact.
- The lifecycle events `BeforeFeedbackShown` and `AfterFeedbackShown` are reported on Android only, and only with this artifact: the iOS Feedback add-on does not report them.
