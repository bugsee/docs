// Bugsee JavaScript SDK, running on the docs site itself (dogfooding): captures errors, logs, network
// and session replay for the visitor's tab so a problem on these pages can be reported and replayed.
//
// Browser only. Docusaurus evaluates client modules during the static build (SSR) too, where there is
// no DOM, so the guard below keeps the SDK out of the build entirely. The SDK is loaded with a dynamic
// import() so it becomes its own async chunk and never delays first paint.
//
// Production builds only: `npm start` serves hot-reloading dev code whose errors and reloads are
// noise, and would pollute the real app's data with local development sessions.
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';
import bugseeApp from '../bugsee-app.json';

// Public client app token (it ships in the browser bundle by design). It is set in bugsee-app.json,
// which src/plugins/bugseeSourceMaps.js also reads: the source maps must go to the same application.
const BUGSEE_APP_TOKEN = bugseeApp.appToken;

// Session replay masks all text and inputs and blocks media by default, which already hides what other
// client modules inject per visitor: the signed-in name / org / avatar (sessionSync.js) and the visitor's
// own app tokens written into code blocks (tokenReplacer.js). The profile element is also BLOCKED outright,
// so it never reaches a recording even if masking defaults change. Code blocks stay masked, not blocked,
// so a replay still shows which snippet was on screen.
const BUGSEE_OPTIONS = { replay: { blockSelector: '.navbar-user-profile' } };

if (ExecutionEnvironment.canUseDOM && process.env.NODE_ENV === 'production') {
  import('@bugsee/bugsee')
    .then(({ launch }) => launch(BUGSEE_APP_TOKEN, BUGSEE_OPTIONS))
    .catch((error) => {
      // Monitoring must never break the docs: a blocked or failed SDK load is only logged.
      console.warn('Bugsee SDK failed to start', error);
    });
}
