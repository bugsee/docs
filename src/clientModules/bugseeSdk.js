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

// Public client app token (it ships in the browser bundle by design). The one place it is set.
const BUGSEE_APP_TOKEN = 'e804ff6f-a7d3-4b3a-9b6f-c5105ada2d7b';

if (ExecutionEnvironment.canUseDOM && process.env.NODE_ENV === 'production') {
  import('@bugsee/bugsee')
    .then(({ launch }) => launch(BUGSEE_APP_TOKEN))
    .catch((error) => {
      // Monitoring must never break the docs: a blocked or failed SDK load is only logged.
      console.warn('Bugsee SDK failed to start', error);
    });
}
