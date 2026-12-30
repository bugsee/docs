---
title: "View hierarchy (Beta)"
description: "How the Bugsee KMP SDK captures the view hierarchy of Compose Multiplatform screens: the bugsee-kotlin-multiplatform-compose artifact, Modifier.bugseeTag, and what is sent for secure content."
sidebar_position: 5
slug: "/sdk/kmp/view-hierarchy"
---

Bugsee attaches the view hierarchy of the screen to reports while the `captureViewHierarchy` launch option is on (the default), and records it on `Bugsee.captureViewHierarchy()`. The native SDKs capture the hierarchy of native UI (Android views, UIKit, SwiftUI) by themselves.

Compose Multiplatform content needs one more step on iOS: Compose draws into a single `UIView`, which iOS SDK 7 cannot look into, so without help a Compose screen is one view in the hierarchy. The `bugsee-kotlin-multiplatform-compose` artifact adds the Compose tree.

## Installation

Add the artifact, with the same version as the SDK, to your shared module:

```kotlin
commonMain.dependencies {
    implementation("com.bugsee:bugsee-kotlin-multiplatform:0.2.0")
    implementation("com.bugsee:bugsee-kotlin-multiplatform-compose:0.2.0")
}
```

It needs Compose Multiplatform 1.9.3 or later. Apps with native UI do not need it.

## Tagging composables

`Modifier.bugseeTag(name)` names a composable in the view hierarchy:

```kotlin
import com.bugsee.kmp.compose.bugseeTag

@Composable
fun CheckoutScreen() {
    Column(Modifier.bugseeTag("CheckoutScreen")) {
        CartList(Modifier.bugseeTag("CartList"))
        Button(onClick = { ... }, modifier = Modifier.bugseeTag("PayButton")) {
            Text("Pay")
        }
    }
}
```

On iOS a composition is in the hierarchy only when it has at least one `bugseeTag`. Tag the root of each screen, for example:

```kotlin
fun MainViewController() = ComposeUIViewController {
    Box(Modifier.bugseeTag("App")) {
        App()
    }
}
```

A `Dialog` is a composition of its own: tag its content as well.

On Android the SDK walks Compose content by itself, tagged or not, with or without the artifact; a tag names its node (`bugsee_tag`). `Modifier.bugseeTag` there is the Android SDK's own, from `bugsee-android-compose`. Android SDK 7.7.0 does not send the tags of a Dialog's content, which is a window of its own.

## What the hierarchy holds

- A node is named by its tag, then by what its semantics say it is (Button, Text, TextField, ...), then by its layout (Column, Row, Box, ...).
- The text of Text and TextField is not captured.
- On iOS, content clipped out of view is left out.

## Secure content

The subtree of a password field, of a field with a sensitive autofill content type (password, credit card) and of [`BugseeProtect`](/sdk/kmp/privacy/video/#protecting-compose-content) content is marked `secure`. It keeps its structure, but sends no tags or test tags. This holds on both platforms.

## Compose Multiplatform versions

On iOS the artifact reads internals of Compose UI to walk the tree. On a Compose Multiplatform version whose internals differ from the ones the artifact was built against, it falls back to the tagged composables alone, with their bounds and nesting. The fallback still withholds the tags inside `BugseeProtect`, but sends those inside password and content type fields. The app does not crash either way.

The walk is tested against Compose Multiplatform 1.9.3 and the latest patch of each minor version since.
