// Uploads the source maps of the browser bundles to Bugsee, so that errors reported by the SDK
// (src/clientModules/bugseeSdk.js) show the original file and line.
//
// BUGSEE_SOURCE_MAPS is set by .github/workflows/deploy.yml:
//   upload   deploys: stamp debug IDs, upload the maps, delete them
//   dry-run  pull requests: fail the build if the setup is broken; nothing is stamped or uploaded
//   unset    local builds: no source maps
const { bugseeRspackPlugin } = require('@bugsee/bundler-plugin-core');

// A dry run sends nothing, so it needs no real token. Pull requests from forks and Dependabot have no
// access to the secret, and without any token the Bugsee plugin would skip its checks.
const DRY_RUN_TOKEN = '00000000-0000-0000-0000-000000000000';

// The message starts with a command line that lists every file, so only its end is printed.
// The reason is in stderr.
function warnSourceMaps(error) {
  const summary = String(error?.message ?? error).split('\n')[0].slice(-200);
  const reason = String(error?.stderr ?? '').trim().replace(/\s+/g, ' ').slice(-300);
  console.log(`::warning::Bugsee source maps: ${summary} ${reason}`);
}

module.exports = function bugseeSourceMaps(_context, { release }) {
  const mode = process.env.BUGSEE_SOURCE_MAPS;
  const appToken = mode === 'dry-run' ? DRY_RUN_TOKEN : process.env.BUGSEE_APP_TOKEN;

  if (mode === 'upload' && !appToken) {
    console.log('::warning::BUGSEE_APP_TOKEN is not set: no source maps are uploaded and the site does not report to Bugsee.');
  }

  return {
    name: 'bugsee-source-maps',
    configureWebpack(_config, isServer) {
      if (isServer || (mode !== 'upload' && mode !== 'dry-run')) {
        return {};
      }
      return {
        devtool: 'source-map',
        plugins: [
          bugseeRspackPlugin({
            appToken,
            appVersion: release,
            appBuild: release,
            dryRun: mode === 'dry-run',
            // A failed upload must not block a deploy: stack traces of that build stay minified.
            failOnError: mode === 'dry-run',
            onError: warnSourceMaps,
          }),
        ],
      };
    },
  };
};
