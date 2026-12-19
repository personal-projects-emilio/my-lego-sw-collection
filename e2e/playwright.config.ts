import { defineConfig, devices } from '@playwright/test'

const isCi = !!process.env.CI
const appUrl = 'http://localhost:5180'

export default defineConfig({
  testDir: '.',
  fullyParallel: true,
  workers: isCi ? undefined : 2,
  globalSetup: './globalSetup.ts',
  forbidOnly: isCi,
  retries: isCi ? 1 : 0,
  outputDir: 'test-results',
  reporter: isCi
    ? [
        ['github'],
        ['./GithubSummaryReporter.ts'],
        ['html', { open: 'never', outputFolder: 'playwright-report' }],
      ]
    : [
        ['list'],
        ['html', { open: 'never', outputFolder: 'playwright-report' }],
      ],
  use: { baseURL: appUrl, trace: 'retain-on-failure' },
  projects: [
    { name: 'setup', testMatch: 'auth.setup.ts' },
    {
      name: 'chromium',
      dependencies: ['setup'],
      testMatch: '*.spec.ts',
      use: devices['Desktop Chrome'],
    },
  ],
  webServer: {
    command:
      'pnpm exec vite build --mode e2e --outDir e2e/dist --emptyOutDir && pnpm exec vite preview --mode e2e --outDir e2e/dist --port 5180 --strictPort',
    cwd: '..',
    reuseExistingServer: false,
    url: appUrl,
  },
})
