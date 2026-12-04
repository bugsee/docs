// Support chat: the Slack-backed live chat widget (the "support-chat" Cloudflare Worker, source in the
// bugsee/support-chat repo). It replaces tawk.to. The widget's round button is the way in; the footer
// "Chat" link opens the same panel (chatLink.js) and sessionSync.js tells it who is signed in.

// The widget file: minified and content-hashed, on our CDN (cached for a year, immutable). The
// bugsee/support-chat repo publishes a new file on every change to the widget (workflow "Publish
// widget to CDN"; the URL and the integrity value are in its run summary). Nothing here changes until
// these two constants are edited together, and rolling back is pointing them at an older file.
const SCRIPT = 'https://cdn.bugsee.com/support-chat/widget.bafb4b099d2297cc.js';
// The browser refuses the file unless it hashes to this, so a replaced file on the CDN never runs here.
const INTEGRITY = 'sha384-yNJp+m3rzGuPyqh05PriqNQheOgm90QL+lUl6F4r2ffUtNF1rdlewNAgNEGHDUVi';

// The widget's backend (WebSocket, uploads). Loaded from the CDN, the widget cannot work out where it
// lives from its own address, so it is always given explicitly.
const SERVICE_URL = 'https://support-chat.bugsee.workers.dev';
// Public Cloudflare Turnstile site key (spam protection for new chats)
const TURNSTILE_SITE_KEY = '0x4AAAAAAGcNyYHz9XlitkBq';

function start() {
  if (typeof window === 'undefined' || window.FreeLiveChat || document.getElementById('support-chat-script')) {
    return;
  }
  window.CHAT_CONFIG = Object.assign({}, window.CHAT_CONFIG, {
    serviceUrl: SERVICE_URL,
    turnstileSiteKey: TURNSTILE_SITE_KEY,
    // Follow the site's own light/dark switch (<html data-theme>), not only the OS setting
    theme: 'page',
    // The documentation is in English. Without this the widget would follow the browser's language.
    language: 'en',
    // One chat across bugsee.com, app.bugsee.com and docs.bugsee.com
    cookieDomain: /(^|\.)bugsee\.com$/.test(location.hostname) ? '.bugsee.com' : '',
  });
  var script = document.createElement('script');
  script.id = 'support-chat-script';
  script.src = SCRIPT;
  script.integrity = INTEGRITY;
  script.crossOrigin = 'anonymous';
  script.async = true;
  document.head.appendChild(script);
}

start();

// The visitor as reported by the Bugsee app (null: nobody is signed in). Safe to call at any time:
// before the widget has started it only updates the snapshot the widget reads when it starts.
export function updateSupportChatVisitor(visitor) {
  if (typeof window === 'undefined') return;
  if (window.FreeLiveChat) {
    if (window.FreeLiveChat.setVisitor) window.FreeLiveChat.setVisitor(visitor);
    return;
  }
  window.CHAT_CONFIG = Object.assign({}, window.CHAT_CONFIG, {visitor: visitor});
}

// Opens the chat panel. Returns false when the widget is not there (blocked, still loading, offline).
export function openSupportChat() {
  if (typeof window === 'undefined' || !window.FreeLiveChat) return false;
  try {
    window.FreeLiveChat.open();
    return true;
  } catch (e) {
    return false;
  }
}
