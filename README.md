# My LEGO Star Wars collection

[![Build](https://github.com/personal-projects-emilio/my-lego-sw-collection/actions/workflows/build.yml/badge.svg?branch=develop)](https://github.com/personal-projects-emilio/my-lego-sw-collection/actions/workflows/build.yml)
[![Coverage](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fpersonal-projects-emilio.github.io%2Fmy-lego-sw-collection%2Fcoverage%2Fcoverage-summary.json&query=%24.total.lines.pct&suffix=%25&label=coverage)](https://personal-projects-emilio.github.io/my-lego-sw-collection/coverage/)
[![Storybook](https://img.shields.io/badge/storybook-components-ff4785?logo=storybook&logoColor=white)](https://personal-projects-emilio.github.io/my-lego-sw-collection/storybook/)

Tracks a LEGO Star Wars collection: sets, minifigs, loose minifigs, sets for resale, and a timeline of the films and series they come from.

- **App**: https://personal-projects-emilio.github.io/my-lego-sw-collection/
- **Storybook**: https://personal-projects-emilio.github.io/my-lego-sw-collection/storybook/, every shared component with its usage, rules and limits
- **Coverage report**: https://personal-projects-emilio.github.io/my-lego-sw-collection/coverage/

## Stack

React, TypeScript and Vite, MUI, AG Grid, TanStack Router and Query, Firebase for sign-in and data. Pages are deployed on GitHub Pages.

## Getting started

Use the Node version in `.nvmrc` and pnpm.

```sh
pnpm install
cp .env.example .env
pnpm dev
```

Fill `.env` with the API and Firebase values.

| Command          | What it does                             |
| ---------------- | ---------------------------------------- |
| `pnpm dev`       | Runs the app                             |
| `pnpm storybook` | Runs Storybook on port 6006              |
| `pnpm test`      | Runs the unit and story tests            |
| `pnpm build`     | Builds the app and Storybook into `dist` |
| `pnpm lint`      | Lints and fixes                          |
| `pnpm tsc`       | Type-checks                              |
| `pnpm e2e`       | Runs the end-to-end tests                |

## Tests

- **Unit tests**: `src/**/*.test.ts`, for logic.
- **Story tests**: every story runs in Chromium. Its `play` function tests the component's behaviour, and axe fails it on any accessibility violation.
- **Coverage**: `pnpm coverage` runs the unit, story and end-to-end tests with coverage, prints the percentages of each and their merged total, and writes the merged report to `coverage/`; open `coverage/index.html`. It needs what the end-to-end tests need. `pnpm test` and `pnpm e2e` don't record coverage. Storybook's Testing widget can show coverage too, but only for the story tests.

- **End-to-end tests**: `e2e/*.spec.ts` run every journey in Chromium on a build of the app in `e2e` mode (served by `vite preview`), against the Firebase emulators, under the fake project `demo-lego-sw-e2e`, with the mock users from `mocks/` and your real Realtime Database rules. The rules never enter git: locally, copy them to `e2e/database.rules.json` (gitignored); in CI they come from the `DATABASE_RULES` secret, with every line masked in the logs. No real Firebase project is involved. They need Java 21 for the emulators. Locally they run on 2 workers; in CI a failed test gets one retry, and the results list it as flaky if it then passes. The HTML report lands in `e2e/playwright-report`.

The first `pnpm test` or `pnpm e2e` needs Chromium: `pnpm exec playwright install chromium`.

## CI

| Workflow       | When                          | What                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| -------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Build**      | PRs and pushes to develop     | Lint, unit tests, story tests, build. On a PR, comments the story test results with a link to the Storybook preview. A separate E2E job runs the end-to-end tests, comments their results and failures on the PR, and uploads their report for 7 days: `e2e-report-….html` opens in the browser, the zipped `e2e-report-…` holds screenshots and traces. A Coverage job then merges the coverage of the unit, story and end-to-end tests, comments each one, the total and its change from develop, and publishes the merged report in the PR preview, under `coverage/`. It never fails the workflow |
| **Deploy**     | After Build passes on develop | Publishes the app, Storybook and the merged coverage report that Build made to GitHub Pages, in one push. A build older than develop's latest successful build is skipped                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **PR Preview** | PRs                           | Publishes a preview of the PR under `/pr-preview/pr-<number>/`. When the PR closes, deletes its e2e reports                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **PR title**   | PRs                           | Checks the title follows Conventional Commits                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

See `CLAUDE.md` for commit and code conventions.
