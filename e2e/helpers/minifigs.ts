import type { Page } from '@playwright/test'

import { openEditDialog, pickSearchedOption } from '../support/actions'
import { getGrid, getGridCell, getGridRow } from '../support/grid'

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

export const getOwnedCell = ({
  itemId,
  page,
}: {
  itemId: string
  page: Page
}) =>
  getGridCell({
    column: 'Owned',
    grid: getGrid({ name: 'Minifigs', page }),
    itemId,
  })

export const addMinifig = async (page: Page) => {
  await page.getByRole('link', { name: 'Add minifig' }).click()
  const addMinifigDialog = page.getByRole('dialog', { name: 'Add a minifig' })
  await addMinifigDialog.getByLabel(/^Id/).fill('sw0002')
  await addMinifigDialog.getByLabel(/^Name/).fill('Mock Han Solo')
  await pickSearchedOption({
    container: addMinifigDialog,
    field: /^Character Name/,
    option: 'Han Solo',
    search: 'Han Solo',
  })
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
  const editMinifigDialog = await openEditDialog({ itemId: previousId, page })
  await editMinifigDialog.getByLabel(/^Id/).fill(newId)
  await editMinifigDialog
    .getByRole('button', { name: `Edit ${previousId}` })
    .click()
  return editMinifigDialog
}

export const renameSw1200 = (page: Page) =>
  editMinifigId({ newId: 'sw1200a', page, previousId: 'sw1200' })
