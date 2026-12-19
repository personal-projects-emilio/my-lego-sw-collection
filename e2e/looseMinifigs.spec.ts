import { pickSearchedOption } from './support/actions'
import { failNextRequest, saveAndWait } from './support/emulators'
import { expect, test } from './support/fixtures'
import { editGridCell, getGrid, getGridCell, getGridRow } from './support/grid'
import { getSnackbar } from './support/selectors'

test.describe('loose minifigs as owner', () => {
  test.use({ role: 'owner' })

  test('adds a loose minifig', async ({ rolePage: page }) => {
    await page.goto('/loose-minifigs')
    await page.getByRole('link', { name: 'Add loose minifig' }).click()
    const addLooseMinifigDialog = page.getByRole('dialog', {
      name: 'Add a loose minifig',
    })
    await pickSearchedOption({
      container: addLooseMinifigDialog,
      field: /^Minifig/,
      option: /^sw0001a/,
      search: 'sw0001a',
    })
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
    const looseQuantityCell = await getGridCell({
      column: 'Loose qty',
      grid: looseMinifigsGrid,
      itemId: 'sw0004',
    })
    await saveAndWait({
      page,
      path: 'looseMinifigs',
      run: () => editGridCell({ cell: looseQuantityCell, value: '5' }),
    })

    await page.reload()
    await expect(looseQuantityCell).toHaveText('5')
  })

  test('deletes a loose minifig by setting its quantity to 0', async ({
    rolePage: page,
  }) => {
    await page.goto('/loose-minifigs')
    const looseMinifigsGrid = getGrid({ name: 'Loose minifigs', page })
    const looseQuantityCell = await getGridCell({
      column: 'Loose qty',
      grid: looseMinifigsGrid,
      itemId: 'sw0004',
    })
    await saveAndWait({
      page,
      path: 'looseMinifigs',
      run: () => editGridCell({ cell: looseQuantityCell, value: '0' }),
    })
    const deletedRow = getGridRow({ grid: looseMinifigsGrid, itemId: 'sw0004' })
    await expect(deletedRow).toHaveCount(0)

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
