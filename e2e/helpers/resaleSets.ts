import { expect, type Page } from '@playwright/test'

import { openEditDialog } from '../support/actions'
import { getGrid, getGridCell, getGridRow } from '../support/grid'

export const addResaleSet = async (page: Page) => {
  await page.getByRole('link', { name: 'Add resale set' }).click()
  const addResaleSetDialog = page.getByRole('dialog', {
    name: 'Add a resale set',
  })
  await addResaleSetDialog.getByLabel(/^Set id/).fill('99103')
  await addResaleSetDialog.getByLabel(/^Name/).fill('Mock Slave I')
  await addResaleSetDialog.getByLabel(/^Unit bought price/).fill('50')
  await addResaleSetDialog
    .getByRole('button', { name: 'Add a resale set' })
    .click()
  return addResaleSetDialog
}

export const editResaleSetName = async (page: Page) => {
  const editResaleSetDialog = await openEditDialog({ itemId: 99101, page })
  await editResaleSetDialog
    .getByLabel(/^Name/)
    .fill('Mock Millennium Falcon, renamed')
  await editResaleSetDialog.getByRole('button', { name: 'Save' }).click()
  return editResaleSetDialog
}

export const expectResaleSetsUnchanged = async (page: Page) => {
  await page.getByRole('dialog').getByRole('button', { name: 'Cancel' }).click()
  const expectUnchanged = async () => {
    const grid = getGrid({ name: 'Resale sets', page })
    await expect(
      await getGridCell({ column: 'Name', grid, itemId: 99101 })
    ).toHaveText('Mock Millennium Falcon')
    await expect(getGridRow({ grid, itemId: 99103 })).toHaveCount(0)
  }
  await expectUnchanged()
  await page.reload()
  await expectUnchanged()
}
