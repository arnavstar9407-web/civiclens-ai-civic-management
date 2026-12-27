# CivicLens

CivicLens is a civic infrastructure reporting workspace for residents and city operations teams. It brings issue descriptions, locations, status updates and reporting insights into one interface.

## Delivery status

- [GitHub repository](https://github.com/arnavstar9407-web/civiclens-ai-civic-management)
- [Live CivicLens demo](https://civiclens-ai-civic-management.vercel.app)

See [delivery evidence](evidence/SHIP.md) for verification results and limitations.

## Features

- Responsive public landing page and demo workspace
- Report creation with validation, photo preview, map selection and reference numbers
- Citizen report history, timelines and in-app notifications
- Management view with search, filters, department, priority and status updates
- Leaflet issue map with OpenStreetMap tiles
- Recharts analytics derived from the current workspace
- Optional API-assisted issue suggestions with clearly labelled local rules
- Optional read-only Supabase sample database preview and SQL schema

## Stack and architecture

Next.js App Router, TypeScript, Tailwind CSS, Lucide, Leaflet, Recharts, Zod, Vitest and Playwright. The application stores demo changes in the current browser. The analysis route can call an optional provider. The SQL schema and seed are in `supabase/`. See [architecture](docs/ARCHITECTURE.md) and [API specification](docs/API_SPECIFICATION.md).

## Screenshots

Screenshots captured from the local production build

- [Landing page](docs/screenshots/landing.png)
- [Citizen overview](docs/screenshots/citizen-overview.png)
- [Report form](docs/screenshots/report-form.png)
- [Management](docs/screenshots/management.png)
- [Analytics](docs/screenshots/analytics.png)

Run `npm run screenshots` after building and installing Chromium to regenerate them.

## Run locally

Install Node.js 22 or newer, then run

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Select **Explore demo**, then **Report an issue**. Use **Management** to update a report and return to **My reports** to see the result. The demo is local to the browser and can be reset from the workspace footer.

## Environment

Copy `.env.example` to `.env.local` for optional integrations. No configuration is needed for the demo.

| Variable | Purpose |
| --- | --- |
| `AI_API_KEY` | Optional provider credential |
| `AI_MODEL` | Model identifier supported by the configured provider |
| `AI_BASE_URL` | OpenAI-compatible API base URL |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL for the sample preview |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project public client key for the sample preview |

Provider requests may include the submitted photo when suggestions are requested. Without a configured provider, or if the request fails, the UI labels suggestions as local rules. Duplicate matching uses title similarity.

## Database setup

Apply `supabase/migrations/202612270001_initial.sql` and then `supabase/seed.sql` to a Supabase sample project using its SQL editor or migration tooling. Configure the two Supabase variables and open **Database preview**. This integration reads sample reports only. Demo submissions remain in browser storage.

## Tests

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

The Playwright workflow covers entering the demo, submitting a report, updating it in management, viewing the result and opening analytics. Results are recorded in [test evidence](evidence/TEST.md).

## Deployment

Import the repository into Vercel as a Next.js project. The included `vercel.json` selects the production build. Add optional environment variables in the project settings if needed, then deploy. The demo works without external credentials.

If GitHub CLI is installed, authenticate and check the target before publishing

```powershell
gh auth login
$owner = gh api user --jq .login
gh repo view "$owner/civiclens-ai-civic-management"
```

If the repository does not exist, create and push it with

```powershell
gh repo create civiclens-ai-civic-management --public --source . --remote origin --push
```

If it already exists, inspect it and choose an appropriate destination before pushing. For a Vercel CLI deployment, run `npx vercel` to link the project, then `npx vercel --prod`.

## Known limitations

The workspace is a fictional, browser-local demonstration. Registration, login, production role enforcement, shared database writes and Supabase Storage uploads are not implemented. The database preview is read-only. Photos are compressed into browser storage and are subject to its capacity. Map tiles require an internet connection. No municipal dispatch or email delivery is connected. Production use requires additional work and review.

## Project documents

See `docs/` for requirements, journeys, architecture, schema, API and review status. The eight challenge stages and Codex usage are recorded in `evidence/`.
