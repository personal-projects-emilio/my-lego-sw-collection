import type { Page } from '@playwright/test'

import { getGrid, getGridRow } from '../support/grid'

export const getLooseMinifigRow = async ({
  itemId,
  page,
}: {
  itemId: string
  page: Page
}) => {
  await page.goto('/loose-minifigs')
  return getGridRow({ grid: getGrid({ name: 'Loose minifigs', page }), itemId })
}

export const addMinifig = async (page: Page) => {
  await page.getByRole('link', { name: 'Add minifig' }).click()
  const addMinifigDialog = page.getByRole('dialog', { name: 'Add a minifig' })
  await addMinifigDialog.getByLabel(/^Id/).fill('sw0002')
  await addMinifigDialog.getByLabel(/^Name/).fill('Mock Han Solo')
  await addMinifigDialog
    .getByRole('combobox', { name: /^Character Name/ })
    .fill('Han Solo')
  await page.getByRole('option', { name: 'Han Solo' }).click()
  await addMinifigDialog.getByRole('button', { name: 'Add a minifig' }).click()
  return addMinifigDialog
}

export const editMinifigId = async ({
  newId,
  page,
  previousId,
}: {
  newId: string
  page: Page
  previousId: string
}) => {
  await page.getByRole('button', { name: `Edit ${previousId}` }).click()
  const editMinifigDialog = page.getByRole('dialog', {
    name: `Edit ${previousId}`,
  })
  await editMinifigDialog.getByLabel(/^Id/).fill(newId)
  await editMinifigDialog
    .getByRole('button', { name: `Edit ${previousId}` })
    .click()
  return editMinifigDialog
}

export const renameSw1200 = (page: Page) =>
  editMinifigId({ newId: 'sw1200a', page, previousId: 'sw1200' })
