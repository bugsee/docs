import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// Wrapper SDKs share one layout: an installation page and a privacy section.
const wrapperSdks = ['cordova', 'dotnet', 'flutter', 'kmp', 'react_native', 'xamarin'];

// Release identity for the Bugsee SDK: the commit being built in CI, 'local' otherwise.
const release = process.env.GITHUB_SHA?.slice(0, 7) ?? 'local';

const config: Config = {
  title: 'Bugsee',
  tagline: 'Documentation',
  favicon: 'img/favicon.svg',

  future: {
    v4: true,
  },

  url: 'https://docs.bugsee.com',
  baseUrl: '/',
  trailingSlash: true,

  // Fail the build (and the PR check) on a dead internal link or #anchor instead of warning:
  // with 'warn' a broken /sdk/... link reached production unnoticed. Old URLs that must keep working
  // belong in the client-redirects list below, not in content.
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    format: 'detect',
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  headTags: [
    // Read by the Bugsee SDK (see src/clientModules/bugseeSdk.js). Without it every report would show
    // version 0.0.0.
    { tagName: 'meta', attributes: { name: 'bugsee:app-version', content: release } },
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://app.bugsee.com' } },
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
    { tagName: 'link', attributes: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' } },
    { tagName: 'link', attributes: { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Inter:wght@400;500&display=swap' } },
    { tagName: 'meta', attributes: { name: 'google-site-verification', content: 'pSQYyObzOo2o2ch9t0rRUGMYzIsh7AfP50AK0PRVw5Q' } },
  ],

  customFields: {
    // App token for the Bugsee SDK (src/clientModules/bugseeSdk.js). CI sets it from a repository
    // secret; without it the SDK does not start.
    bugseeAppToken: process.env.BUGSEE_APP_TOKEN,
  },

  clientModules: [
    './src/clientModules/sessionSync.js',
    './src/clientModules/tokenReplacer.js',
    './src/clientModules/mobileTable.js',
    './src/clientModules/supportChat.js',
    './src/clientModules/chatLink.js',
    './src/clientModules/aiPageActions.js',
    './src/clientModules/bugseeSdk.js',
  ],

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        docsRouteBasePath: '/',
        indexBlog: false,
      },
    ],
  ],

  plugins: [
    ['./src/plugins/bugseeSourceMaps.js', { release }],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          // Section roots have no page of their own; send them to the first page.
          { from: '/sdk/ios', to: '/sdk/ios/overview/' },
          { from: '/sdk/ios/builds', to: '/sdk/ios/builds/overview/' },
          { from: '/sdk/ios/manual', to: '/sdk/ios/manual/bug-reporting/' },
          { from: '/sdk/ios/privacy', to: '/sdk/ios/privacy/overview/' },
          { from: '/sdk/ios/v6', to: '/sdk/ios/v6/installation/' },
          { from: '/sdk/ios/v6/privacy', to: '/sdk/ios/v6/privacy/overview/' },
          { from: '/sdk/android', to: '/sdk/android/overview/' },
          { from: '/sdk/android/manual', to: '/sdk/android/manual/bug-reporting/' },
          { from: '/sdk/android/privacy', to: '/sdk/android/privacy/overview/' },
          { from: '/sdk/android/v6', to: '/sdk/android/v6/installation/' },
          { from: '/sdk/android/v6/privacy', to: '/sdk/android/v6/privacy/overview/' },
          { from: '/sdk/javascript', to: '/sdk/javascript/overview/' },
          { from: '/sdk/javascript/privacy', to: '/sdk/javascript/privacy/overview/' },
          ...wrapperSdks.flatMap((sdk) => [
            { from: `/sdk/${sdk}`, to: `/sdk/${sdk}/installation/` },
            { from: `/sdk/${sdk}/privacy`, to: `/sdk/${sdk}/privacy/overview/` },
          ]),
          // Hyphenated spelling of the React Native section root (deep pages are covered by createRedirects).
          { from: '/sdk/react-native', to: '/sdk/react_native/installation/' },
          { from: '/sdk/react-native/privacy', to: '/sdk/react_native/privacy/overview/' },
          // Android pages that were split or renamed.
          { from: '/sdk/android/custom', to: '/sdk/android/events-and-traces/' },
          { from: '/sdk/android/crashes', to: '/sdk/android/issue-detection/crashes/' },
          { from: '/sdk/android/gradle-plugin-releases', to: '/sdk/android/gradle-plugin/releases/' },
          { from: '/sdk/android/v7', to: '/sdk/android/overview/' },
          { from: '/sdk/android/v7/privacy', to: '/sdk/android/privacy/overview/' },
          { from: '/sdk/android/v7/custom', to: '/sdk/android/events-and-traces/' },
          { from: '/sdk/android/v7/crashes', to: '/sdk/android/issue-detection/crashes/' },
          { from: '/sdk/android/v7/detection', to: '/sdk/android/issue-detection/' },
          { from: '/sdk/android/v7/extensions', to: '/sdk/android/extensibility/bugsee-extensions/' },
          { from: '/sdk/android/v7/manual', to: '/sdk/android/manual/bug-reporting/' },
          // iOS pages that were split or renamed in 7.x.
          { from: '/sdk/ios/custom', to: '/sdk/ios/user-session-data/' },
          { from: '/sdk/ios/app-kills', to: '/sdk/ios/issue-detection/exits/' },
          { from: '/sdk/ios/v7', to: '/sdk/ios/overview/' },
          { from: '/sdk/ios/v7/privacy', to: '/sdk/ios/privacy/overview/' },
          // React Native 6.x pages moved under /sdk/react_native/v6/; old routes with no 7.x page keep their 6.x content.
          { from: '/sdk/react_native/custom', to: '/sdk/react_native/v6/custom/' },
          { from: '/sdk/react_native/crashes', to: '/sdk/react_native/v6/crashes/' },
          { from: '/sdk/react_native/errorboundary', to: '/sdk/react_native/v6/errorboundary/' },
          { from: '/sdk/react_native/manual', to: '/sdk/react_native/v6/manual/' },
          // The hyphenated spelling is generated only for pages that exist, so the retired routes need it explicitly.
          { from: '/sdk/react-native/custom', to: '/sdk/react_native/v6/custom/' },
          { from: '/sdk/react-native/crashes', to: '/sdk/react_native/v6/crashes/' },
          { from: '/sdk/react-native/errorboundary', to: '/sdk/react_native/v6/errorboundary/' },
          { from: '/sdk/react-native/manual', to: '/sdk/react_native/v6/manual/' },
          { from: '/sdk/react-native/v6', to: '/sdk/react_native/v6/installation/' },
          { from: '/sdk/react-native/v6/privacy', to: '/sdk/react_native/v6/privacy/overview/' },
          { from: '/sdk/react_native/v6', to: '/sdk/react_native/v6/installation/' },
          { from: '/sdk/react_native/v6/privacy', to: '/sdk/react_native/v6/privacy/overview/' },
          // Flutter 9.x pages moved under /sdk/flutter/v9/; routes not carried over 1:1 go to the stable 9.x page.
          { from: '/sdk/flutter/v9', to: '/sdk/flutter/v9/installation/' },
          { from: '/sdk/flutter/v9/privacy', to: '/sdk/flutter/v9/privacy/overview/' },
          { from: '/sdk/flutter/appearance', to: '/sdk/flutter/v9/appearance/' },
          { from: '/sdk/flutter/custom', to: '/sdk/flutter/v9/custom/' },
          { from: '/sdk/flutter/manual', to: '/sdk/flutter/v9/manual/' },
          { from: '/sdk/flutter/symbolication', to: '/sdk/flutter/v9/symbolication/' },
          // 6.x moved under /sdk/unity/v6/. The bare Unity routes stay on 6.x until 7.x is GA.
          { from: '/sdk/unity', to: '/sdk/unity/v6/installation/' },
          { from: '/sdk/unity/privacy', to: '/sdk/unity/v6/privacy/overview/' },
          { from: '/sdk/unity/v6', to: '/sdk/unity/v6/installation/' },
          { from: '/sdk/unity/v6/privacy', to: '/sdk/unity/v6/privacy/overview/' },
          // Unity 6.x routes with no 7.x page at the same address keep their 6.x content during the beta.
          { from: '/sdk/unity/manual', to: '/sdk/unity/v6/manual/' },
          { from: '/sdk/unity/custom', to: '/sdk/unity/v6/custom/' },
          { from: '/sdk/unity/crashes', to: '/sdk/unity/v6/crashes/' },
          { from: '/sdk/unity/versions', to: '/sdk/unity/v6/versions/' },
        ],
        // Android 7.x and iOS 7.x lived under /sdk/<platform>/v7/ until they became the
        // default; every current Android and iOS page keeps answering at its old v7 address.
        //
        // The React Native docs live under /sdk/react_native/; the hyphenated spelling is
        // what people (and the other platform URLs) naturally try.
        createRedirects(existingPath: string) {
          if (existingPath.startsWith('/sdk/android/') && !existingPath.startsWith('/sdk/android/v6/')) {
            return existingPath.replace('/sdk/android/', '/sdk/android/v7/');
          }
          if (existingPath.startsWith('/sdk/ios/') && !existingPath.startsWith('/sdk/ios/v6/')) {
            return existingPath.replace('/sdk/ios/', '/sdk/ios/v7/');
          }
          if (existingPath.startsWith('/sdk/react_native/')) {
            return existingPath.replace('/sdk/react_native/', '/sdk/react-native/');
          }
          return undefined;
        },
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Docs',
      logo: {
        alt: 'Bugsee Logo',
        src: 'img/bugsee_logo.svg',
        href: '/',
        target: '_self',
      },
      style: 'dark',
      items: [
        { to: '/cli/', label: 'CLI', position: 'left' },
        { href: 'https://bugsee.com/pricing/', label: 'Pricing', position: 'left' },
        { href: 'https://bugsee.com/faq/', label: 'FAQ', position: 'left' },
        { href: 'https://bugsee.com/blog/is-bugsee-any-good/', label: 'Is Bugsee Any Good?', position: 'left' },
        {
          href: 'https://app.bugsee.com/#/login?as=demo',
          label: 'Live demo',
          position: 'right',
        },
        {
          href: 'https://app.bugsee.com/#/signin',
          label: 'Login',
          position: 'right',
        },
        {
          href: 'https://app.bugsee.com/#/signup',
          label: 'Free Sign Up',
          position: 'right',
          className: 'navbar-signup-link',
        },
      ],
    },
    footer: {
      style: 'dark',
      // Content mirrors the footer on bugsee.com. Platform and MCP links point
      // at these docs; everything else points at the marketing site.
      links: [
        {
          title: 'Platforms',
          items: [
            { label: 'iOS SDK', to: '/sdk/ios/installation/' },
            { label: 'Android SDK', to: '/sdk/android/installation/' },
            { label: 'React Native SDK', to: '/sdk/react_native/installation/' },
            { label: 'Flutter SDK', to: '/sdk/flutter/installation/' },
            { label: '.NET / MAUI SDK', to: '/sdk/dotnet/installation/' },
            { label: 'Unity SDK', to: '/sdk/unity/installation/' },
            { label: 'Cordova SDK', to: '/sdk/cordova/installation/' },
            { label: 'Kotlin Multiplatform SDK', to: '/sdk/kmp/installation/' },
            { label: 'JavaScript SDK', to: '/sdk/javascript/installation/' },
          ],
        },
        {
          title: 'Features',
          items: [
            { label: 'Crash reporting', href: 'https://bugsee.com/crash-reporting' },
            { label: 'Error monitoring', href: 'https://bugsee.com/error-monitoring' },
            { label: 'Session replay', href: 'https://bugsee.com/session-replay' },
            { label: 'Network & log tracing', href: 'https://bugsee.com/console-log-tracing' },
            { label: 'AI insights', href: 'https://bugsee.com/ai-insights' },
            { label: 'MCP server', to: '/mcp/' },
          ],
        },
        {
          title: 'Resources',
          items: [
            { label: 'Blog', href: 'https://bugsee.com/blog' },
            { label: 'FAQ', href: 'https://bugsee.com/faq' },
            { label: 'Answers', href: 'https://bugsee.com/answers/' },
          ],
        },
        {
          title: 'Company',
          items: [
            { label: 'About', href: 'https://bugsee.com/about' },
            { label: 'Pricing', href: 'https://bugsee.com/pricing/' },
            {
              // Toggles the chat widget via chatLink.js; the mailto is the no-JS fallback.
              label: 'Support',
              href: 'mailto:support@bugsee.com',
              className: 'bs-toggle-chat',
            },
          ],
        },
      ],
      copyright: `<span>\u00A9 ${new Date().getFullYear()} Bugsee Inc.</span><a href="https://bugsee.com/privacy/">Privacy policy</a><a href="https://bugsee.com/tos/">Terms of service</a>`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'java', 'kotlin', 'swift', 'objectivec', 'csharp', 'dart', 'groovy', 'json', 'yaml', 'ruby', 'xml-doc'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
