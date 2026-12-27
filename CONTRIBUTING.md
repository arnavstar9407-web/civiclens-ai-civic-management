# Contributing

Use Node.js 22 or newer and run `npm ci`. Start the app with `npm run dev`. Changes should include relevant tests and documentation updates.

Before opening a pull request, run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. For workflow changes, install Chromium with `npx playwright install chromium` and run `npm run test:e2e`.

The CI workflow runs these checks on pull requests and pushes to the main branches. Demo records should remain fictional.
