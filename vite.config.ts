/// <reference types="vitest/config" />
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import react from '@vitejs/plugin-react'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig, loadEnv } from 'vite'

import { countCoverage } from './scripts/testCoverage/countCoverage.ts'

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const env = loadEnv(mode, process.cwd())
  const isE2eCoverage =
    command === 'build' && mode === 'e2e' && process.env.COVERAGE === 'true'

  return {
    plugins: [react(), isE2eCoverage && countCoverage()],
    // Tests compile JSX like the build, so every kind of test counts the same code
    ...(process.env.VITEST && { oxc: { jsx: { development: false } } }),
    resolve: { tsconfigPaths: true },
    base: env.VITE_BASE_URL,
    test: {
      reporters: process.env.GITHUB_ACTIONS
        ? [
            'default',
            [
              'github-actions',
              {
                jobSummary: {
                  title: 'Storybook tests',
                  outputPath: process.env.STORYBOOK_SUMMARY,
                },
              },
            ],
          ]
        : ['default'],
      coverage: {
        provider: 'istanbul',
        include: ['src/**/*.{ts,tsx}'],
        exclude: [
          ...(process.env.STORYBOOK === 'true' ? ['src/pages/**'] : []),
          'src/**/*.stories.tsx',
          'src/**/*.test.ts',
        ],
        reporter: ['text-summary', 'html', 'json', 'json-summary'],
        reportOnFailure: true,
      },
      projects: [
        {
          extends: true,
          test: { name: 'unit', include: ['{src,scripts}/**/*.test.ts'] },
        },
        {
          extends: true,
          cacheDir: 'node_modules/.vite-storybook',
          plugins: [storybookTest({ configDir: '.storybook' })],
          test: {
            name: 'storybook',
            browser: {
              enabled: true,
              headless: true,
              provider: playwright(),
              instances: [{ browser: 'chromium' }],
            },
          },
        },
      ],
    },
  }
})
