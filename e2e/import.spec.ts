import type { Page } from '@playwright/test'

import { failNextRequest } from './emulators'
import { expect, test } from './fixtures'
import { getGrid, getGridCell, getSnackbar } from './selectors'

const getReleaseCell = (page: Page) =>
  getGridCell({
    column: 'Release',
    grid: getGrid({ name: 'Sets', page }),
    itemId: 99005,
  })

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

test('imports a valid CSV', async ({ rolePage: page }) => {
  const importDialog = await uploadBricksetCsv(page)
  await expect(importDialog.getByText('brickset.csv: 3 rows')).toBeVisible()
  await expect(
    importDialog.getByText(/^1 sets will be updated, 0 added/)
  ).toBeVisible()
  await importDialog
    .getByRole('button', { name: 'Validate changes in DB' })
    .click()
  await expect(importDialog).toBeHidden()

  await page.reload()
  await expect(await getReleaseCell(page)).toHaveText('2021')
})

test('saves a value added to the ignore list', async ({ rolePage: page }) => {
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

  await page.reload()
  await expect(await getReleaseCell(page)).toHaveText('2020')
  const reopenedImportDialog = await uploadBricksetCsv(page)
  await expect(
    reopenedImportDialog.getByRole('button', { name: 'Star Wars' })
  ).toBeVisible()
  await expect(
    reopenedImportDialog.getByText(/^0 sets will be updated, 0 added/)
  ).toBeVisible()
})

test('keeps the dialog open when saving fails', async ({ rolePage: page }) => {
  const importDialog = await uploadBricksetCsv(page)
  await failNextRequest({ page, path: 'sets' })
  await importDialog
    .getByRole('button', { name: 'Validate changes in DB' })
    .click()
  await expect(getSnackbar(page)).toHaveText(
    'Unable to save the Brickset import'
  )
  await expect(importDialog).toBeVisible()
})
