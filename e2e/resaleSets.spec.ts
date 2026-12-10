import type { Page } from '@playwright/test'

import { confirmDelete } from './actions'
import { failNextRequest, readDatabase, readItemIds } from './emulators'
import { expect, test } from './fixtures'
import {
  getAppTabs,
  getGrid,
  getGridCell,
  getGridRow,
  getSnackbar,
} from './selectors'

const addResaleSet = async (page: Page) => {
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

const editResaleSetName = async (page: Page) => {
  await page.getByRole('button', { name: 'Edit 99101' }).click()
  const editResaleSetDialog = page.getByRole('dialog', { name: 'Edit 99101' })
  await editResaleSetDialog
    .getByLabel(/^Name/)
    .fill('Mock Millennium Falcon, renamed')
  await editResaleSetDialog.getByRole('button', { name: 'Save' }).click()
  return editResaleSetDialog
}

test.describe('resale sets as owner', () => {
  test.use({ role: 'owner' })

  test('adds a resale set', async ({ namespace, rolePage: page }) => {
    await page.goto('/resale-sets')
    await expect(await addResaleSet(page)).toBeHidden()
    const resaleSetsGrid = getGrid({ name: 'Resale sets', page })
    await expect(
      getGridRow({ grid: resaleSetsGrid, itemId: 99103 })
    ).toBeVisible()
    expect(await readItemIds({ namespace, path: 'resaleSets' })).toContain(
      '99103'
    )
  })

  test('edits a resale set', async ({ namespace, rolePage: page }) => {
    await page.goto('/resale-sets')
    await expect(await editResaleSetName(page)).toBeHidden()
    const resaleSetsGrid = getGrid({ name: 'Resale sets', page })
    await expect(
      await getGridCell({ column: 'Name', grid: resaleSetsGrid, itemId: 99101 })
    ).toHaveText('Mock Millennium Falcon, renamed')
    expect(await readDatabase({ namespace, path: 'resaleSets/0/name' })).toBe(
      'Mock Millennium Falcon, renamed'
    )
  })

  test('deletes a resale set', async ({ namespace, rolePage: page }) => {
    await page.goto('/resale-sets')
    await confirmDelete({ itemId: 99101, page })
    const resaleSetsGrid = getGrid({ name: 'Resale sets', page })
    await expect(
      getGridRow({ grid: resaleSetsGrid, itemId: 99101 })
    ).toHaveCount(0)
    expect(await readItemIds({ namespace, path: 'resaleSets' })).toEqual([
      '99102-1',
    ])
  })

  for (const { action, run } of [
    { action: 'adding', run: addResaleSet },
    { action: 'editing', run: editResaleSetName },
  ]) {
    test(`keeps the form open with an error when ${action} fails`, async ({
      rolePage: page,
    }) => {
      await page.goto('/resale-sets')
      await failNextRequest({ page, path: 'resaleSets' })
      const resaleSetDialog = await run(page)
      await expect(
        resaleSetDialog.getByText('Unable to save the resale set')
      ).toBeVisible()
    })
  }

  test('shows a snackbar when deleting fails', async ({ rolePage: page }) => {
    await page.goto('/resale-sets')
    await failNextRequest({ page, path: 'resaleSets' })
    await confirmDelete({ itemId: 99101, page })
    await expect(getSnackbar(page)).toHaveText(
      'Unable to delete the resale set'
    )
  })
})

for (const role of ['otherUser', 'anonymous'] as const) {
  test.describe(`resale sets as ${role}`, () => {
    test.use({ role })

    test('has no tab and sends the page back to sets', async ({
      rolePage: page,
    }) => {
      await page.goto('/sets')
      const appTabs = getAppTabs(page)
      await expect(appTabs.getByRole('tab', { name: 'Sets' })).toBeVisible()
      await expect(
        appTabs.getByRole('tab', { name: 'Resale sets' })
      ).toHaveCount(0)
      await page.goto('/resale-sets')
      await expect(page).toHaveURL(/\/sets$/)
    })
  })
}
