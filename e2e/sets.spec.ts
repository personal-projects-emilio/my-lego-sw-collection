import type { Page } from '@playwright/test'

import { addSet, editSetName } from './helpers/sets'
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
  test.describe(`sets as ${role}`, () => {
    test.use({ role })

    test('adds a set', async ({ rolePage: page }) => {
      await page.goto('/sets')
      await expect(await addSet(page)).toBeHidden()

      const setsGrid = getGrid({ name: 'Sets', page })
      await expect(
        await getGridCell({ column: 'Name', grid: setsGrid, itemId: 99009 })
      ).toHaveText('Mock Y-wing')
      await expect(getSnackbar(page)).toBeHidden()

      await page.reload()
      await expect(getGridRow({ grid: setsGrid, itemId: 99008 })).toBeVisible()
      await expect(getGridRow({ grid: setsGrid, itemId: 99009 })).toHaveCount(
        isSaved ? 1 : 0
      )
    })

    test('edits a set', async ({ rolePage: page }) => {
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

      await page.reload()
      await expect(
        await getGridCell({ column: 'Name', grid: setsGrid, itemId: 99005 })
      ).toHaveText(isSaved ? 'Mock AT-AT, renamed' : 'Mock AT-AT')
    })

    test('deletes a set', async ({ rolePage: page }) => {
      await page.goto('/sets')
      const setsSaved = isSaved && waitForSave({ page, path: 'sets' })
      await confirmDelete({ itemId: 99005, page })
      await setsSaved

      const setsGrid = getGrid({ name: 'Sets', page })
      await expect(getGridRow({ grid: setsGrid, itemId: 99005 })).toHaveCount(0)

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
    test(`reports it and changes nothing when ${action} fails`, async ({
      rolePage: page,
    }) => {
      await page.goto('/sets')
      await failNextRequest({ page, path: 'sets' })
      await run(page)
      await expect(getSnackbar(page)).toHaveText(message)

      await page
        .getByRole('dialog')
        .getByRole('button', { name: 'Cancel' })
        .click()
      const expectUnchanged = async () => {
        const grid = getGrid({ name: 'Sets', page })
        await expect(
          await getGridCell({ column: 'Name', grid, itemId: 99005 })
        ).toHaveText('Mock AT-AT')
        await expect(getGridRow({ grid, itemId: 99009 })).toHaveCount(0)
      }
      await expectUnchanged()
      await page.reload()
      await expectUnchanged()
    })
  }

  test('queues two failures one after the other', async ({
    rolePage: page,
  }) => {
    await page.goto('/sets')
    await failNextRequest({ page, path: 'sets' })
    const addSetDialog = await addSet(page)
    const snackbar = getSnackbar(page)
    await expect(snackbar).toHaveText('Unable to add the set')
    // MUI stops the auto-hide timer while the window is out of focus
    await page.evaluate(() => window.dispatchEvent(new Event('blur')))
    await addSetDialog.getByRole('button', { name: 'Cancel' }).click()
    await failNextRequest({ page, path: 'sets' })
    await confirmDelete({ itemId: 99005, page })
    await page
      .getByRole('dialog', { name: 'Are you sure you want to delete 99005?' })
      .getByRole('button', { name: 'Cancel' })
      .click()

    await expect(snackbar).toHaveText('Unable to add the set')
    await snackbar.getByRole('button', { name: 'Close' }).click()
    await expect(snackbar).toHaveText('Unable to delete the set')
    await snackbar.getByRole('button', { name: 'Close' }).click()
    await expect(snackbar).toBeHidden()
  })
})

test.describe('set form as owner', () => {
  test.use({ role: 'owner' })

  test('shows every error, then saves every field', async ({
    rolePage: page,
  }) => {
    await page.goto('/sets')
    await page.getByRole('link', { name: 'Add set' }).click()
    const addSetDialog = page.getByRole('dialog', { name: 'Add a set' })
    const submitButton = addSetDialog.getByRole('button', { name: 'Add a set' })

    await submitButton.click()
    await expect(addSetDialog.getByText('Id is required')).toBeVisible()
    await expect(addSetDialog.getByText('Name is required')).toBeVisible()

    await addSetDialog.getByLabel(/^Id/).fill('99005')
    await addSetDialog.getByLabel(/^Owned quantity/).fill('-1')
    await submitButton.click()
    await expect(
      addSetDialog.getByText('This set already exists')
    ).toBeVisible()
    await expect(
      addSetDialog.getByText('Owned quantity can not be negative')
    ).toBeVisible()

    await addSetDialog.getByLabel(/^Owned quantity/).fill('1')
    await submitButton.click()
    await expect(
      addSetDialog.getByText('Location is mandatory if you possess the set!')
    ).toBeVisible()

    await addSetDialog.getByLabel(/^Id/).fill('99009')
    await addSetDialog.getByLabel(/^Name/).fill('Mock Y-wing')
    await pickSearchedOption({
      container: addSetDialog,
      field: /^Subtheme/,
      option: 'Original Trilogy',
      search: 'Original',
    })
    await addSetDialog.getByLabel(/^Location/).fill('Shelf D')
    await addSetDialog.getByLabel('Notes').fill('Bought at a fair')
    await addSetDialog.getByLabel(/^Release Year/).fill('2023')
    await addSetDialog.getByRole('checkbox', { name: 'Retired' }).check()
    await addSetDialog.getByRole('checkbox', { name: 'Box' }).check()
    await addSetDialog.getByLabel('Parts quantity').fill('120')
    await addSetDialog.getByLabel(/^Bought/).fill('25')

    await pickOption({
      container: addSetDialog,
      field: 'Tags',
      option: /Starfighter/,
    })
    await page.keyboard.press('Escape')

    await pickTimelineOption({ container: addSetDialog, option: /A New Hope/ })

    await addSetDialog
      .getByRole('button', { name: 'Add minifigs to this set' })
      .click()
    const setMinifigDialog = page.getByRole('dialog', {
      name: 'Add a minifig to this set',
    })
    await setMinifigDialog.getByRole('button', { name: 'Add' }).click()
    await expect(
      setMinifigDialog.getByText('This field is required')
    ).toBeVisible()
    await pickSearchedOption({
      container: setMinifigDialog,
      field: /^Minifig id/,
      option: 'sw0001a',
      search: 'sw0001a',
    })
    await expect(setMinifigDialog.getByLabel('Character name')).toHaveValue(
      'Luke Skywalker'
    )
    await setMinifigDialog.getByLabel(/^Quantity/).fill('2')
    await setMinifigDialog
      .getByRole('checkbox', { name: 'At least one in frame' })
      .check()
    await setMinifigDialog.getByRole('button', { name: 'Add' }).click()

    await addSetDialog
      .getByRole('button', { name: 'Add minifigs to this set' })
      .click()
    await pickSearchedOption({
      container: setMinifigDialog,
      field: /^Minifig id/,
      option: 'sw0001a',
      search: 'sw0001a',
    })
    await setMinifigDialog.getByLabel(/^Quantity/).fill('1')
    await setMinifigDialog.getByRole('button', { name: 'Add' }).click()
    await expect(
      setMinifigDialog.getByText('This minifig is already in the list')
    ).toBeVisible()
    await setMinifigDialog.getByRole('button', { name: 'Cancel' }).click()

    await addSetDialog
      .getByRole('button', { name: 'Edit sw0001a from this set' })
      .click()
    const editSetMinifigDialog = page.getByRole('dialog', {
      name: 'Edit sw0001a from this set',
    })
    await editSetMinifigDialog.getByLabel(/^Quantity/).fill('3')
    await editSetMinifigDialog.getByRole('button', { name: 'Edit' }).click()
    await expect(addSetDialog.getByText('sw0001a (x3)')).toBeVisible()

    await saveAndWait({ page, path: 'sets', run: () => submitButton.click() })
    await expect(addSetDialog).toBeHidden()

    await page.reload()
    const editSetDialog = await openEditDialog({ itemId: 99009, page })
    await expect(editSetDialog.getByLabel(/^Name/)).toHaveValue('Mock Y-wing')
    await expect(
      editSetDialog.getByRole('combobox', { name: /^Subtheme/ })
    ).toHaveValue('Original Trilogy')
    await expect(editSetDialog.getByLabel(/^Location/)).toHaveValue('Shelf D')
    await expect(editSetDialog.getByLabel('Notes')).toHaveValue(
      'Bought at a fair'
    )
    await expect(editSetDialog.getByLabel(/^Release Year/)).toHaveValue('2023')
    await expect(editSetDialog.getByLabel(/^Owned quantity/)).toHaveValue('1')
    await expect(
      editSetDialog.getByRole('checkbox', { name: 'Retired' })
    ).toBeChecked()
    await expect(
      editSetDialog.getByRole('checkbox', { name: 'Box' })
    ).toBeChecked()
    await expect(editSetDialog.getByLabel('Parts quantity')).toHaveValue('120')
    await expect(editSetDialog.getByLabel(/^Bought/)).toHaveValue('25')
    await expect(
      editSetDialog.getByRole('button', { name: /Starfighter/ })
    ).toBeVisible()
    await expect(
      editSetDialog.getByRole('button', { name: /A New Hope/ })
    ).toBeVisible()
    await expect(editSetDialog.getByText('sw0001a (x3)')).toBeVisible()

    await editSetDialog
      .getByRole('button', { name: 'Delete sw0001a from this set' })
      .click()
    await editSetDialog.getByRole('checkbox', { name: 'Box' }).click()
    await expect(
      editSetDialog.getByRole('checkbox', { name: 'Box' })
    ).not.toBeChecked()
    await saveAndWait({
      page,
      path: 'sets',
      run: () =>
        editSetDialog.getByRole('button', { name: 'Edit 99009' }).click(),
    })

    await page.reload()
    await openEditDialog({ itemId: 99009, page })
    await expect(editSetDialog.getByText('sw0001a (x3)')).toHaveCount(0)
    await expect(
      editSetDialog.getByRole('checkbox', { name: 'Box' })
    ).not.toBeChecked()
  })
})
