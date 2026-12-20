import { isCoverageOn, startCoverage } from './support/coverage'
import { expect, test } from './support/fixtures'

test('saves the coverage before each page load', async ({ browser }) => {
  test.skip(!isCoverageOn, 'Only runs with coverage')
  const saved: string[] = []
  const context = await browser.newContext()
  await startCoverage({
    context,
    onSave: (coverage) => saved.push(coverage),
  })
  const page = await context.newPage()
  await page.goto('/auth')
  await page.reload()
  await page.goto('/auth')
  await expect.poll(() => saved.length).toBe(2)
  expect(Object.keys(JSON.parse(saved[0])).length).toBeGreaterThan(0)
  await context.close()
})
