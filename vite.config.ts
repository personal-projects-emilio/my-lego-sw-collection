/// <reference types="vitest/config" />
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import react from '@vitejs/plugin-react-swc'
import { playwright } from '@vitest/browser-playwright'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())

  return {
    plugins: [react()],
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
          test: { name: 'unit', include: ['src/**/*.test.ts'] },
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
