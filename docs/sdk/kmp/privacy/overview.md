---
title: "Privacy overview (Beta)"
description: "Overview of privacy considerations and available tools to prevent or sanitize personally identifiable data in Bugsee KMP SDK reports."
sidebar_position: 0
slug: "/sdk/kmp/privacy/overview"
---

Bugsee SDK does not continuously stream any personal data. The reports are stored locally on the phone in a cyclical buffer. Reports are sent only when triggered by a crash, an issue the SDK detects (such as a hang or an abnormal exit, when its detection is on), the bug reporting UI, or application code.

Data sent along with reports may include video recording of the screen, network and console logs. These may potentially contain personal data (usernames, passwords, emails, etc).

It is the sole responsibility of the application developers to remove any such data from the reports before it leaves the users' device.

Bugsee provides the tools and means to either prevent some data from being collected or clean the data during the collection process:

* [Video](/sdk/kmp/privacy/video/)
* [Console logs](/sdk/kmp/privacy/logs/)
* [Network logs](/sdk/kmp/privacy/network/)

The [view hierarchy](/sdk/kmp/view-hierarchy/) of Compose content holds no text, and marks password fields, sensitive autofill fields and `BugseeProtect` content as secure. To delete the data collected on the device, see [Data cleanup](/sdk/kmp/lifecycle/#data-cleanup).
