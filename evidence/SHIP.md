# Ship

The repository includes a Vercel configuration and deployment instructions. The workspace began with an empty Git repository and no remote. GitHub CLI and Vercel CLI commands were unavailable. Local milestone commits were created. No repository was published and no deployment URL was verified.

To publish, install and authenticate the GitHub CLI, check whether the requested repository name is available, then create and push the repository. Import it into Vercel to deploy the demo.

## Final delivery attempt

The official Vercel CLI reported that the session was logged out. A temporary deployment was also rejected with `login_required` and HTTP 403. No deployment URL was returned. Run `npx vercel login` and approve the browser sign-in before running `npx vercel --prod`.

GitHub Actions has not run remotely because the repository has not been published. The equivalent checks passed locally.
