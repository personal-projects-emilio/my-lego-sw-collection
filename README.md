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

## Tests

- **Unit tests**: `src/**/*.test.ts`, for logic.
- **Story tests**: every story runs in Chromium. Its `play` function tests the component's behaviour, and axe fails it on any accessibility violation.
- **Coverage**: `pnpm vitest run --coverage` writes a report of both to `coverage/`; open `coverage/index.html`. Storybook's Testing widget can show coverage too, but only for the story tests.

The first `pnpm test` needs Chromium: `pnpm exec playwright install chromium`.

## CI

| Workflow       | When                          | What                                                                                                                                                               |
| -------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Build**      | PRs and pushes to develop     | Lint, unit tests, story tests, coverage of both, build. On a PR, comments the coverage and its change from develop.                                                |
| **Deploy**     | After Build passes on develop | Publishes the app, Storybook and the coverage report that Build made to GitHub Pages, in one push. A build older than develop's latest successful build is skipped |
| **PR Preview** | PRs                           | Publishes a preview of the PR under `/pr-preview/pr-<number>/`                                                                                                     |
| **PR title**   | PRs                           | Checks the title follows Conventional Commits                                                                                                                      |

See `CLAUDE.md` for commit and code conventions.
