---
title: "Privacy and network traffic (Beta)"
description: "How to disable network monitoring, keep the built-in redaction, or filter sensitive data from captured network requests and responses in the Bugsee KMP SDK."
sidebar_position: 3
slug: "/sdk/kmp/privacy/network"
---

## Disabling network traffic collection

Network traffic collection can be disabled completely using the **captureNetwork** launch option. See [configuration](/sdk/kmp/configuration/) for more info.

## Built-in redaction

The native SDKs redact captured network events by default: the values of known sensitive keys in the URL query, in headers (`Authorization`, `Cookie` and the like) and in JSON bodies. On Android they also remove `user:password@` from the URL and redact the error texts. The `captureNetworkUseDefaultSanitizer` launch option turns this redaction off.

The redaction runs only while no network filter is set. **A filter set with `setNetworkEventFilter` turns it off**, and the events it keeps are recorded as the filter returns them.

## Sanitizing data

To hide user-identifiable or sensitive data, set a filter that Bugsee calls for every network event about to be recorded. Return the event, changed or not, to keep it, or `null` to drop it. To keep the built-in redaction, run `Bugsee.defaultNetworkSanitizer` in the filter first:

```kotlin
Bugsee.setNetworkEventFilter { event ->
    event?.let {
        // Keep the built-in redaction
        Bugsee.defaultNetworkSanitizer.sanitize(it)

        // Your own redaction
        if (it.url?.contains("/api/auth") == true) {
            it.body = "[REDACTED]"
        }
        it.headers = it.headers?.filterKeys { key -> !key.equals("X-Session", ignoreCase = true) }
    }
    event
}
```

A `BugseeNetworkEvent` has the `stage`, `method`, `responseCode` and `noBodyReason` of the event, which the filter can read, and the `url`, `body` and `headers`, which it can change. On Android it also has `errorDescription` and `errorShort`.

- The filter is called several times for each request, usually twice for a successful one: once with the request (`Before`) and once with the response (`Complete`). Other stages are `Cancel`, `Errors`, `Redirect` (Android only) and, for WebSocket events, `WebSocket`.
- On Android it can receive two `Before` events for one request; the second one carries the request body. Redact each event by what it carries rather than by its stage. Network timing updates do not pass through the filter.
- Keep the filter fast. On iOS it runs for a request's `Before` event on the thread that calls `resume()` on the request's `NSURLSessionTask`, before the request starts.
- If the filter throws, the event is dropped. The first failure of the filter is written once to the Bugsee log and the console, with the exception's class only.
- `defaultNetworkSanitizer` does not depend on the SDK state, so it works before `launch` and after `stop`.
- `setNetworkEventFilter(null)` removes the filter. Bugsee keeps a strong reference to it until you replace it or pass `null`, so don't capture an Activity, a view controller or a view in it.
