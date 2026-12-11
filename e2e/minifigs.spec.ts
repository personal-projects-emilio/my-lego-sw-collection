import type { Page } from '@playwright/test'

import { confirmDelete } from './actions'
import { failNextRequest, waitForSave } from './emulators'
import { expect, roleCases, test } from './fixtures'
import { getGrid, getGridCell, getGridRow, getSnackbar } from './selectors'

const getLooseMinifigRow = async ({
  itemId,
  page,
}: {
  itemId: string
  page: Page
}) => {
  await page.goto('/loose-minifigs')
  return getGridRow({ grid: getGrid({ name: 'Loose minifigs', page }), itemId })
}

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

    test('adds a minifig', async ({ rolePage: page }) => {
      await page.goto('/minifigs')
      await expect(await addMinifig(page)).toBeHidden()

      const minifigsGrid = getGrid({ name: 'Minifigs', page })
      const addedRow = getGridRow({ grid: minifigsGrid, itemId: 'sw0002' })
      await expect(addedRow).toBeVisible()
      await expect(getSnackbar(page)).toBeHidden()

      await page.reload()
      await expect(
        getGridRow({ grid: minifigsGrid, itemId: 'sw0004' })
      ).toBeVisible()
      await expect(addedRow).toHaveCount(isSaved ? 1 : 0)
    })

    test('renames a minifig', async ({ rolePage: page }) => {
      await page.goto('/minifigs')
      await expect(await renameSw1200(page)).toBeHidden()

      const minifigsGrid = getGrid({ name: 'Minifigs', page })
      const renamedRow = getGridRow({ grid: minifigsGrid, itemId: 'sw1200a' })
      await expect(renamedRow).toBeVisible()

      await page.reload()
      await expect(
        getGridRow({ grid: minifigsGrid, itemId: 'sw0004' })
      ).toBeVisible()
      await expect(renamedRow).toHaveCount(isSaved ? 1 : 0)
    })

    test('deletes a minifig', async ({ rolePage: page }) => {
      await page.goto('/minifigs')
      const minifigsSaved = isSaved && waitForSave({ page, path: 'minifigs' })
      await confirmDelete({ itemId: 'sw0004', page })
      await minifigsSaved

      const minifigsGrid = getGrid({ name: 'Minifigs', page })
      const deletedRow = getGridRow({ grid: minifigsGrid, itemId: 'sw0004' })
      await expect(deletedRow).toHaveCount(0)

      await page.reload()
      await expect(
        getGridRow({ grid: minifigsGrid, itemId: 'sw1200' })
      ).toBeVisible()
      await expect(deletedRow).toHaveCount(isSaved ? 0 : 1)
    })
  })
}

test.describe('minifig cascades as owner', () => {
  test.use({ role: 'owner' })

  test('renames the loose copy too', async ({ rolePage: page }) => {
    await page.goto('/minifigs')
    await expect(await renameSw1200(page)).toBeHidden()
    await expect(
      await getLooseMinifigRow({ itemId: 'sw1200a', page })
    ).toBeVisible()
  })

  test('deletes the loose copy too', async ({ rolePage: page }) => {
    await page.goto('/minifigs')
    const looseMinifigsSaved = waitForSave({ page, path: 'looseMinifigs' })
    await confirmDelete({ itemId: 'sw0004', page })
    await looseMinifigsSaved
    await expect(
      getGridRow({
        grid: getGrid({ name: 'Minifigs', page }),
        itemId: 'sw0004',
      })
    ).toHaveCount(0)
    await expect(
      await getLooseMinifigRow({ itemId: 'sw1200', page })
    ).toBeVisible()
    await expect(
      await getLooseMinifigRow({ itemId: 'sw0004', page })
    ).toHaveCount(0)
  })
})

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

