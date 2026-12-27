# Automate

The GitHub Actions workflow installs dependencies, runs lint, type checking, unit tests and the production build, then installs Chromium and runs the Playwright workflow. It runs on pull requests, pushes to main or master, and manual dispatch.

The final local run passed lint, type checking, six Vitest tests, the production build and two Playwright tests. Remote Actions status remains unavailable until publication.
