# Automate

The GitHub Actions workflow installs dependencies, runs lint, type checking, unit tests and the production build, then installs Chromium and runs the Playwright workflow. It runs on pull requests, pushes to main or master, and manual dispatch.

The final local run passed lint, type checking, six Vitest tests, the production build and two Playwright tests.

After publication, the initial GitHub Actions runs failed at Playwright browser installation because the runner's Ubuntu version was unsupported by the pinned Playwright version. The workflow now pins Ubuntu 24.04. The replacement run must complete to confirm the fix.
