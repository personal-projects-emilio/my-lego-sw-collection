import type { Page } from '@playwright/test'

import { confirmDelete } from './actions'
import { failNextRequest, readDatabase, readItemIds } from './emulators'
import { expect, roleCases, test } from './fixtures'
import { getGrid, getGridCell, getGridRow, getSnackbar } from './selectors'

const addSet = async (page: Page) => {
  await page.getByRole('link', { name: 'Add set' }).click()
  const addSetDialog = page.getByRole('dialog', { name: 'Add a set' })
  await addSetDialog.getByLabel(/^Id/).fill('99009')
  await addSetDialog.getByLabel(/^Name/).fill('Mock Y-wing')
  await addSetDialog
    .getByRole('combobox', { name: /^Subtheme/ })
    .fill('Original')
  await page.getByRole('option', { name: 'Original Trilogy' }).click()
  await addSetDialog.getByLabel(/^Location/).fill('Shelf D')
  await addSetDialog.getByRole('button', { name: 'Add a set' }).click()
  return addSetDialog
}

const editSetName = async ({
  name,
  page,
  setId,
}: {
  name: string
  page: Page
  setId: number | string
}) => {
  await page.getByRole('button', { name: `Edit ${setId}` }).click()
  const editSetDialog = page.getByRole('dialog', { name: `Edit ${setId}` })
  await editSetDialog.getByLabel(/^Name/).fill(name)
  await editSetDialog.getByRole('button', { name: `Edit ${setId}` }).click()
  return editSetDialog
}

for (const { role, isSaved } of roleCases) {
  test.describe(`sets as ${role}`, () => {
    test.use({ role })

    test('adds a set', async ({ namespace, rolePage: page }) => {
      await page.goto('/sets')
      await expect(await addSet(page)).toBeHidden()

      const setsGrid = getGrid({ name: 'Sets', page })
      await expect(
        await getGridCell({ column: 'Name', grid: setsGrid, itemId: 99009 })
      ).toHaveText('Mock Y-wing')
      await expect(getSnackbar(page)).toBeHidden()
      expect(
        (await readItemIds({ namespace, path: 'sets' })).includes('99009')
      ).toBe(isSaved)

      await page.reload()
      await expect(getGridRow({ grid: setsGrid, itemId: 99008 })).toBeVisible()
      await expect(getGridRow({ grid: setsGrid, itemId: 99009 })).toHaveCount(
        isSaved ? 1 : 0
      )
    })

    test('edits a set', async ({ namespace, rolePage: page }) => {
      await page.goto('/sets')
      const editSetDialog = await editSetName({
        name: 'Mock AT-AT, renamed',
        page,
        setId: 99005,
      })
      await expect(editSetDialog).toBeHidden()

      const setsGrid = getGrid({ name: 'Sets', page })
      await expect(
        await getGridCell({ column: 'Name', grid: setsGrid, itemId: 99005 })
      ).toHaveText('Mock AT-AT, renamed')
      const savedName = await readDatabase({ namespace, path: 'sets/2/name' })
      expect(savedName).toBe(isSaved ? 'Mock AT-AT, renamed' : 'Mock AT-AT')

      await page.reload()
      await expect(
        await getGridCell({ column: 'Name', grid: setsGrid, itemId: 99005 })
      ).toHaveText(isSaved ? 'Mock AT-AT, renamed' : 'Mock AT-AT')
    })

    test('deletes a set', async ({ namespace, rolePage: page }) => {
      await page.goto('/sets')
      await confirmDelete({ itemId: 99005, page })

      const setsGrid = getGrid({ name: 'Sets', page })
      await expect(getGridRow({ grid: setsGrid, itemId: 99005 })).toHaveCount(0)
      const savedIds = await readItemIds({ namespace, path: 'sets' })
      expect(savedIds.includes('99005')).toBe(!isSaved)

      await page.reload()
      await expect(getGridRow({ grid: setsGrid, itemId: 99008 })).toBeVisible()
      await expect(getGridRow({ grid: setsGrid, itemId: 99005 })).toHaveCount(
        isSaved ? 0 : 1
      )
    })
  })
}

test.describe('sets save errors', () => {
  test.use({ role: 'owner' })

  const errorCases = [
    { action: 'adding', message: 'Unable to add the set', run: addSet },
    {
      action: 'editing',
      message: 'Unable to edit the set',
      run: (page) =>
        editSetName({ name: 'Mock AT-AT, renamed', page, setId: 99005 }),
    },
    {
      action: 'deleting',
      message: 'Unable to delete the set',
      run: (page) => confirmDelete({ itemId: 99005, page }),
    },
  ] satisfies {
    action: string
    message: string
    run: (page: Page) => Promise<unknown>
  }[]

  for (const { action, message, run } of errorCases) {
    test(`shows a snackbar when ${action} fails`, async ({
      rolePage: page,
    }) => {
      await page.goto('/sets')
      await failNextRequest({ page, path: 'sets' })
      await run(page)
      await expect(getSnackbar(page)).toHaveText(message)
    })
  }

  test('queues two failures one after the other', async ({
    rolePage: page,
  }) => {
    await page.goto('/sets')
    await failNextRequest({ page, path: 'sets' })
    const addSetDialog = await addSet(page)
    await expect(getSnackbar(page)).toHaveText('Unable to add the set')
    await addSetDialog.getByRole('button', { name: 'Cancel' }).click()
    await failNextRequest({ page, path: 'sets' })
    await confirmDelete({ itemId: 99005, page })
    await page
      .getByRole('dialog', { name: 'Are you sure you want to delete 99005?' })
      .getByRole('button', { name: 'Cancel' })
      .click()

    const snackbar = getSnackbar(page)
    await expect(snackbar).toHaveText('Unable to add the set')
    await snackbar.getByRole('button', { name: 'Close' }).click()
    await expect(snackbar).toHaveText('Unable to delete the set')
    await snackbar.getByRole('button', { name: 'Close' }).click()
    await expect(snackbar).toBeHidden()
  })
})
