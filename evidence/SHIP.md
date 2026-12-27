# Ship

## Publication and deployment

- GitHub repository [CivicLens source](https://github.com/arnavstar9407-web/civiclens-ai-civic-management)
- Vercel production [CivicLens demo](https://civiclens-ai-civic-management.vercel.app)
- Deployment date 27 December 2026

The GitHub repository was created with public visibility. The public GitHub API confirmed that the remote HEAD matched the local commit and returned HTTP 200 for AGENTS.md, README.md, this document and the CI workflow. Initial Actions runs failed during Playwright browser installation on an unsupported Ubuntu version. The workflow now pins Ubuntu 24.04 and the replacement run is pending verification.

The Vercel CLI deployed the committed Next.js source to production. An unauthenticated browser loaded the landing page with HTTP 200 and verified demo entry, report submission, management status updates, the citizen report, map markers and analytics.

## Checks and limitations

The prior local verification passed the production build, TypeScript, six Vitest tests and two Playwright tests. ESLint passed with two image-element warnings. The production deployment uses demo mode without private service credentials.

No comprehensive cybersecurity audit or credential scan was performed. Publication proceeded with the owner’s authorization to release without those checks. Production identity, shared database writes and Supabase Storage uploads remain unconfigured. Demo changes are stored in the current browser.
