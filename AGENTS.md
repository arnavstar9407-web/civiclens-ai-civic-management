# CivicLens development guide

## Project

Next.js App Router application with TypeScript, browser-persisted demonstration workflows and an optional analysis provider. Domain types and validation live in `lib/domain.ts`. Demo mutations live in `lib/repository.ts`. Pages are in `app` and reusable views are in `components`.

## Commands

- `npm ci` installs dependencies.
- `npm run dev` starts the local application.
- `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` validate changes.
- `npx playwright install chromium` installs the browser for `npm run test:e2e`.

## Conventions

Keep demo data fictional and label it visibly. Preserve the distinction between provider output and deterministic suggestions. Keep report validation centralized. Update relevant tests and documentation when workflows change. Record actual command results in the evidence pack.