test.describe('minifig form as owner', () => {
  test.use({ role: 'owner' })

  test('shows every error, then saves every field', async ({
    rolePage: page,
  }) => {
    await page.goto('/minifigs')
    await page.getByRole('link', { name: 'Add minifig' }).click()
    const addMinifigDialog = page.getByRole('dialog', { name: 'Add a minifig' })
    const submitButton = addMinifigDialog.getByRole('button', {
      name: 'Add a minifig',
    })

    await submitButton.click()
    await expect(
      addMinifigDialog.getByText('Id is required', { exact: true })
    ).toBeVisible()
    await expect(
      addMinifigDialog.getByText('Name is required', { exact: true })
    ).toBeVisible()
    await expect(
      addMinifigDialog.getByText('Character name is required')
    ).toBeVisible()

    await addMinifigDialog.getByLabel(/^Id/).fill('han')
    await expect(
      addMinifigDialog.getByText(/This need to be a minifig id/)
    ).toBeVisible()
    await addMinifigDialog.getByLabel(/^Id/).fill('sw0004')
    await expect(
      addMinifigDialog.getByText('This minifig already exists')
    ).toBeVisible()

    await addMinifigDialog.getByLabel(/^Id/).fill('sw0002')
    await addMinifigDialog.getByLabel(/^Name/).fill('Mock Han Solo')
    await addMinifigDialog
      .getByRole('combobox', { name: /^Character Name/ })
      .fill('Han Solo')
    await page.getByRole('option', { name: 'Han Solo' }).click()
    await addMinifigDialog.getByRole('combobox', { name: 'Tags' }).click()
    await page.getByRole('option', { name: 'Jedi', exact: true }).click()
    await page.keyboard.press('Escape')
    await addMinifigDialog.getByRole('combobox', { name: 'Timeline' }).click()
    await page
      .getByRole('group', { name: 'Timeline options' })
      .getByRole('button', { name: /A New Hope/ })
      .click()
    await page.keyboard.press('Escape')
    const addSaved = waitForSave({ page, path: 'minifigs' })
    await submitButton.click()
    await addSaved

    await page.reload()
    await page.getByRole('button', { name: 'Edit sw0002' }).click()
    const editSw0002Dialog = page.getByRole('dialog', { name: 'Edit sw0002' })
    await expect(editSw0002Dialog.getByLabel(/^Name/)).toHaveValue(
      'Mock Han Solo'
    )
    await expect(
      editSw0002Dialog.getByRole('combobox', { name: /^Character Name/ })
    ).toHaveValue('Han Solo')
    await expect(
      editSw0002Dialog.getByRole('button', { name: /Jedi/ })
    ).toBeVisible()
    await expect(
      editSw0002Dialog.getByRole('button', { name: /A New Hope/ })
    ).toBeVisible()
    await editSw0002Dialog.getByRole('button', { name: 'Cancel' }).click()

    await page.getByRole('button', { name: 'Edit sw0004' }).click()
    const editSw0004Dialog = page.getByRole('dialog', { name: 'Edit sw0004' })
    await editSw0004Dialog
      .getByRole('combobox', { name: /^Character Name/ })
      .fill('Anakin Skywalker')
    await page.getByRole('option', { name: 'Anakin Skywalker' }).click()
    const tagsField = editSw0004Dialog.getByRole('combobox', { name: 'Tags' })
    await tagsField.click()
    await tagsField.press('Backspace')
    await page.getByRole('option', { name: 'Jedi › Luke Skywalker' }).click()
    await page.keyboard.press('Escape')
    const editSaved = waitForSave({ page, path: 'minifigs' })
    await editSw0004Dialog.getByRole('button', { name: 'Edit sw0004' }).click()
    await editSaved

    await page.reload()
    await page.getByRole('button', { name: 'Edit sw0004' }).click()
    await expect(
      editSw0004Dialog.getByRole('combobox', { name: /^Character Name/ })
    ).toHaveValue('Anakin Skywalker')
    await expect(
      editSw0004Dialog.getByRole('button', { name: /Luke Skywalker/ })
    ).toBeVisible()
    await expect(
      editSw0004Dialog.getByRole('button', { name: /Darth Vader/ })
    ).toHaveCount(0)
  })

  test('lists where each minifig is owned', async ({ rolePage: page }) => {
    await page.goto('/minifigs')
    const ownedCell = await getGridCell({
      column: 'Owned',
      grid: getGrid({ name: 'Minifigs', page }),
      itemId: 'sw0004',
    })
    await ownedCell.getByText(/\d/).hover()
    const ownedTooltip = page.getByRole('tooltip')
    await expect(
      ownedTooltip.getByRole('row').filter({ hasText: '99002-2' })
    ).toBeVisible()
    await expect(
      ownedTooltip.getByRole('row').filter({ hasText: 'Loose' })
    ).toContainText('2')
  })
})
