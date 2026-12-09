# geniusrise.com

Landing page + console for geniusrise, served from GitHub Pages (custom domain `geniusrise.com`).

Create React App app, TypeScript, bulma + styled-css-grid. No backend: the console runs in **demo mode**.

## Develop

```
yarn install --frozen-lockfile
yarn start            # less watcher + react-scripts, http://localhost:3000
CI=false yarn build   # production bundle in build/
```

Use `yarn`, not `npm ci`: `package-lock.json` is stale, `yarn.lock` is authoritative.

## Demo mode

- **Auth** is mocked in `src/mockAuth.tsx`: `/login` stores an email in `localStorage`, no Cognito.
- **Data** is an in-memory seeded store in `src/data/store.ts` (services, jobs, deployments, cron jobs, API keys),
  persisted to `localStorage`. Creates and deletes work and survive a reload.
  The seven `src/data/*.ts` modules keep their original axios-shaped signatures, so the screens are untouched.
  Reset a demo session with `localStorage.clear()`.
- `src/aws-exports.js` is a placeholder; Amplify is still configured but unused.

## Look

`src/edge.css` is a global skin loaded after the CSS modules: minimal and borderless, whitespace and type only,
one accent (geniusrise red `#f34960`), Space Grotesk for display, JetBrains Mono for metadata.
Themes live in `src/themes/` (charcoal, black, paper, fog), cycled from the sidebar. The old photographic banners were removed.

## Deploy

GitHub Actions is billing-locked, so deploys are a direct push of the build output to `gh-pages`:

```
CI=false yarn build
rm -f build/static/js/*.map build/static/css/*.map
cp build/index.html build/404.html            # SPA routing on Pages
printf 'geniusrise.com\n' > build/CNAME
npx gh-pages -d build
```

Previous versions: `v1-cra-final` (2023 console with live backend), tag history for the static landing page.

Docs: https://docs.geniusrise.com · Main repo: https://github.com/geniusrise/geniusrise
