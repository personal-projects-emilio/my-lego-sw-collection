import type { Page } from '@playwright/test'

import { failNextRequest, readDatabase } from './emulators'
import { expect, test } from './fixtures'
import { getSnackbar } from './selectors'

const bricksetCsv = [
  'Number,Variant,Theme,Subtheme,SetName,YearFrom',
  '99005,1,Star Wars,Original Trilogy,Mock AT-AT,2021',
  '99004,1,Star Wars,Original Trilogy,Mock Ignored By Id,2020',
  '99010,1,Star Wars,Mock Ignored Subtheme,Mock Ignored By Subtheme,2020',
].join('\n')

const uploadBricksetCsv = async (page: Page) => {
  await page.goto('/sets')
  await page.getByRole('button', { name: 'Import Brickset CSV' }).click()
  const importDialog = page.getByRole('dialog', {
    name: 'Import a Brickset CSV',
  })
  await importDialog.getByLabel('Choose CSV').setInputFiles({
    buffer: Buffer.from(bricksetCsv),
    mimeType: 'text/csv',
    name: 'brickset.csv',
  })
  return importDialog
}

test.use({ role: 'owner' })

test('imports a valid CSV', async ({ namespace, rolePage: page }) => {
  const importDialog = await uploadBricksetCsv(page)
  await expect(importDialog.getByText('brickset.csv: 3 rows')).toBeVisible()
  await expect(
    importDialog.getByText(/^1 sets will be updated, 0 added/)
  ).toBeVisible()
  await importDialog
    .getByRole('button', { name: 'Validate changes in DB' })
    .click()
  await expect(importDialog).toBeHidden()
  expect(await readDatabase({ namespace, path: 'sets/2/releaseYear' })).toBe(
    2021
  )
})

test('saves a value added to the ignore list', async ({
  namespace,
  rolePage: page,
}) => {
  const importDialog = await uploadBricksetCsv(page)
  await importDialog
    .getByRole('combobox', { name: 'Ignored Themes' })
    .fill('Star Wars')
  await page.getByRole('option', { name: 'Star Wars' }).click()
  await expect(
    importDialog.getByText(/^0 sets will be updated, 0 added/)
  ).toBeVisible()
  await importDialog
    .getByRole('button', { name: 'Validate changes in DB' })
    .click()
  await expect(importDialog).toBeHidden()
  expect(
    await readDatabase({ namespace, path: 'bricksetIgnoreList/themes' })
  ).toEqual(['Star Wars'])
  expect(await readDatabase({ namespace, path: 'sets/2/releaseYear' })).toBe(
    2020
  )
})

test('keeps the dialog open when saving fails', async ({
  namespace,
  rolePage: page,
}) => {
  const importDialog = await uploadBricksetCsv(page)
  await failNextRequest({ page, path: 'sets' })
  await importDialog
    .getByRole('button', { name: 'Validate changes in DB' })
    .click()
  await expect(getSnackbar(page)).toHaveText(
    'Unable to save the Brickset import'
  )
  await expect(importDialog).toBeVisible()
  expect(await readDatabase({ namespace, path: 'sets/2/releaseYear' })).toBe(
    2020
  )
})
