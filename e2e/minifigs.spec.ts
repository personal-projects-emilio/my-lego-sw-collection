import type { Page } from '@playwright/test'

import { confirmDelete } from './actions'
import { failNextRequest, readDatabase, readItemIds } from './emulators'
import { expect, roleCases, test } from './fixtures'
import { getGrid, getGridRow, getSnackbar } from './selectors'

const addMinifig = async (page: Page) => {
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

const editMinifigId = async ({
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

const renameSw1200 = (page: Page) =>
  editMinifigId({ newId: 'sw1200a', page, previousId: 'sw1200' })

for (const { role, isSaved } of roleCases) {
  test.describe(`minifigs as ${role}`, () => {
    test.use({ role })

    test('adds a minifig', async ({ namespace, rolePage: page }) => {
      await page.goto('/minifigs')
      await expect(await addMinifig(page)).toBeHidden()

      const minifigsGrid = getGrid({ name: 'Minifigs', page })
      const addedRow = getGridRow({ grid: minifigsGrid, itemId: 'sw0002' })
      await expect(addedRow).toBeVisible()
      await expect(getSnackbar(page)).toBeHidden()
      const savedIds = await readItemIds({ namespace, path: 'minifigs' })
      expect(savedIds.includes('sw0002')).toBe(isSaved)

      await page.reload()
      await expect(
        getGridRow({ grid: minifigsGrid, itemId: 'sw0004' })
      ).toBeVisible()
      await expect(addedRow).toHaveCount(isSaved ? 1 : 0)
    })

    test('renames a minifig in its sets and loose copies', async ({
      namespace,
      rolePage: page,
    }) => {
      await page.goto('/minifigs')
      await expect(await renameSw1200(page)).toBeHidden()

      const minifigsGrid = getGrid({ name: 'Minifigs', page })
      const renamedRow = getGridRow({ grid: minifigsGrid, itemId: 'sw1200a' })
      await expect(renamedRow).toBeVisible()
      const savedSetMinifigId = await readDatabase({
        namespace,
        path: 'sets/3/content/minifigs/0/id',
      })
      const savedLooseIds = await readItemIds({
        namespace,
        path: 'looseMinifigs',
      })
      expect(savedSetMinifigId).toBe(isSaved ? 'sw1200a' : 'sw1200')
      expect(savedLooseIds.includes('sw1200a')).toBe(isSaved)

      await page.reload()
      await expect(
        getGridRow({ grid: minifigsGrid, itemId: 'sw0004' })
      ).toBeVisible()
      await expect(renamedRow).toHaveCount(isSaved ? 1 : 0)
    })

    test('deletes a minifig', async ({ namespace, rolePage: page }) => {
      await page.goto('/minifigs')
      await confirmDelete({ itemId: 'sw0004', page })

      const minifigsGrid = getGrid({ name: 'Minifigs', page })
      const deletedRow = getGridRow({ grid: minifigsGrid, itemId: 'sw0004' })
      await expect(deletedRow).toHaveCount(0)
      const savedIds = await readItemIds({ namespace, path: 'minifigs' })
      const savedLooseIds = await readItemIds({
        namespace,
        path: 'looseMinifigs',
      })
      expect(savedIds.includes('sw0004')).toBe(!isSaved)
      expect(savedLooseIds.includes('sw0004')).toBe(!isSaved)

      await page.reload()
      await expect(
        getGridRow({ grid: minifigsGrid, itemId: 'sw1200' })
      ).toBeVisible()
      await expect(deletedRow).toHaveCount(isSaved ? 0 : 1)
    })
  })
}

test.describe('minifigs save errors', () => {
  test.use({ role: 'owner' })

  const errorCases = [
    {
      name: 'adding',
      path: 'minifigs',
      message: 'Unable to add the minifig',
      run: addMinifig,
    },
    {
      name: 'renaming fails on the minifigs',
      path: 'minifigs',
      message: 'Unable to edit the minifig',
      run: renameSw1200,
    },
    {
      name: 'renaming fails on the sets',
      path: 'sets',
      message: 'Unable to edit the minifig',
      run: renameSw1200,
    },
    {
      name: 'renaming fails on the loose minifigs',
      path: 'looseMinifigs',
      message: 'Unable to edit the minifig',
      run: renameSw1200,
    },
    {
      name: 'deleting fails on the minifigs',
      path: 'minifigs',
      message: 'Unable to delete the minifig',
      run: (page) => confirmDelete({ itemId: 'sw1200', page }),
    },
    {
      name: 'deleting fails on the loose minifigs',
      path: 'looseMinifigs',
      message: 'Unable to delete the minifig',
      run: (page) => confirmDelete({ itemId: 'sw1200', page }),
    },
  ] satisfies {
    name: string
    path: string
    message: string
    run: (page: Page) => Promise<unknown>
  }[]

  for (const { name, path, message, run } of errorCases) {
    test(`reports once when ${name}`, async ({ rolePage: page }) => {
      await page.goto('/minifigs')
      await failNextRequest({ page, path })
      await run(page)
      await expect(getSnackbar(page)).toHaveText(message)
      await expect(getSnackbar(page)).toHaveCount(1)
    })
  }
})
