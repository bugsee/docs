---
title: "Privacy and video (Beta)"
description: "How to disable video recording or hide sensitive Compose content and native views from recorded video and screenshots with the Bugsee KMP SDK."
sidebar_position: 1
slug: "/sdk/kmp/privacy/video"
---

## Disabling video

Video recording can be disabled completely using the **captureVideo** launch option. A report still gets a screenshot unless **captureScreenshot** is off too. See [configuration](/sdk/kmp/configuration/#capture) for more info.

## Protecting Compose content

Wrap sensitive Compose content in the `BugseeProtect` composable: it hides the protected area from Bugsee video recordings and screenshots on both Android and iOS.

- On Android, with `com.bugsee:bugsee-android-compose` in the app (the protect and compose artifacts bring it), the SDK also hides password fields and fields with a sensitive autofill content type by itself. See [Android Compose support](/sdk/android/extensibility/compose/).
- On iOS the SDK does not see inside Compose content, which Compose Multiplatform draws into a single view. Wrap every sensitive part in `BugseeProtect`, password fields included.

Add the `bugsee-kotlin-multiplatform-protect` artifact to your shared module:

```kotlin
commonMain.dependencies {
    implementation("com.bugsee:bugsee-kotlin-multiplatform:0.2.0")
    implementation("com.bugsee:bugsee-kotlin-multiplatform-protect:0.2.0")
}
```

Then wrap any composable content:

```kotlin
import com.bugsee.kmp.protect.BugseeProtect

@Composable
fun MyScreen() {
    Column {
        Text("Public content")

        BugseeProtect {
            // This content is hidden in video recordings and screenshots
            Text("Sensitive data: credit card number")
        }

        BugseeProtect(modifier = Modifier.fillMaxWidth()) {
            TextField(value = password, onValueChange = { ... })
        }
    }
}
```

With `placeMainContent = false` the content is not shown, and only its area is hidden.

- On Android the content is marked with the Android SDK's `Modifier.bugseeSecure()` (from `com.bugsee:bugsee-android-compose`, which the artifact brings). The protection survives `stop()` and relaunches.
- On iOS an invisible view is placed over the content and registered with `addSecureView`. It moves with the content when UIKit moves the Compose view, as in a sheet presentation.
- In the [view hierarchy](/sdk/kmp/view-hierarchy/) the content keeps its structure, but its tags and test tags are not sent. On iOS the artifact depends on `bugsee-kotlin-multiplatform-compose` for this.

:::warning
On iOS `Bugsee.launch()` must be called before `BugseeProtect` enters composition, for example in the function that creates your Compose view controller, before `ComposeUIViewController` (see [Installation](/sdk/kmp/installation/#ios-1)).
:::

## Protecting platform-native views

For views that are not Compose content, mark platform views as secure:

```kotlin
// Hide a view in the recorded video
Bugsee.addSecureView(myView)

// Stop hiding it
Bugsee.removeSecureView(myView)
```

The parameter type is `Any?` so the API can live on the common `Bugsee` object. It takes:

- on Android an `android.view.View`, or an AndroidX fragment (`androidx.fragment.app.Fragment`), whose view is hidden;
- on iOS a `UIView`.

Anything else, including `null`, is ignored, and an error is logged. Call these from your `androidMain` / `iosMain` source sets, where the platform view types are in scope.

On Android the SDK forgets the views registered with `addSecureView` on `stop()`: register them again after a relaunch. `BugseeProtect` does not need that.
