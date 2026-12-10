import type { Locator } from '@playwright/test'

import { failNextRequest, waitForSave } from './emulators'
import { expect, test } from './fixtures'
import {
  getAppTabs,
  getGrid,
  getGridCell,
  getGridRow,
  getSnackbar,
} from './selectors'

const editGridCell = async ({
  cell,
  value,
}: {
  cell: Locator
  value: string
}) => {
  await cell.dblclick()
  const cellEditor = cell.getByRole('spinbutton').or(cell.getByRole('textbox'))
  await cellEditor.fill(value)
  await cellEditor.press('Enter')
}

test.describe('loose minifigs as owner', () => {
  test.use({ role: 'owner' })

  test('adds a loose minifig', async ({ rolePage: page }) => {
    await page.goto('/loose-minifigs')
    await page.getByRole('link', { name: 'Add loose minifig' }).click()
    const addLooseMinifigDialog = page.getByRole('dialog', {
      name: 'Add a loose minifig',
    })
    await addLooseMinifigDialog
      .getByRole('combobox', { name: /^Minifig/ })
      .fill('sw0001a')
    await page.getByRole('option', { name: /^sw0001a/ }).click()
    await addLooseMinifigDialog.getByLabel(/^Quantity/).fill('2')
    await addLooseMinifigDialog.getByLabel(/^Unit bought price/).fill('10')
    await addLooseMinifigDialog.getByLabel(/^Unit market value/).fill('15')
    await addLooseMinifigDialog
      .getByRole('button', { name: 'Add a loose minifig' })
      .click()
    await expect(addLooseMinifigDialog).toBeHidden()

    const looseMinifigsGrid = getGrid({ name: 'Loose minifigs', page })
    const addedRow = getGridRow({ grid: looseMinifigsGrid, itemId: 'sw0001a' })
    await expect(addedRow).toBeVisible()

    await page.reload()
    await expect(addedRow).toBeVisible()
  })

  test('edits a loose quantity', async ({ rolePage: page }) => {
    await page.goto('/loose-minifigs')
    const looseMinifigsGrid = getGrid({ name: 'Loose minifigs', page })
    const looseMinifigsSaved = waitForSave({ page, path: 'looseMinifigs' })
    await editGridCell({
      cell: await getGridCell({
        column: 'Loose qty',
        grid: looseMinifigsGrid,
        itemId: 'sw0004',
      }),
      value: '5',
    })
    await looseMinifigsSaved

    await page.reload()
    await expect(
      await getGridCell({
        column: 'Loose qty',
        grid: looseMinifigsGrid,
        itemId: 'sw0004',
      })
    ).toHaveText('5')
  })

  test('deletes a loose minifig by setting its quantity to 0', async ({
    rolePage: page,
  }) => {
    await page.goto('/loose-minifigs')
    const looseMinifigsGrid = getGrid({ name: 'Loose minifigs', page })
    const looseMinifigsSaved = waitForSave({ page, path: 'looseMinifigs' })
    await editGridCell({
      cell: await getGridCell({
        column: 'Loose qty',
        grid: looseMinifigsGrid,
        itemId: 'sw0004',
      }),
      value: '0',
    })
    const deletedRow = getGridRow({ grid: looseMinifigsGrid, itemId: 'sw0004' })
    await expect(deletedRow).toHaveCount(0)
    await looseMinifigsSaved

    await page.reload()
    await expect(
      getGridRow({ grid: looseMinifigsGrid, itemId: 'sw1200' })
    ).toBeVisible()
    await expect(deletedRow).toHaveCount(0)
  })

  test('shows a snackbar when an edit fails', async ({ rolePage: page }) => {
    await page.goto('/loose-minifigs')
    await failNextRequest({ page, path: 'looseMinifigs' })
    const looseQuantityCell = await getGridCell({
      column: 'Loose qty',
      grid: getGrid({ name: 'Loose minifigs', page }),
      itemId: 'sw0004',
    })
    await editGridCell({ cell: looseQuantityCell, value: '5' })
    await expect(getSnackbar(page)).toHaveText(
      'Unable to edit the loose minifig'
    )
    await expect(looseQuantityCell).toHaveText('2')
  })
})

for (const role of ['otherUser', 'anonymous'] as const) {
  test.describe(`loose minifigs as ${role}`, () => {
    test.use({ role })

    test('has no tab and sends the page back to minifigs', async ({
      rolePage: page,
    }) => {
      await page.goto('/minifigs')
      const appTabs = getAppTabs(page)
      await expect(appTabs.getByRole('tab', { name: 'Minifigs' })).toBeVisible()
      await expect(
        appTabs.getByRole('tab', { name: 'Loose minifigs' })
      ).toHaveCount(0)
      await page.goto('/loose-minifigs')
      await expect(page).toHaveURL(/\/minifigs$/)
    })
  })
}
