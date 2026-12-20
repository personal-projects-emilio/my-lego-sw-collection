import type { BrowserContext, Page } from '@playwright/test'
import { randomUUID } from 'node:crypto'
import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { rawDirectory } from '../../scripts/testCoverage/mergeE2eCoverage.ts'

declare global {
  interface Window {
    __coverage__?: unknown
    saveCoverage?: (coverage: string) => Promise<void>
  }
}

export const isCoverageOn = process.env.COVERAGE === 'true'

const writeRawCoverage = (coverage: string) => {
  mkdirSync(rawDirectory, { recursive: true })
  writeFileSync(resolve(rawDirectory, `${randomUUID()}.json`), coverage)
}

/**
 * Saves the counters before each page load, which would reset them. Playwright
 * never receives what a page sends on `pagehide`, so it has to be `beforeunload`.
 */
export const startCoverage = async ({
  context,
  onSave = writeRawCoverage,
}: {
  context: BrowserContext
  onSave?: (coverage: string) => void
}) => {
  if (!isCoverageOn) return
  await context.exposeFunction('saveCoverage', onSave)
  await context.addInitScript(() => {
    window.addEventListener('beforeunload', () => {
      if (window.__coverage__)
        void window.saveCoverage?.(JSON.stringify(window.__coverage__))
    })
  })
}

/** Saves the counters of the page a test ends on. */
export const saveCoverage = async (page: Page) => {
  if (!isCoverageOn || page.isClosed()) return
  try {
    const coverage = await page.evaluate(() =>
      window.__coverage__ ? JSON.stringify(window.__coverage__) : undefined
    )
    if (coverage) writeRawCoverage(coverage)
  } catch (error) {
    // The test itself is fine, so this must not fail it
    console.error('The coverage of a page could not be saved:', error)
  }
}
