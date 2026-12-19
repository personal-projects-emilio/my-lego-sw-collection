import type { Page } from '@playwright/test'

import {
  addMinifig,
  getLooseMinifigRow,
  getOwnedCell,
  renameSw1200,
} from './helpers/minifigs'
import {
  confirmDelete,
  openEditDialog,
  pickOption,
  pickSearchedOption,
  pickTimelineOption,
} from './support/actions'
import { failNextRequest, saveAndWait, waitForSave } from './support/emulators'
import { expect, roleCases, test } from './support/fixtures'
import { getGrid, getGridCell, getGridRow } from './support/grid'
import { getSnackbar } from './support/selectors'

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

  test('renames it in its sets and the loose copy too', async ({
    rolePage: page,
  }) => {
    await page.goto('/minifigs')
    const owned = await (
      await getOwnedCell({ itemId: 'sw1200', page })
    ).innerText()
    await expect(await renameSw1200(page)).toBeHidden()
    await page.reload()
    await expect(await getOwnedCell({ itemId: 'sw1200a', page })).toHaveText(
      owned
    )
    await expect(
      await getLooseMinifigRow({ itemId: 'sw1200a', page })
    ).toBeVisible()
  })

  test('deletes the loose copy too', async ({ rolePage: page }) => {
    await page.goto('/minifigs')
    await saveAndWait({
      page,
      path: 'looseMinifigs',
      run: () => confirmDelete({ itemId: 'sw0004', page }),
    })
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
    test(`reports once and changes nothing when ${name}`, async ({
      rolePage: page,
    }) => {
      await page.goto('/minifigs')
      const owned = await (
        await getOwnedCell({ itemId: 'sw1200', page })
      ).innerText()
      await failNextRequest({ page, path })
      await run(page)
      const snackbar = getSnackbar(page)
      await expect(snackbar).toHaveText(message)
      // A second message would take the place of the first one
      await snackbar.getByRole('button', { name: 'Close' }).click()
      await expect(snackbar).toHaveCount(0)

      await page
        .getByRole('dialog')
        .getByRole('button', { name: 'Cancel' })
        .click()
      const expectUnchanged = async () => {
        await expect(await getOwnedCell({ itemId: 'sw1200', page })).toHaveText(
          owned
        )
        const grid = getGrid({ name: 'Minifigs', page })
        for (const itemId of ['sw0002', 'sw1200a'])
          await expect(getGridRow({ grid, itemId })).toHaveCount(0)
      }
      await expectUnchanged()
      await page.reload()
      await expectUnchanged()
      await expect(
        await getLooseMinifigRow({ itemId: 'sw1200', page })
      ).toBeVisible()
    })
  }

  test('says so when the undo of a failed rename fails too', async ({
    rolePage: page,
  }) => {
    await page.goto('/minifigs')
    await failNextRequest({ page, path: 'minifigs' })
    await failNextRequest({ page, path: 'sets', skip: 1 })
    await renameSw1200(page)
    await expect(getSnackbar(page)).toHaveText(
      'The change was only partly saved, so the saved data was reloaded'
    )
  })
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
    await pickSearchedOption({
      container: addMinifigDialog,
      field: /^Character Name/,
      option: 'Han Solo',
      search: 'Han Solo',
    })
    await pickOption({
      container: addMinifigDialog,
      field: 'Tags',
      option: /^Jedi$/,
    })
    await page.keyboard.press('Escape')
    await pickTimelineOption({
      container: addMinifigDialog,
      option: /A New Hope/,
    })
    await saveAndWait({
      page,
      path: 'minifigs',
      run: () => submitButton.click(),
    })

    await page.reload()
    const editSw0002Dialog = await openEditDialog({ itemId: 'sw0002', page })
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

    const editSw0004Dialog = await openEditDialog({ itemId: 'sw0004', page })
    await pickSearchedOption({
      container: editSw0004Dialog,
      field: /^Character Name/,
      option: 'Anakin Skywalker',
      search: 'Anakin Skywalker',
    })
    const tagsField = editSw0004Dialog.getByRole('combobox', { name: 'Tags' })
    await tagsField.click()
    await tagsField.press('Backspace')
    await page.getByRole('option', { name: 'Jedi › Luke Skywalker' }).click()
    await page.keyboard.press('Escape')
    await saveAndWait({
      page,
      path: 'minifigs',
      run: () =>
        editSw0004Dialog.getByRole('button', { name: 'Edit sw0004' }).click(),
    })

    await page.reload()
    await openEditDialog({ itemId: 'sw0004', page })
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
