import type { Page } from '@playwright/test'

import { getGrid, getGridCell } from '../support/grid'

export const getReleaseCell = (page: Page) =>
  getGridCell({
    column: 'Release',
    grid: getGrid({ name: 'Sets', page }),
    itemId: 99005,
  })

export const bricksetCsv = [
  'Number,Variant,Theme,Subtheme,SetName,YearFrom',
  '99005,1,Star Wars,Original Trilogy,Mock AT-AT,2021',
  '99004,1,Star Wars,Original Trilogy,Mock Ignored By Id,2020',
  '99010,1,Star Wars,Mock Ignored Subtheme,Mock Ignored By Subtheme,2020',
].join('\n')

export const uploadBricksetCsv = async ({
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
