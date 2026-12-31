import type { SidebarsConfig } from "@docusaurus/plugin-content-docs";

const sidebars: SidebarsConfig = {
  docs: [
    { type: "doc", id: "index", label: "Overview" },

    { type: "html", value: "SDKs", className: "sidebar-section" },
    {
      type: "category",
      label: "iOS SDK",
      collapsed: true,
      items: [
        { type: "doc", id: "sdk/ios/overview", label: "Overview" },
        {
          type: "category",
          label: "Installation & Invocation",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/ios/installation", label: "Installation" },
            { type: "doc", id: "sdk/ios/swiftui", label: "SwiftUI" },
          ],
        },
        { type: "doc", id: "sdk/ios/configuration", label: "Configuration" },
        { type: "doc", id: "sdk/ios/lifecycle", label: "Lifecycle & status" },
        {
          type: "category",
          label: "Manual reporting",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/ios/manual/bug-reporting",
              label: "Bug reporting",
            },
            {
              type: "doc",
              id: "sdk/ios/manual/crash-error-reporting",
              label: "Crash & error reporting",
            },
          ],
        },
        { type: "doc", id: "sdk/ios/report-handler", label: "Report handler" },
        {
          type: "category",
          label: "Data capture",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/ios/network", label: "Network events" },
            { type: "doc", id: "sdk/ios/logs", label: "Console logs" },
            { type: "doc", id: "sdk/ios/breadcrumbs", label: "Breadcrumbs" },
            {
              type: "doc",
              id: "sdk/ios/events-and-traces",
              label: "Custom events & traces",
            },
            {
              type: "doc",
              id: "sdk/ios/user-session-data",
              label: "User & session data",
            },
          ],
        },
        {
          type: "category",
          label: "Privacy",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/ios/privacy/overview", label: "Overview" },
            { type: "doc", id: "sdk/ios/privacy/video", label: "Video" },
            { type: "doc", id: "sdk/ios/privacy/logs", label: "Console logs" },
            { type: "doc", id: "sdk/ios/privacy/network", label: "Network" },
            {
              type: "doc",
              id: "sdk/ios/privacy/breadcrumbs",
              label: "Breadcrumbs",
            },
            { type: "doc", id: "sdk/ios/privacy/report", label: "Report" },
            { type: "doc", id: "sdk/ios/privacy/cleanup", label: "Cleanup" },
          ],
        },
        { type: "doc", id: "sdk/ios/feedback", label: "Feedback" },
        {
          type: "doc",
          id: "sdk/ios/notification-relay",
          label: "Notification relay",
        },
        { type: "doc", id: "sdk/ios/appearance", label: "Appearance" },
        {
          type: "category",
          label: "Issue detection",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/ios/issue-detection/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/ios/issue-detection/crashes",
              label: "Crashes",
            },
            {
              type: "doc",
              id: "sdk/ios/issue-detection/crash-report-extension",
              label: "Crash Report Extension",
            },
            { type: "doc", id: "sdk/ios/issue-detection/hangs", label: "Hangs" },
            { type: "doc", id: "sdk/ios/issue-detection/exits", label: "Exits" },
            {
              type: "doc",
              id: "sdk/ios/issue-detection/main-thread-misuse",
              label: "Main-thread misuse",
            },
            {
              type: "doc",
              id: "sdk/ios/issue-detection/http-errors",
              label: "HTTP errors",
            },
            {
              type: "doc",
              id: "sdk/ios/issue-detection/anomaly",
              label: "Anomaly",
            },
            {
              type: "doc",
              id: "sdk/ios/issue-detection/frustration",
              label: "Frustration",
            },
          ],
        },
        {
          type: "doc",
          id: "sdk/ios/performance",
          label: "Performance monitoring",
        },
        {
          type: "doc",
          id: "sdk/ios/symbolication",
          label: "Crash symbolication",
        },
        {
          type: "category",
          label: "Builds",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/ios/builds/overview", label: "Overview" },
            { type: "doc", id: "sdk/ios/builds/timings", label: "Timings" },
            {
              type: "doc",
              id: "sdk/ios/builds/dependencies",
              label: "Dependencies",
            },
            {
              type: "doc",
              id: "sdk/ios/builds/vulnerabilities",
              label: "Vulnerabilities",
            },
            {
              type: "doc",
              id: "sdk/ios/build-size-analysis",
              label: "Size analysis",
            },
          ],
        },
        { type: "doc", id: "sdk/ios/release-notes", label: "Release notes" },
        { type: "doc", id: "sdk/ios/faq", label: "FAQ" },
        { type: "doc", id: "sdk/ios/migration", label: "Migrating from 6.x" },
        {
          type: "category",
          label: "Previous versions",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/ios/v6/installation", label: "Installation" },
            {
              type: "doc",
              id: "sdk/ios/v6/configuration",
              label: "Configuration",
            },
            { type: "doc", id: "sdk/ios/v6/swiftui", label: "SwiftUI" },
            { type: "doc", id: "sdk/ios/v6/manual", label: "Manual invocation" },
            { type: "doc", id: "sdk/ios/v6/custom", label: "Custom data" },
            { type: "doc", id: "sdk/ios/v6/logs", label: "Console logs" },
            {
              type: "category",
              label: "Privacy",
              collapsed: true,
              items: [
                {
                  type: "doc",
                  id: "sdk/ios/v6/privacy/overview",
                  label: "Overview",
                },
                { type: "doc", id: "sdk/ios/v6/privacy/video", label: "Video" },
                {
                  type: "doc",
                  id: "sdk/ios/v6/privacy/logs",
                  label: "Console logs",
                },
                {
                  type: "doc",
                  id: "sdk/ios/v6/privacy/network",
                  label: "Network",
                },
                { type: "doc", id: "sdk/ios/v6/privacy/report", label: "Report" },
                {
                  type: "doc",
                  id: "sdk/ios/v6/privacy/cleanup",
                  label: "Cleanup",
                },
              ],
            },
            { type: "doc", id: "sdk/ios/v6/feedback", label: "Feedback" },
            { type: "doc", id: "sdk/ios/v6/appearance", label: "Appearance" },
            {
              type: "doc",
              id: "sdk/ios/v6/lifecycle",
              label: "Lifecycle events",
            },
            {
              type: "doc",
              id: "sdk/ios/v6/symbolication",
              label: "Crash symbolication",
            },
            { type: "doc", id: "sdk/ios/v6/app-kills", label: "Kill detection" },
            {
              type: "doc",
              id: "sdk/ios/v6/release-notes",
              label: "Release notes",
            },
            { type: "doc", id: "sdk/ios/v6/faq", label: "FAQ" },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Android SDK",
      collapsed: true,
      items: [
        {
          type: "doc",
          id: "sdk/android/overview",
          label: "Overview",
        },
        {
          type: "category",
          label: "Installation & Invocation",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/android/installation",
              label: "Gradle plugin (recommended)",
            },
            {
              type: "doc",
              id: "sdk/android/maven-installation",
              label: "Maven / direct dependency",
            },
            {
              type: "doc",
              id: "sdk/android/multi-process",
              label: "Multi-process apps",
            },
          ],
        },
        {
          type: "category",
          label: "Configuration",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/android/configuration/overview",
              label: "Core SDK options",
            },
            {
              type: "doc",
              id: "sdk/android/configuration/ndk",
              label: "NDK extension",
            },
            {
              type: "doc",
              id: "sdk/android/configuration/leak",
              label: "Leak extension",
            },
          ],
        },
        {
          type: "category",
          label: "Manual reporting",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/android/manual/bug-reporting", label: "Bug reporting" },
            { type: "doc", id: "sdk/android/manual/crash-error-reporting", label: "Crash & error reporting" },
          ],
        },
        { type: "doc", id: "sdk/android/report-handler", label: "Report handler" },
        {
          type: "category",
          label: "Data capture",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/android/network", label: "Network events" },
            { type: "doc", id: "sdk/android/logs", label: "Console logs" },
            { type: "doc", id: "sdk/android/webview", label: "WebView capture" },
            { type: "doc", id: "sdk/android/events-and-traces", label: "Custom events & traces" },
            { type: "doc", id: "sdk/android/breadcrumbs", label: "Breadcrumbs" },
            { type: "doc", id: "sdk/android/user-session-data", label: "User & session data" },
          ],
        },
        {
          type: "category",
          label: "Privacy",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/android/privacy/overview",
              label: "Overview",
            },
            { type: "doc", id: "sdk/android/privacy/video", label: "Video" },
            {
              type: "doc",
              id: "sdk/android/privacy/logs",
              label: "Console logs",
            },
            {
              type: "doc",
              id: "sdk/android/privacy/network",
              label: "Network",
            },
            {
              type: "doc",
              id: "sdk/android/privacy/breadcrumbs",
              label: "Breadcrumbs",
            },
            {
              type: "doc",
              id: "sdk/android/privacy/report",
              label: "Report",
            },
            {
              type: "doc",
              id: "sdk/android/privacy/cleanup",
              label: "Cleanup",
            },
          ],
        },
        { type: "doc", id: "sdk/android/feedback", label: "Feedback" },
        { type: "doc", id: "sdk/android/notification-relay", label: "Notification relay" },
        { type: "doc", id: "sdk/android/appearance", label: "Appearance" },
        {
          type: "doc",
          id: "sdk/android/lifecycle",
          label: "Lifecycle events",
        },
        {
          type: "category",
          label: "Issue detection",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/android/issue-detection/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/android/issue-detection/crashes",
              label: "Crashes",
            },
            {
              type: "doc",
              id: "sdk/android/issue-detection/native-crashes",
              label: "Native crashes (NDK)",
            },
            {
              type: "doc",
              id: "sdk/android/issue-detection/hangs",
              label: "Hangs",
            },
            {
              type: "doc",
              id: "sdk/android/issue-detection/exits",
              label: "Abnormal exits",
            },
            {
              type: "doc",
              id: "sdk/android/issue-detection/main-thread-misuse",
              label: "Main-thread misuse",
            },
            {
              type: "doc",
              id: "sdk/android/issue-detection/http-errors",
              label: "HTTP errors",
            },
            {
              type: "doc",
              id: "sdk/android/issue-detection/anomaly",
              label: "Anomaly",
            },
            {
              type: "doc",
              id: "sdk/android/issue-detection/frustration",
              label: "Frustration",
            },
            {
              type: "doc",
              id: "sdk/android/issue-detection/leaks",
              label: "Memory & thread leaks",
            },
          ],
        },
        {
          type: "doc",
          id: "sdk/android/performance",
          label: "Performance monitoring",
        },
        {
          type: "category",
          label: "Extensibility",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/android/extensibility/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/android/extensibility/bugsee-extensions",
              label: "Bugsee extensions",
            },
            {
              type: "doc",
              id: "sdk/android/extensibility/custom-extensions",
              label: "Custom extensions",
            },
            {
              type: "doc",
              id: "sdk/android/extensibility/compose",
              label: "Jetpack Compose",
            },
          ],
        },
        {
          type: "category",
          label: "Gradle plugin",
          collapsed: true,
          link: { type: "doc", id: "sdk/android/gradle-plugin/overview" },
          items: [
            {
              type: "doc",
              id: "sdk/android/gradle-plugin/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/android/gradle-plugin/configuration",
              label: "Configuration",
            },
            {
              type: "doc",
              id: "sdk/android/gradle-plugin/auto-load",
              label: "Auto-load & extensions",
            },
            {
              type: "doc",
              id: "sdk/android/gradle-plugin/instrumentation",
              label: "Instrumentation",
            },
            {
              type: "doc",
              id: "sdk/android/gradle-plugin/builds-upload",
              label: "Builds & uploads",
            },
            {
              type: "doc",
              id: "sdk/android/gradle-plugin/requirements",
              label: "Requirements & compatibility",
            },
            {
              type: "doc",
              id: "sdk/android/gradle-plugin/releases",
              label: "Releases",
            },
          ],
        },
        {
          type: "category",
          label: "Builds",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/android/builds/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/android/builds/timings",
              label: "Timings",
            },
            {
              type: "doc",
              id: "sdk/android/builds/dependencies",
              label: "Dependencies",
            },
            {
              type: "doc",
              id: "sdk/android/builds/vulnerabilities",
              label: "Vulnerabilities",
            },
            {
              type: "doc",
              id: "sdk/android/build-size-analysis",
              label: "Size analysis",
            },
          ],
        },
        {
          type: "doc",
          id: "sdk/android/startup-overhead",
          label: "App launch overhead",
        },
        {
          type: "doc",
          id: "sdk/android/release-notes",
          label: "Release notes",
        },
        { type: "doc", id: "sdk/android/faq", label: "FAQ" },
        {
          type: "doc",
          id: "sdk/android/migration",
          label: "Migrating from 6.x",
        },
        {
          type: "category",
          label: "Previous versions",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/android/v6/installation",
              label: "Installation",
            },
            {
              type: "doc",
              id: "sdk/android/v6/maven-installation",
              label: "Maven Installation",
            },
            {
              type: "doc",
              id: "sdk/android/v6/configuration",
              label: "Configuration",
            },
            {
              type: "doc",
              id: "sdk/android/v6/manual",
              label: "Manual invocation",
            },
            { type: "doc", id: "sdk/android/v6/custom", label: "Custom data" },
            {
              type: "doc",
              id: "sdk/android/v6/network",
              label: "Network events",
            },
            { type: "doc", id: "sdk/android/v6/logs", label: "Console logs" },
            {
              type: "category",
              label: "Privacy",
              collapsed: true,
              items: [
                {
                  type: "doc",
                  id: "sdk/android/v6/privacy/overview",
                  label: "Overview",
                },
                {
                  type: "doc",
                  id: "sdk/android/v6/privacy/video",
                  label: "Video",
                },
                {
                  type: "doc",
                  id: "sdk/android/v6/privacy/logs",
                  label: "Console logs",
                },
                {
                  type: "doc",
                  id: "sdk/android/v6/privacy/network",
                  label: "Network",
                },
                {
                  type: "doc",
                  id: "sdk/android/v6/privacy/report",
                  label: "Report",
                },
                {
                  type: "doc",
                  id: "sdk/android/v6/privacy/cleanup",
                  label: "Cleanup",
                },
              ],
            },
            { type: "doc", id: "sdk/android/v6/feedback", label: "Feedback" },
            {
              type: "doc",
              id: "sdk/android/v6/appearance",
              label: "Appearance",
            },
            {
              type: "doc",
              id: "sdk/android/v6/lifecycle",
              label: "Lifecycle events",
            },
            {
              type: "doc",
              id: "sdk/android/v6/crashes",
              label: "Crash reports",
            },
            {
              type: "doc",
              id: "sdk/android/v6/gradle-plugin",
              label: "Gradle plugin",
            },
            {
              type: "doc",
              id: "sdk/android/v6/gradle-plugin-releases",
              label: "Gradle plugin releases",
            },
            {
              type: "doc",
              id: "sdk/android/v6/release-notes",
              label: "Release notes",
            },
            { type: "doc", id: "sdk/android/v6/faq", label: "FAQ" },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Cordova SDK",
      collapsed: true,
      items: [
        { type: "doc", id: "sdk/cordova/installation", label: "Installation" },
        {
          type: "doc",
          id: "sdk/cordova/configuration",
          label: "Configuration",
        },
        { type: "doc", id: "sdk/cordova/manual", label: "Manual invocation" },
        { type: "doc", id: "sdk/cordova/custom", label: "Custom data" },
        { type: "doc", id: "sdk/cordova/logs", label: "Console logs" },
        {
          type: "category",
          label: "Privacy",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/cordova/privacy/overview",
              label: "Overview",
            },
            { type: "doc", id: "sdk/cordova/privacy/video", label: "Video" },
            {
              type: "doc",
              id: "sdk/cordova/privacy/network",
              label: "Network",
            },
            {
              type: "doc",
              id: "sdk/cordova/privacy/logs",
              label: "Console logs",
            },
          ],
        },
        { type: "doc", id: "sdk/cordova/feedback", label: "Feedback" },
        {
          type: "doc",
          id: "sdk/cordova/release-notes",
          label: "Release notes",
        },
      ],
    },
    {
      type: "category",
      label: "React Native SDK",
      collapsed: true,
      items: [
        {
          type: "link",
          label: "Stable release (6.x) docs",
          href: "/sdk/react_native/v6/installation",
        },
        {
          type: "doc",
          id: "sdk/react_native/overview",
          label: "Overview",
        },
        {
          type: "category",
          label: "Installation & Invocation",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/react_native/installation",
              label: "Installation",
            },
            {
              type: "doc",
              id: "sdk/react_native/expo",
              label: "Expo",
            },
          ],
        },
        {
          type: "doc",
          id: "sdk/react_native/configuration",
          label: "Configuration",
        },
        {
          type: "doc",
          id: "sdk/react_native/lifecycle",
          label: "Lifecycle & status",
        },
        {
          type: "category",
          label: "Manual reporting",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/react_native/manual/bug-reporting",
              label: "Bug reporting",
            },
            {
              type: "doc",
              id: "sdk/react_native/manual/crash-error-reporting",
              label: "Crash & error reporting",
            },
            {
              type: "doc",
              id: "sdk/react_native/error-boundary",
              label: "Error boundary",
            },
          ],
        },
        {
          type: "doc",
          id: "sdk/react_native/report-handler",
          label: "Report handler",
        },
        {
          type: "category",
          label: "Data capture",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/react_native/network",
              label: "Network events",
            },
            {
              type: "doc",
              id: "sdk/react_native/logs",
              label: "Console logs",
            },
            {
              type: "doc",
              id: "sdk/react_native/breadcrumbs",
              label: "Breadcrumbs",
            },
            {
              type: "doc",
              id: "sdk/react_native/events-and-traces",
              label: "Custom events & traces",
            },
            {
              type: "doc",
              id: "sdk/react_native/user-session-data",
              label: "User & session data",
            },
          ],
        },
        {
          type: "category",
          label: "Privacy",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/react_native/privacy/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/react_native/privacy/video",
              label: "Video",
            },
            {
              type: "doc",
              id: "sdk/react_native/privacy/logs",
              label: "Console logs",
            },
            {
              type: "doc",
              id: "sdk/react_native/privacy/network",
              label: "Network",
            },
            {
              type: "doc",
              id: "sdk/react_native/privacy/breadcrumbs",
              label: "Breadcrumbs",
            },
            {
              type: "doc",
              id: "sdk/react_native/privacy/report",
              label: "Report",
            },
            {
              type: "doc",
              id: "sdk/react_native/privacy/cleanup",
              label: "Cleanup",
            },
          ],
        },
        {
          type: "doc",
          id: "sdk/react_native/feedback",
          label: "Feedback",
        },
        {
          type: "doc",
          id: "sdk/react_native/notification-relay",
          label: "Notification relay",
        },
        {
          type: "doc",
          id: "sdk/react_native/appearance",
          label: "Appearance",
        },
        {
          type: "doc",
          id: "sdk/react_native/performance",
          label: "Performance monitoring",
        },
        {
          type: "category",
          label: "Symbolication",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/react_native/symbolication/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/react_native/symbolication/android",
              label: "Android",
            },
            {
              type: "doc",
              id: "sdk/react_native/symbolication/ios",
              label: "iOS",
            },
          ],
        },
        {
          type: "doc",
          id: "sdk/react_native/release-notes",
          label: "Release notes",
        },
        {
          type: "doc",
          id: "sdk/react_native/faq",
          label: "FAQ",
        },
        {
          type: "doc",
          id: "sdk/react_native/migration",
          label: "Migrating from 6.x",
        },
        {
          type: "category",
          label: "Previous versions",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/react_native/v6/installation",
              label: "Installation",
            },
            {
              type: "doc",
              id: "sdk/react_native/v6/configuration",
              label: "Configuration",
            },
            {
              type: "doc",
              id: "sdk/react_native/v6/manual",
              label: "Manual invocation",
            },
            { type: "doc", id: "sdk/react_native/v6/custom", label: "Custom data" },
            { type: "doc", id: "sdk/react_native/v6/logs", label: "Console logs" },
            {
              type: "category",
              label: "Privacy",
              collapsed: true,
              items: [
                {
                  type: "doc",
                  id: "sdk/react_native/v6/privacy/overview",
                  label: "Overview",
                },
                {
                  type: "doc",
                  id: "sdk/react_native/v6/privacy/video",
                  label: "Video",
                },
                {
                  type: "doc",
                  id: "sdk/react_native/v6/privacy/network",
                  label: "Network",
                },
                {
                  type: "doc",
                  id: "sdk/react_native/v6/privacy/logs",
                  label: "Console logs",
                },
              ],
            },
            { type: "doc", id: "sdk/react_native/v6/feedback", label: "Feedback" },
            {
              type: "doc",
              id: "sdk/react_native/v6/network",
              label: "Network capture",
            },
            {
              type: "doc",
              id: "sdk/react_native/v6/lifecycle",
              label: "Lifecycle events",
            },
            { type: "doc", id: "sdk/react_native/v6/crashes", label: "Crash reports" },
            {
              type: "doc",
              id: "sdk/react_native/v6/errorboundary",
              label: "Error boundary",
            },
            {
              type: "doc",
              id: "sdk/react_native/v6/release-notes",
              label: "Release notes",
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "JavaScript SDK (Beta)",
      collapsed: true,
      items: [
        { type: "doc", id: "sdk/javascript/overview", label: "Overview" },
        {
          type: "doc",
          id: "sdk/javascript/installation",
          label: "Installation",
        },
        { type: "doc", id: "sdk/javascript/quick-start", label: "Quick start" },
        {
          type: "category",
          label: "Platforms",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/javascript/platforms/browser",
              label: "Browser",
            },
            {
              type: "doc",
              id: "sdk/javascript/platforms/node",
              label: "Node.js",
            },
            { type: "doc", id: "sdk/javascript/platforms/bun", label: "Bun" },
            {
              type: "doc",
              id: "sdk/javascript/platforms/electron",
              label: "Electron",
            },
            {
              type: "doc",
              id: "sdk/javascript/platforms/cloudflare",
              label: "Cloudflare Workers",
            },
            {
              type: "doc",
              id: "sdk/javascript/platforms/vercel-edge",
              label: "Vercel Edge",
            },
            {
              type: "doc",
              id: "sdk/javascript/platforms/web-workers",
              label: "Web & Service Workers",
            },
          ],
        },
        {
          type: "category",
          label: "Frameworks",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/javascript/frameworks/react",
              label: "React",
            },
            { type: "doc", id: "sdk/javascript/frameworks/vue", label: "Vue" },
            {
              type: "doc",
              id: "sdk/javascript/frameworks/angular",
              label: "Angular",
            },
            {
              type: "doc",
              id: "sdk/javascript/frameworks/svelte",
              label: "Svelte & SvelteKit",
            },
            {
              type: "doc",
              id: "sdk/javascript/frameworks/solid",
              label: "Solid",
            },
            {
              type: "doc",
              id: "sdk/javascript/frameworks/nextjs",
              label: "Next.js",
            },
            {
              type: "doc",
              id: "sdk/javascript/frameworks/nuxt",
              label: "Nuxt",
            },
            {
              type: "doc",
              id: "sdk/javascript/frameworks/remix",
              label: "Remix",
            },
            {
              type: "doc",
              id: "sdk/javascript/frameworks/astro",
              label: "Astro",
            },
{ type: "doc", id: "sdk/javascript/frameworks/component-names", label: "Component names" },
          ],
        },
        {
          type: "category",
          label: "Backend frameworks",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/javascript/backend/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/javascript/backend/express",
              label: "Express",
            },
            {
              type: "doc",
              id: "sdk/javascript/backend/fastify",
              label: "Fastify",
            },
            {
              type: "doc",
              id: "sdk/javascript/backend/nestjs",
              label: "NestJS",
            },
            { type: "doc", id: "sdk/javascript/backend/hono", label: "Hono" },
            { type: "doc", id: "sdk/javascript/backend/koa", label: "Koa" },
            { type: "doc", id: "sdk/javascript/backend/hapi", label: "hapi" },
            {
              type: "doc",
              id: "sdk/javascript/backend/elysia",
              label: "Elysia",
            },
          ],
        },
        {
          type: "doc",
          id: "sdk/javascript/configuration",
          label: "Configuration",
        },
        {
          type: "doc",
          id: "sdk/javascript/lifecycle",
          label: "Lifecycle & status",
        },
        {
          type: "category",
          label: "Manual reporting",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/javascript/manual/bug-reporting",
              label: "Bug reporting",
            },
            {
              type: "doc",
              id: "sdk/javascript/manual/crash-error-reporting",
              label: "Error reporting",
            },
          ],
        },
        {
          type: "doc",
          id: "sdk/javascript/report-handler",
          label: "Report handler",
        },
        {
          type: "category",
          label: "Data capture",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/javascript/network", label: "Network" },
            { type: "doc", id: "sdk/javascript/logs", label: "Console logs" },
            {
              type: "doc",
              id: "sdk/javascript/breadcrumbs",
              label: "Breadcrumbs",
            },
            {
              type: "doc",
              id: "sdk/javascript/events-and-traces",
              label: "Events & traces",
            },
            {
              type: "doc",
              id: "sdk/javascript/user-session-data",
              label: "User & session data",
            },
          ],
        },
        {
          type: "doc",
          id: "sdk/javascript/session-replay",
          label: "Session replay",
        },
        {
          type: "category",
          label: "Privacy",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/javascript/privacy/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/javascript/privacy/replay",
              label: "Replay",
            },
            {
              type: "doc",
              id: "sdk/javascript/privacy/logs",
              label: "Console logs",
            },
            {
              type: "doc",
              id: "sdk/javascript/privacy/network",
              label: "Network",
            },
            {
              type: "doc",
              id: "sdk/javascript/privacy/breadcrumbs",
              label: "Breadcrumbs",
            },
            {
              type: "doc",
              id: "sdk/javascript/privacy/report",
              label: "Report",
            },
            {
              type: "doc",
              id: "sdk/javascript/privacy/cleanup",
              label: "Cleanup",
            },
          ],
        },
        {
          type: "category",
          label: "Issue detection",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/javascript/issue-detection/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/javascript/issue-detection/errors-and-crashes",
              label: "Errors & crashes",
            },
            {
              type: "doc",
              id: "sdk/javascript/issue-detection/hangs",
              label: "Hangs",
            },
            {
              type: "doc",
              id: "sdk/javascript/issue-detection/http-errors",
              label: "HTTP errors",
            },
            {
              type: "doc",
              id: "sdk/javascript/issue-detection/diagnostics",
              label: "Diagnostics",
            },
          ],
        },
        { type: "doc", id: "sdk/javascript/performance", label: "Performance" },
        {
          type: "doc",
          id: "sdk/javascript/opentelemetry",
          label: "OpenTelemetry",
        },
        {
          type: "category",
          label: "Source maps",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/javascript/symbolication/overview",
              label: "Overview",
            },
            {
              type: "doc",
              id: "sdk/javascript/symbolication/bundler-plugins",
              label: "Bundler plugins",
            },
            {
              type: "doc",
              id: "sdk/javascript/symbolication/manual",
              label: "Manual upload",
            },
            {
              type: "doc",
              id: "sdk/javascript/symbolication/environment",
              label: "Environment",
            },
            {
              type: "doc",
              id: "sdk/javascript/symbolication/doctor",
              label: "Source map doctor",
            },
          ],
        },
        { type: "doc", id: "sdk/javascript/packages", label: "Packages" },
        {
          type: "doc",
          id: "sdk/javascript/release-notes",
          label: "Release notes",
        },
        { type: "doc", id: "sdk/javascript/faq", label: "FAQ" },
      ],
    },
    {
      type: "category",
      label: "Unity SDK",
      collapsed: true,
      items: [
        {
          type: "link",
          label: "Stable release (6.x) docs",
          href: "/sdk/unity/v6/installation",
        },
        { type: "doc", id: "sdk/unity/overview", label: "Overview" },
        {
          type: "category",
          label: "Installation & build setup",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/unity/installation", label: "Installation" },
            { type: "doc", id: "sdk/unity/build-setup/android", label: "Android build setup" },
            { type: "doc", id: "sdk/unity/build-setup/ios", label: "iOS build setup" },
          ],
        },
        { type: "doc", id: "sdk/unity/configuration", label: "Configuration" },
        { type: "doc", id: "sdk/unity/lifecycle", label: "Lifecycle & status" },
        {
          type: "category",
          label: "Manual reporting",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/unity/manual/bug-reporting", label: "Bug reporting" },
            { type: "doc", id: "sdk/unity/manual/crash-error-reporting", label: "Crash & error reporting" },
          ],
        },
        { type: "doc", id: "sdk/unity/report-handler", label: "Report handler" },
        {
          type: "category",
          label: "Data capture",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/unity/network", label: "Network events" },
            { type: "doc", id: "sdk/unity/logs", label: "Console logs" },
            { type: "doc", id: "sdk/unity/breadcrumbs", label: "Breadcrumbs" },
            { type: "doc", id: "sdk/unity/events-and-traces", label: "Custom events & traces" },
            { type: "doc", id: "sdk/unity/user-session-data", label: "User & session data" },
            { type: "doc", id: "sdk/unity/view-hierarchy", label: "View hierarchy" },
            { type: "doc", id: "sdk/unity/video-capture", label: "Video capture" },
          ],
        },
        {
          type: "category",
          label: "Privacy",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/unity/privacy/overview", label: "Overview" },
            { type: "doc", id: "sdk/unity/privacy/video", label: "Video" },
            { type: "doc", id: "sdk/unity/privacy/logs", label: "Console logs" },
            { type: "doc", id: "sdk/unity/privacy/network", label: "Network" },
            { type: "doc", id: "sdk/unity/privacy/breadcrumbs", label: "Breadcrumbs" },
            { type: "doc", id: "sdk/unity/privacy/report", label: "Report" },
            { type: "doc", id: "sdk/unity/privacy/cleanup", label: "Cleanup" },
          ],
        },
        { type: "doc", id: "sdk/unity/feedback", label: "Feedback" },
        { type: "doc", id: "sdk/unity/notification-relay", label: "Notification relay" },
        { type: "doc", id: "sdk/unity/appearance", label: "Appearance" },
        { type: "doc", id: "sdk/unity/performance", label: "Performance monitoring" },
        {
          type: "category",
          label: "Issue detection",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/unity/issue-detection/overview", label: "Overview" },
            { type: "doc", id: "sdk/unity/issue-detection/crash-report-extension", label: "Crash Report Extension (iOS)" },
          ],
        },
        {
          type: "category",
          label: "Symbolication",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/unity/symbolication/overview", label: "Overview" },
            { type: "doc", id: "sdk/unity/symbolication/android", label: "Android" },
            { type: "doc", id: "sdk/unity/symbolication/ios", label: "iOS" },
            { type: "doc", id: "sdk/unity/symbolication/managed-code", label: "C# code" },
            { type: "doc", id: "sdk/unity/symbolication/environment-variables", label: "Environment variables" },
          ],
        },
        { type: "doc", id: "sdk/unity/release-notes", label: "Release notes" },
        { type: "doc", id: "sdk/unity/faq", label: "FAQ" },
        { type: "doc", id: "sdk/unity/migration", label: "Migrating from 6.x" },
        {
          type: "category",
          label: "Previous versions",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/unity/v6/installation", label: "Installation" },
            { type: "doc", id: "sdk/unity/v6/configuration", label: "Configuration" },
            { type: "doc", id: "sdk/unity/v6/manual", label: "Manual invocation" },
            { type: "doc", id: "sdk/unity/v6/custom", label: "Custom data" },
            { type: "doc", id: "sdk/unity/v6/logs", label: "Console logs" },
            {
              type: "category",
              label: "Privacy",
              collapsed: true,
              items: [
              { type: "doc", id: "sdk/unity/v6/privacy/overview", label: "Overview" },
              { type: "doc", id: "sdk/unity/v6/privacy/video", label: "Video" },
              { type: "doc", id: "sdk/unity/v6/privacy/logs", label: "Console logs" },
              { type: "doc", id: "sdk/unity/v6/privacy/network", label: "Network" },
              ],
            },
            { type: "doc", id: "sdk/unity/v6/feedback", label: "Feedback" },
            { type: "doc", id: "sdk/unity/v6/appearance", label: "Appearance" },
            { type: "doc", id: "sdk/unity/v6/crashes", label: "Crash reports" },
            { type: "doc", id: "sdk/unity/v6/lifecycle", label: "Lifecycle events" },
            { type: "doc", id: "sdk/unity/v6/release-notes", label: "Release notes" },
            { type: "doc", id: "sdk/unity/v6/versions", label: "Versions" },
          ],
        },
      ],
    },
    {
      type: "category",
      label: ".NET SDK",
      collapsed: true,
      items: [
        { type: "doc", id: "sdk/dotnet/installation", label: "Installation" },
        { type: "doc", id: "sdk/dotnet/configuration", label: "Configuration" },
        { type: "doc", id: "sdk/dotnet/manual", label: "Manual invocation" },
        { type: "doc", id: "sdk/dotnet/custom", label: "Custom data" },
        { type: "doc", id: "sdk/dotnet/logs", label: "Console logs" },
        {
          type: "category",
          label: "Privacy",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/dotnet/privacy/overview",
              label: "Overview",
            },
            { type: "doc", id: "sdk/dotnet/privacy/video", label: "Video" },
            {
              type: "doc",
              id: "sdk/dotnet/privacy/logs",
              label: "Console logs",
            },
            { type: "doc", id: "sdk/dotnet/privacy/network", label: "Network" },
            { type: "doc", id: "sdk/dotnet/privacy/cleanup", label: "Cleanup" },
          ],
        },
        { type: "doc", id: "sdk/dotnet/feedback", label: "Feedback" },
        { type: "doc", id: "sdk/dotnet/appearance", label: "Appearance" },
        { type: "doc", id: "sdk/dotnet/network", label: "Network capture" },
        { type: "doc", id: "sdk/dotnet/lifecycle", label: "Lifecycle events" },
        {
          type: "doc",
          id: "sdk/dotnet/symbolication",
          label: "Crash symbolication",
        },
        { type: "doc", id: "sdk/dotnet/release-notes", label: "Release notes" },
      ],
    },
    {
      type: "category",
      label: "Flutter SDK",
      collapsed: true,
      items: [
        {
          type: "link",
          label: "Stable release (9.x) docs",
          href: "/sdk/flutter/v9/installation",
        },
        { type: "doc", id: "sdk/flutter/overview", label: "Overview" },
        { type: "doc", id: "sdk/flutter/installation", label: "Installation" },
        { type: "doc", id: "sdk/flutter/configuration", label: "Configuration" },
        { type: "doc", id: "sdk/flutter/lifecycle", label: "Lifecycle & status" },
        {
          type: "category",
          label: "Manual reporting",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/flutter/manual/bug-reporting", label: "Bug reporting" },
            { type: "doc", id: "sdk/flutter/manual/crash-error-reporting", label: "Crash & error reporting" },
          ],
        },
        { type: "doc", id: "sdk/flutter/dart-errors", label: "Dart errors" },
        { type: "doc", id: "sdk/flutter/report-handler", label: "Report handler" },
        {
          type: "category",
          label: "Data",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/flutter/network", label: "Network capture" },
            { type: "doc", id: "sdk/flutter/logs", label: "Console logs" },
            { type: "doc", id: "sdk/flutter/events-and-traces", label: "Custom events & traces" },
            { type: "doc", id: "sdk/flutter/user-session-data", label: "User & session data" },
            { type: "doc", id: "sdk/flutter/view-hierarchy", label: "View hierarchy" },
          ],
        },
        {
          type: "category",
          label: "Privacy",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/flutter/privacy/overview", label: "Overview" },
            { type: "doc", id: "sdk/flutter/privacy/video", label: "Video" },
            { type: "doc", id: "sdk/flutter/privacy/logs", label: "Console logs" },
            { type: "doc", id: "sdk/flutter/privacy/network", label: "Network" },
          ],
        },
        { type: "doc", id: "sdk/flutter/feedback", label: "Feedback" },
        {
          type: "category",
          label: "Crash symbolication",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/flutter/symbolication/overview", label: "Overview" },
            { type: "doc", id: "sdk/flutter/symbolication/android", label: "Android" },
            { type: "doc", id: "sdk/flutter/symbolication/ios", label: "iOS" },
            { type: "doc", id: "sdk/flutter/symbolication/dart", label: "Dart" },
          ],
        },
        { type: "doc", id: "sdk/flutter/release-notes", label: "Release notes" },
        { type: "doc", id: "sdk/flutter/faq", label: "FAQ" },
        { type: "doc", id: "sdk/flutter/migration", label: "Migrating from 9.x" },
        {
          type: "category",
          label: "Previous versions (9.x)",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/flutter/v9/installation", label: "Installation" },
            {
              type: "doc",
              id: "sdk/flutter/v9/configuration",
              label: "Configuration",
            },
            { type: "doc", id: "sdk/flutter/v9/manual", label: "Manual invocation" },
            { type: "doc", id: "sdk/flutter/v9/custom", label: "Custom data" },
            { type: "doc", id: "sdk/flutter/v9/logs", label: "Console logs" },
            {
              type: "category",
              label: "Privacy",
              collapsed: true,
              items: [
                {
                  type: "doc",
                  id: "sdk/flutter/v9/privacy/overview",
                  label: "Overview",
                },
                { type: "doc", id: "sdk/flutter/v9/privacy/video", label: "Video" },
                {
                  type: "doc",
                  id: "sdk/flutter/v9/privacy/logs",
                  label: "Console logs",
                },
                {
                  type: "doc",
                  id: "sdk/flutter/v9/privacy/network",
                  label: "Network",
                },
              ],
            },
            { type: "doc", id: "sdk/flutter/v9/feedback", label: "Feedback" },
            { type: "doc", id: "sdk/flutter/v9/appearance", label: "Appearance" },
            { type: "doc", id: "sdk/flutter/v9/network", label: "Network capture" },
            { type: "doc", id: "sdk/flutter/v9/lifecycle", label: "Lifecycle events" },
            {
              type: "doc",
              id: "sdk/flutter/v9/symbolication",
              label: "Crash symbolication",
            },
            {
              type: "doc",
              id: "sdk/flutter/v9/release-notes",
              label: "Release notes",
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "KMP SDK (Beta)",
      collapsed: true,
      items: [
        { type: "doc", id: "sdk/kmp/installation", label: "Installation" },
        { type: "doc", id: "sdk/kmp/configuration", label: "Configuration" },
        { type: "doc", id: "sdk/kmp/manual", label: "Manual invocation" },
        { type: "doc", id: "sdk/kmp/custom", label: "Custom data" },
        { type: "doc", id: "sdk/kmp/logs", label: "Console logs" },
        { type: "doc", id: "sdk/kmp/view-hierarchy", label: "View hierarchy" },
        {
          type: "category",
          label: "Privacy",
          collapsed: true,
          items: [
            { type: "doc", id: "sdk/kmp/privacy/overview", label: "Overview" },
            { type: "doc", id: "sdk/kmp/privacy/video", label: "Video" },
            { type: "doc", id: "sdk/kmp/privacy/logs", label: "Console logs" },
            { type: "doc", id: "sdk/kmp/privacy/network", label: "Network" },
          ],
        },
        { type: "doc", id: "sdk/kmp/feedback", label: "Feedback" },
        { type: "doc", id: "sdk/kmp/appearance", label: "Appearance" },
        { type: "doc", id: "sdk/kmp/network", label: "Network capture" },
        { type: "doc", id: "sdk/kmp/lifecycle", label: "Lifecycle events" },
        { type: "doc", id: "sdk/kmp/debug-symbols", label: "Debug symbols" },
        { type: "doc", id: "sdk/kmp/release-notes", label: "Release notes" },
        { type: "doc", id: "sdk/kmp/migration", label: "Migration from 0.1.x" },
      ],
    },
    {
      type: "category",
      label: "Xamarin SDK (Deprecated)",
      collapsed: true,
      items: [
        { type: "doc", id: "sdk/xamarin/installation", label: "Installation" },
        {
          type: "doc",
          id: "sdk/xamarin/configuration",
          label: "Configuration",
        },
        { type: "doc", id: "sdk/xamarin/manual", label: "Manual invocation" },
        { type: "doc", id: "sdk/xamarin/custom", label: "Custom data" },
        { type: "doc", id: "sdk/xamarin/logs", label: "Console logs" },
        {
          type: "category",
          label: "Privacy",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "sdk/xamarin/privacy/overview",
              label: "Overview",
            },
            { type: "doc", id: "sdk/xamarin/privacy/video", label: "Video" },
            {
              type: "doc",
              id: "sdk/xamarin/privacy/logs",
              label: "Console logs",
            },
            {
              type: "doc",
              id: "sdk/xamarin/privacy/network",
              label: "Network",
            },
          ],
        },
        { type: "doc", id: "sdk/xamarin/feedback", label: "Feedback" },
        { type: "doc", id: "sdk/xamarin/appearance", label: "Appearance" },
        { type: "doc", id: "sdk/xamarin/network", label: "Network capture" },
        { type: "doc", id: "sdk/xamarin/lifecycle", label: "Lifecycle events" },
        {
          type: "doc",
          id: "sdk/xamarin/symbolication",
          label: "Crash symbolication",
        },
        {
          type: "doc",
          id: "sdk/xamarin/release-notes",
          label: "Release notes",
        },
      ],
    },

    { type: "html", value: "AI", className: "sidebar-section" },
    {
      type: "category",
      label: "Bugsee for AI",
      collapsed: true,
      items: [
        { type: "doc", id: "ai/index", label: "Overview" },
        {
          type: "category",
          label: "Plugins",
          collapsed: true,
          items: [
            { type: "doc", id: "ai/plugins/index", label: "Overview" },
            { type: "doc", id: "ai/plugins/claude-code", label: "Claude Code" },
            { type: "doc", id: "ai/plugins/codex", label: "Codex" },
            {
              type: "doc",
              id: "ai/plugins/other-agents",
              label: "Other agents",
            },
          ],
        },
        { type: "doc", id: "ai/agent-skills/index", label: "Agent Skills" },
        {
          type: "category",
          label: "MCP",
          collapsed: true,
          items: [
            { type: "doc", id: "mcp/index", label: "Overview" },
            { type: "doc", id: "mcp/configuration", label: "Configuration" },
            { type: "doc", id: "mcp/usage", label: "Usage" },
            { type: "doc", id: "mcp/security", label: "Security" },
          ],
        },
      ],
    },

    {
      type: "html",
      value: "Dashboard & Integrations",
      className: "sidebar-section",
    },
    {
      type: "category",
      label: "Dashboard",
      collapsed: true,
      items: [
        { type: "doc", id: "dashboard/search", label: "Search" },
        {
          type: "doc",
          id: "dashboard/release-health",
          label: "Release health",
        },
        { type: "doc", id: "dashboard/ai-insights", label: "AI Insights" },
        {
          type: "category",
          label: "Accounts",
          collapsed: true,
          items: [
            { type: "doc", id: "dashboard/accounts/2fa", label: "2FA" },
            {
              type: "category",
              label: "SSO",
              collapsed: true,
              items: [
                {
                  type: "doc",
                  id: "dashboard/accounts/sso/index",
                  label: "Overview",
                },
                {
                  type: "category",
                  label: "Instructions",
                  collapsed: true,
                  items: [
                    {
                      type: "doc",
                      id: "dashboard/accounts/sso/instructions/config-aws",
                      label: "SSO in AWS",
                    },
                    {
                      type: "doc",
                      id: "dashboard/accounts/sso/instructions/config-azure",
                      label: "SSO in Azure",
                    },
                    {
                      type: "doc",
                      id: "dashboard/accounts/sso/instructions/config-gsuite",
                      label: "SSO in Google Workspace",
                    },
                    {
                      type: "doc",
                      id: "dashboard/accounts/sso/instructions/config-jumpcloud",
                      label: "SSO in JumpCloud",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Integrations",
      collapsed: true,
      items: [
        { type: "doc", id: "integrations/index", label: "Overview" },
        { type: "doc", id: "integrations/auth", label: "Authentication" },
        {
          type: "doc",
          id: "integrations/configuration",
          label: "Configuration",
        },
        {
          type: "category",
          label: "Providers",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "integrations/providers/aha/index",
              label: "Aha!",
            },
            {
              type: "doc",
              id: "integrations/providers/asana/index",
              label: "Asana",
            },
            {
              type: "doc",
              id: "integrations/providers/azure_devops/index",
              label: "Azure DevOps",
            },
            {
              type: "doc",
              id: "integrations/providers/basecamp/index",
              label: "Basecamp",
            },
            {
              type: "doc",
              id: "integrations/providers/bugherd/index",
              label: "BugHerd",
            },
            {
              type: "doc",
              id: "integrations/providers/bugzilla/index",
              label: "Bugzilla",
            },
            {
              type: "doc",
              id: "integrations/providers/clickup/index",
              label: "ClickUp",
            },
            {
              type: "doc",
              id: "integrations/providers/datadog/index",
              label: "Datadog",
            },
            {
              type: "doc",
              id: "integrations/providers/freshdesk/index",
              label: "Freshdesk",
            },
            {
              type: "doc",
              id: "integrations/providers/github/index",
              label: "GitHub",
            },
            {
              type: "doc",
              id: "integrations/providers/gitlab/index",
              label: "GitLab",
            },

            {
              type: "doc",
              id: "integrations/providers/hubspot/index",
              label: "HubSpot",
            },
            {
              type: "doc",
              id: "integrations/providers/itop/index",
              label: "iTop",
            },
            {
              type: "doc",
              id: "integrations/providers/jira/index",
              label: "Jira",
            },
            {
              type: "doc",
              id: "integrations/providers/linear/index",
              label: "Linear",
            },
            {
              type: "doc",
              id: "integrations/providers/mantisbt/index",
              label: "MantisBT",
            },
            {
              type: "doc",
              id: "integrations/providers/monday/index",
              label: "monday.com",
            },
            {
              type: "doc",
              id: "integrations/providers/microsoft_teams/index",
              label: "Microsoft Teams",
            },
            {
              type: "doc",
              id: "integrations/providers/notion/index",
              label: "Notion",
            },
            {
              type: "doc",
              id: "integrations/providers/nozbe/index",
              label: "Nozbe",
            },
            {
              type: "doc",
              id: "integrations/providers/odoo/index",
              label: "Odoo",
            },
            {
              type: "doc",
              id: "integrations/providers/redmine/index",
              label: "Redmine",
            },
            {
              type: "doc",
              id: "integrations/providers/shortcut/index",
              label: "Shortcut",
            },
            {
              type: "doc",
              id: "integrations/providers/slack/index",
              label: "Slack",
            },
            {
              type: "doc",
              id: "integrations/providers/splunk/index",
              label: "Splunk",
            },
            {
              type: "doc",
              id: "integrations/providers/targetprocess/index",
              label: "TargetProcess",
            },
            {
              type: "doc",
              id: "integrations/providers/teamwork_projects/index",
              label: "Teamwork Projects",
            },
            {
              type: "doc",
              id: "integrations/providers/trello/index",
              label: "Trello",
            },
            {
              type: "doc",
              id: "integrations/providers/vsts/index",
              label: "VSTS",
            },
            {
              type: "doc",
              id: "integrations/providers/wrike/index",
              label: "Wrike",
            },
            {
              type: "doc",
              id: "integrations/providers/youtrack/index",
              label: "YouTrack",
            },
            {
              type: "doc",
              id: "integrations/providers/zendesk/index",
              label: "Zendesk",
            },
            {
              type: "doc",
              id: "integrations/providers/zoho_desk/index",
              label: "Zoho Desk",
            },
            {
              type: "doc",
              id: "integrations/providers/zoho_projects/index",
              label: "Zoho Projects",
            },
          ],
        },
        {
          type: "category",
          label: "Custom recipes",
          collapsed: true,
          items: [
            {
              type: "doc",
              id: "integrations/recipes/recipes",
              label: "Overview",
            },
            {
              type: "doc",
              id: "integrations/recipes/recipes_issues",
              label: "Issue-based",
            },
            {
              type: "doc",
              id: "integrations/recipes/recipes_notifications",
              label: "Event-based",
            },
            {
              type: "doc",
              id: "integrations/recipes/testing",
              label: "Testing recipes",
            },
          ],
        },
      ],
    },
    {
      type: "category",
      label: "Webhooks",
      collapsed: true,
      items: [
        { type: "doc", id: "webhooks/index", label: "Overview" },
        { type: "doc", id: "webhooks/configuration", label: "Configuration" },
        { type: "doc", id: "webhooks/events", label: "Events" },
      ],
    },
    { type: "html", value: "Tools", className: "sidebar-section" },
    {
      type: "category",
      label: "Bugsee CLI",
      collapsed: true,
      items: [
        { type: "doc", id: "cli/index", label: "Overview" },
        { type: "doc", id: "cli/installation", label: "Installation" },
        { type: "doc", id: "cli/configuration", label: "Configuration" },
        {
          type: "doc",
          id: "cli/debug-files",
          label: "Debug information files",
        },
        { type: "doc", id: "cli/sourcemaps", label: "Source maps" },
        { type: "doc", id: "cli/builds", label: "Builds & artefacts" },
        { type: "doc", id: "cli/xcode", label: "iOS build publishing" },
        { type: "doc", id: "cli/metadata", label: "Build metadata resolvers" },
        { type: "doc", id: "cli/update", label: "Updating the CLI" },
        { type: "doc", id: "cli/exit-codes", label: "Exit codes & telemetry" },
        { type: "doc", id: "cli/commands", label: "Command reference" },
        { type: "doc", id: "cli/release-notes", label: "Release notes" },
      ],
    },
    { type: "doc", id: "tools/sourcemaps", label: "Source maps" },
  ],
};

export default sidebars;
