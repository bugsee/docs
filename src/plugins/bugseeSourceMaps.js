// Uploads the source maps of the browser bundles to Bugsee, so that errors reported by the SDK
// (src/clientModules/bugseeSdk.js) show the original file and line.
//
// BUGSEE_SOURCE_MAPS is set by .github/workflows/deploy.yml:
//   upload   deploys: stamp debug IDs, upload the maps, delete them
//   dry-run  pull requests: check the setup; nothing is stamped or uploaded
//   unset    local builds: no source maps
const { bugseeRspackPlugin } = require('@bugsee/bundler-plugin-core');
const { appToken } = require('../bugsee-app.json');

module.exports = function bugseeSourceMaps(_context, { release }) {
  const mode = process.env.BUGSEE_SOURCE_MAPS;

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
            // A failed upload must not block a deploy. Stack traces of that build stay minified.
            // The message starts with a command line that lists every file, so only its end is printed.
            onError: (error) =>
              console.log(`::warning::Bugsee source maps: ${String(error?.message ?? error).split('\n')[0].slice(-200)}`),
          }),
        ],
      };
    },
  };
};
