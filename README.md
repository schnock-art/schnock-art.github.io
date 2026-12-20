# Jan Gebert portfolio

React portfolio for [jangebert.com](https://jangebert.com/). Use Node 24 and npm.

- `npm ci` installs the locked dependencies.
- `npm start` serves the client locally at http://127.0.0.1:3000. Refresh after edits. Set PORT to change the port.
- `npm run build` bundles the app with esbuild and renders the portfolio sections as static HTML. It recreates the build directory. Keep source files outside that directory.
- `npm audit` checks the dependency tree against npm's current advisory database.

The live download uses the PDF in src/data. The optional CV component uses browser printing and has no public route. All files in public are copied to the published site.

## Deployment

From an up-to-date main checkout, run `npm run deploy` to build and publish to the gh-pages branch. Keep public/CNAME in source control so deployments preserve the custom domain. Check the CV, sitemap and mobile navigation after publishing.
