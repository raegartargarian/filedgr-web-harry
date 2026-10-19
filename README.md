# filedgr-web-harry

"Following Harry" Filedgr template web app, built with Vite, React and TypeScript.
Shared Filedgr logic (Web3Auth v10 session, wallet address, explorer links,
utilities) comes from [`@filedgr/web-core`](https://github.com/Filedgr/filedgr-web-core).

## Setup

Requires Node.js 20.19 or newer.

`@filedgr/*` packages are published to GitHub Packages (private, org-only). The
repo's `.npmrc` reads the auth token from `NODE_AUTH_TOKEN`, so export a token
with the `read:packages` scope before installing:

```sh
gh auth refresh -s read:packages
export NODE_AUTH_TOKEN=$(gh auth token)
npm install --legacy-peer-deps
```

`--legacy-peer-deps` keeps npm from auto-installing every optional viewer that
`@filedgr/web-core` lists as a peer dependency (CI and Netlify use it too).

The vault, ledger and environment (`DEVELOPMENT`, `TESTNET`, `MAINNET`) shown by
the app are configured in `src/json/ledger.json`.

## Scripts

| Script            | Description                           |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the Vite dev server             |
| `npm run build`   | Type-check and build to `dist/`       |
| `npm run preview` | Serve the production build locally    |
| `npm run lint`    | Run ESLint (with Prettier) over `src` |
| `npm test`        | Run the unit tests once with Vitest   |
| `npm run format`  | Format the sources with Prettier      |

## CI

`.github/workflows/pr-iso-compliance.yml` runs the unit tests on every pull
request (the `iso-compliance` status check). It authenticates to GitHub
Packages with the `PACKAGES_GHCR_TOKEN` repository secret. Dependabot checks npm
dependencies monthly.

## Deploy

The app is deployed with Netlify using `netlify.toml` (`npm run build`, publish
`dist`, SPA fallback to `index.html`, Node 20). Set `NODE_AUTH_TOKEN` in the
Netlify site's environment variables so the build can install
`@filedgr/web-core`.
