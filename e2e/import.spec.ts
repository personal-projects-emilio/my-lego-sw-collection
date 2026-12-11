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

const uploadBricksetCsv = async ({
  csv = bricksetCsv,
  page,
}: {
  csv?: string
  page: Page
}) => {
  await page.goto('/sets')
  await page.getByRole('button', { name: 'Import Brickset CSV' }).click()
  const importDialog = page.getByRole('dialog', {
    name: 'Import a Brickset CSV',
  })
  await importDialog.getByLabel('Choose CSV').setInputFiles({
    buffer: Buffer.from(csv),
    mimeType: 'text/csv',
    name: 'brickset.csv',
  })
  return importDialog
}

test.use({ role: 'owner' })

test('imports a valid CSV', async ({ rolePage: page }) => {
  const importDialog = await uploadBricksetCsv({ page })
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
  const importDialog = await uploadBricksetCsv({ page })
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
  const reopenedImportDialog = await uploadBricksetCsv({ page })
  await expect(
    reopenedImportDialog.getByRole('button', { name: 'Star Wars' })
  ).toBeVisible()
  await expect(
    reopenedImportDialog.getByText(/^0 sets will be updated, 0 added/)
  ).toBeVisible()
})

test('keeps the dialog open when saving fails', async ({ rolePage: page }) => {
  const importDialog = await uploadBricksetCsv({ page })
  await failNextRequest({ page, path: 'sets' })
  await importDialog
    .getByRole('button', { name: 'Validate changes in DB' })
    .click()
  await expect(getSnackbar(page)).toHaveText(
    'Unable to save the Brickset import'
  )
  await expect(importDialog).toBeVisible()
})

test('sorts every kind of row, adds a set and ignores a subtheme', async ({
  rolePage: page,
}) => {
  const importDialog = await uploadBricksetCsv({
    csv: [
      'Number,Variant,Theme,Subtheme,SetName,YearFrom',
      '99005,1,Star Wars,Original Trilogy,Mock AT-AT,2021',
      '99006,1,Star Wars,The Mandalorian,Mock Razor Crest,2023',
      '99006,1,Star Wars,The Mandalorian,Mock Razor Crest again,2024',
      '99011,1,Star Wars,Original Trilogy,Mock Tantive IV,2024',
      '99012,1,Star Wars,Mock New Subtheme,Mock B-wing,2024',
    ].join('\n'),
    page,
  })
  const getSection = (name: RegExp) =>
    importDialog.getByRole('button', { name })
  await expect(
    importDialog.getByText(/^1 sets will be updated, 0 added/)
  ).toBeVisible()
  await expect(getSection(/^Will Be Updated \(1\/1 changes/)).toBeVisible()
  await expect(getSection(/^Ignored \(0\)/)).toBeDisabled()
  await expect(
    getSection(/^In the Collection but Not in the CSV \(4\)/)
  ).toBeVisible()

  await getSection(/^Several CSV Rows Match, Not Updated \(1\)/).click()
  await expect(
    importDialog.getByRole('gridcell', { name: '99006' })
  ).toBeVisible()

  await getSection(/^In the CSV but Not in the Collection \(2\)/).click()
  const missingRows = importDialog.getByRole('row')
  await missingRows
    .filter({ hasText: 'Mock Tantive IV' })
    .getByRole('button', { name: 'Add', exact: true })
    .click()
  await missingRows
    .filter({ hasText: 'Mock B-wing' })
    .getByRole('button', { name: 'Ignore Subtheme' })
    .click()
  await expect(
    importDialog.getByText(/^1 sets will be updated, 1 added/)
  ).toBeVisible()
  await expect(getSection(/^Ignored \(1\)/)).toBeEnabled()

  await importDialog
    .getByRole('button', { name: 'Validate changes in DB' })
    .click()
  await expect(importDialog).toBeHidden()

  await page.reload()
  const setsGrid = getGrid({ name: 'Sets', page })
  await expect(
    await getGridCell({ column: 'Name', grid: setsGrid, itemId: 99011 })
  ).toHaveText('Mock Tantive IV')
  await expect(await getReleaseCell(page)).toHaveText('2021')
  await expect(
    await getGridCell({ column: 'Release', grid: setsGrid, itemId: 99006 })
  ).toHaveText('2023')
  const reopenedImportDialog = await uploadBricksetCsv({ page })
  await expect(
    reopenedImportDialog.getByRole('button', { name: 'Mock New Subtheme' })
  ).toBeVisible()
})
