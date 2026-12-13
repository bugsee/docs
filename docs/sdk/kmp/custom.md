---
title: "Adding custom data (Beta)"
description: "How to attach a user identifier, session attributes, custom traces, events, and file attachments to Bugsee reports in the KMP SDK."
sidebar_position: 3
slug: "/sdk/kmp/custom"
---

## User identifier

When your users are identified in your app, attach their identifier to reports:

```kotlin
// Set the identifier
Bugsee.setUserIdentifier("user@example.com")

// Read it (null if none is set)
val identifier = Bugsee.getUserIdentifier()

// Clear it
Bugsee.clearUserIdentifier()
```

- The identifier is attached to every report from then on, and the native SDK keeps it across app restarts.
- If it is an email address, the server may link the reports to that user's account.
- `setUserIdentifier(null)` and `setUserIdentifier("")` clear it, as `clearUserIdentifier()` does.
- The email field of the report dialog edits the same value: what the user enters there replaces the identifier, and clearing the field clears it.

## User/Session attributes

Arbitrary attributes can be attached to reports. Issues are searchable by these attributes in the Bugsee dashboard.

:::warning
Each attribute has a limit of about 1 kB and the total size of all attributes must not exceed about 25 kB.
:::

```kotlin
Bugsee.setAttribute("age", 36)
Bugsee.setAttribute("name", "John Doe")
Bugsee.setAttribute("premium", true)
```

An attribute value is a String, a Boolean or a finite number. Any other value, a collection included, and NaN or infinity, is not set, and an error is logged. The values are converted the same way on both platforms:

- Byte, Short, UByte and UShort values are stored as Int, UInt and ULong values as Long; a ULong above `Long.MAX_VALUE` is not set.
- A Double that does not fit a Float, such as `1e39` or `1e-50`, is not set: the Android SDK stores a Double as a Float. On Android reports get the Float, and so does `getAttribute` after a restart.
- On iOS `getAttribute` returns a Boolean as a Byte, `1` or `0`.

Attributes persist across app restarts. They can be read or cleared:

```kotlin
// Read an attribute
val name = Bugsee.getAttribute("name")

// Clear a single attribute
Bugsee.clearAttribute("name")

// Clear all attributes
Bugsee.clearAllAttributes()
```

## Custom traces

Traces are useful for tracking how a specific variable or state changes over time right before a problem occurs.

```kotlin
// Number value
Bugsee.trace("credit_balance", 15)

// String value
Bugsee.trace("current_screen", "checkout")

// Boolean value
Bugsee.trace("logged_in", true)
```

A trace value can be of any type:

- a String, a Boolean or a finite number is recorded as it is;
- arrays and collections are recorded as lists, and maps with String keys as maps, at any depth. They are copied during the call, so changing them later does not change the trace;
- a date is recorded as an ISO 8601 string in UTC, such as `2026-01-31T09:30:00.250Z`: a `kotlin.time.Instant`, a `java.util.Date` on Android, an `NSDate` on iOS;
- on Android a `BigDecimal` or a `BigInteger` is recorded as an exact number;
- NaN and infinity are recorded as text: `NaN`, `Infinity` or `-Infinity`;
- any other value, such as an enum or a data class, and a map key that is not a String, is recorded as its `toString()`, taken during the call;
- on iOS the SDK records a Boolean as `1` or `0`.

A trace recorded right after `launch`, before capture has started, is lost. Capture has started when the `Launched` [lifecycle event](/sdk/kmp/lifecycle/) arrives.

## Custom events

Events are identified by a string and can have an optional map of parameters stored with the report. Parameter values are recorded as [trace values](#custom-traces) are.

```kotlin
// Without parameters
Bugsee.event("payment_processed")

// With parameters
Bugsee.event("purchase", mapOf(
    "amount" to 125,
    "currency" to "USD"
))
```

On iOS an event recorded right after `launch`, before capture has started, can be lost.

## File attachments

Files can be added to reports right before they are sent. Attachments are available for download from the issue viewer.

Provide them with `setReportAttachmentsProvider`:

```kotlin
Bugsee.setReportAttachmentsProvider { report ->
    // 1. From a byte array
    val attachment1 = BugseeAttachment.create("from_bytes", "Hello from Bugsee".encodeToByteArray())

    // 2. From a file packaged with the app (Compose Resources)
    val attachment2 = BugseeAttachment.create("sample_data.json", Res.getUri("files/sample_data.json"))

    // 3. From a file written at runtime: an absolute path
    val attachment3 = BugseeAttachment.create("generated.txt", generatedFilePath)

    listOf(attachment1, attachment2, attachment3)
}
```

The provider gets the report's `type`, `severity` and `labels`, and returns the attachments to add, or `null`.

- A report holds at most 5 attachments of at most 3 MB each. The attachments of the provider and of [`BugseeExtendedReport.addAttachment`](/sdk/kmp/manual/#extended-reports) count together. An attachment over 3 MB is not added, and a warning is logged.
- An attachment named like one the report already has is not added.
- A file attachment takes an absolute path or a `file://` URI; on Android also a `content://` URI or `file:///android_asset/<path>`. For a file packaged with the app, Compose Resources' `Res.getUri()` returns one of these on both platforms. A relative path is not added, and an error is logged.
- The provider runs on a background thread of the SDK, as the [report field filters](/sdk/kmp/manual/#report-field-filters) do. Set it before `launch`.
- Bugsee keeps a strong reference to it until you replace it or pass `null`, so don't capture an Activity, a view controller or a view in it.
