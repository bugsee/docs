---
title: "Network capture (Beta)"
description: "How network traffic is captured by the Bugsee KMP SDK on Android and iOS, which Ktor engines need the Bugsee Ktor extension, and where to filter captured events."
sidebar_position: 8
slug: "/sdk/kmp/network"
---

The Bugsee KMP SDK captures network traffic through the native SDKs. Network capture is on by default; turn it off with the `captureNetwork` launch option (see [Configuration](/sdk/kmp/configuration/#capture)).

## Android

The Android SDK captures `HttpURLConnection` traffic itself. Other HTTP clients need an extension module of the Android SDK (see [Android network capture](/sdk/android/network/)), for example `com.bugsee:bugsee-android-okhttp` for OkHttp.

The Bugsee Gradle plugin adds these modules when it sees the client in your app's dependencies, but it does not see dependencies declared in Kotlin Multiplatform source sets. Add the module your client needs to your app yourself.

### Ktor

Whether a Ktor client needs the Bugsee Ktor extension depends on its engine:

|Ktor engine|Captured through|
|---|---|
|`Android`|The Android SDK's `HttpURLConnection` capture. No setup.|
|`OkHttp`|`com.bugsee:bugsee-android-okhttp` in your app.|
|Any other, such as `CIO`|`com.bugsee:bugsee-android-ktor-3` (Ktor 2: `bugsee-android-ktor-2`) and its plugin, installed in the client.|

Do not install the Ktor extension on a client with the `Android` or `OkHttp` engine: each request would be reported twice.

With another engine, add `com.bugsee:bugsee-android-ktor-3` to the shared module's `androidMain` dependencies and install its plugin in the Android client. Ktor plugins are set per client, and the plugin is Android-only, so create that client in `androidMain`, for example behind an `expect`/`actual` factory:

```kotlin
// androidMain
import com.bugsee.library.ktor3.BugseeKtor3Plugin
import io.ktor.client.HttpClient
import io.ktor.client.engine.cio.CIO

actual fun createHttpClient(): HttpClient = HttpClient(CIO) {
    install(BugseeKtor3Plugin.Plugin)
}
```

## iOS

The iOS SDK captures `NSURLSession` traffic. Ktor's `Darwin` engine is built on `NSURLSession`, so Ktor requests on iOS are captured with no setup.

WebSocket traffic is captured on iOS while the `captureWebSocket` launch option is on (the default). Its events (open, send, message, close and error) reach the network filter with the stage `BugseeNetworkEventStage.WebSocket`.

## Filtering

To redact or drop captured network events, see [Privacy and network traffic](/sdk/kmp/privacy/network/). The SDKs redact known sensitive data by default, but only while no network filter is set.

## HTTP errors

To file an error report for HTTP 5xx responses, turn on the `detectAndReportHttpErrors` launch option.
