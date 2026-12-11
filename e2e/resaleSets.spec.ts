import type { Page } from '@playwright/test'

import { confirmDelete } from './actions'
import { failNextRequest, waitForSave } from './emulators'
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

  test('adds a resale set', async ({ rolePage: page }) => {
    await page.goto('/resale-sets')
    await expect(await addResaleSet(page)).toBeHidden()
    const addedRow = getGridRow({
      grid: getGrid({ name: 'Resale sets', page }),
      itemId: 99103,
    })
    await expect(addedRow).toBeVisible()

    await page.reload()
    await expect(addedRow).toBeVisible()
  })

  test('edits a resale set', async ({ rolePage: page }) => {
    await page.goto('/resale-sets')
    await expect(await editResaleSetName(page)).toBeHidden()

    await page.reload()
    await expect(
      await getGridCell({
        column: 'Name',
        grid: getGrid({ name: 'Resale sets', page }),
        itemId: 99101,
      })
    ).toHaveText('Mock Millennium Falcon, renamed')
  })

  test('deletes a resale set', async ({ rolePage: page }) => {
    await page.goto('/resale-sets')
    const resaleSetsSaved = waitForSave({ page, path: 'resaleSets' })
    await confirmDelete({ itemId: 99101, page })
    await resaleSetsSaved
    const resaleSetsGrid = getGrid({ name: 'Resale sets', page })
    const deletedRow = getGridRow({ grid: resaleSetsGrid, itemId: 99101 })
    await expect(deletedRow).toHaveCount(0)

    await page.reload()
    await expect(
      getGridRow({ grid: resaleSetsGrid, itemId: '99102-1' })
    ).toBeVisible()
    await expect(deletedRow).toHaveCount(0)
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

test.describe('resale set form as owner', () => {
  test.use({ role: 'owner' })

  test('shows every error, then saves every field', async ({
    rolePage: page,
  }) => {
    await page.goto('/resale-sets')
    await page.getByRole('link', { name: 'Add resale set' }).click()
    const addResaleSetDialog = page.getByRole('dialog', {
      name: 'Add a resale set',
    })
    const submitButton = addResaleSetDialog.getByRole('button', {
      name: 'Add a resale set',
    })

    await addResaleSetDialog.getByLabel('Official price').fill('-1')
    await addResaleSetDialog.getByLabel(/^Quantity bought/).fill('')
    await addResaleSetDialog.getByLabel(/^Quantity sold/).fill('-1')
    await addResaleSetDialog.getByLabel('Unit selling price').fill('-1')
    await submitButton.click()
    for (const message of [
      'Name is required',
      'Official price can not be negative',
      'Quantity bought is required',
      'Unit bought price must be greater than 0',
      'Quantity sold can not be negative',
      'Unit selling price can not be negative',
    ])
      await expect(
        addResaleSetDialog.getByText(message, { exact: true })
      ).toBeVisible()

    await addResaleSetDialog.getByLabel(/^Set id/).fill('99101')
    await addResaleSetDialog.getByLabel(/^Name/).fill('Mock Slave I')
    await addResaleSetDialog.getByLabel('Official price').fill('60')
    await addResaleSetDialog.getByLabel(/^Quantity bought/).fill('0')
    await addResaleSetDialog.getByLabel(/^Unit bought price/).fill('50')
    await addResaleSetDialog.getByLabel(/^Quantity sold/).fill('1')
    await addResaleSetDialog.getByLabel('Unit selling price').fill('80')
    await submitButton.click()
    await expect(
      addResaleSetDialog.getByText('Quantity bought must be at least 1')
    ).toBeVisible()

    await addResaleSetDialog.getByLabel(/^Quantity bought/).fill('1')
    await addResaleSetDialog.getByLabel(/^Quantity sold/).fill('2')
    await submitButton.click()
    await expect(
      addResaleSetDialog.getByText('This set already exists')
    ).toBeVisible()
    await expect(
      addResaleSetDialog.getByText('You can not sell more than you bought')
    ).toBeVisible()

    await addResaleSetDialog.getByLabel(/^Set id/).fill('99103')
    await addResaleSetDialog.getByLabel(/^Quantity bought/).fill('3')
    await addResaleSetDialog.getByLabel('French name').fill('Faux Esclave I')
    await addResaleSetDialog.getByLabel('Location').fill('Garage')
    await addResaleSetDialog.getByRole('checkbox', { name: 'Retired' }).check()
    await addResaleSetDialog
      .getByRole('combobox', { name: 'Set condition' })
      .click()
    await page.getByRole('option', { name: 'Opened' }).click()
    await addResaleSetDialog
      .getByRole('combobox', { name: 'Box condition' })
      .click()
    await page.getByRole('option', { name: 'No box' }).click()
    const resaleSetsSaved = waitForSave({ page, path: 'resaleSets' })
    await submitButton.click()
    await resaleSetsSaved

    await page.reload()
    await page.getByRole('button', { name: 'Edit 99103' }).click()
    const editResaleSetDialog = page.getByRole('dialog', { name: 'Edit 99103' })
    for (const [label, value] of [
      [/^Name/, 'Mock Slave I'],
      ['French name', 'Faux Esclave I'],
      ['Official price', '60'],
      [/^Quantity bought/, '3'],
      [/^Unit bought price/, '50'],
      [/^Quantity sold/, '2'],
      ['Unit selling price', '80'],
      ['Location', 'Garage'],
    ] as const)
      await expect(editResaleSetDialog.getByLabel(label)).toHaveValue(value)
    await expect(
      editResaleSetDialog.getByRole('checkbox', { name: 'Retired' })
    ).toBeChecked()
    await expect(
      editResaleSetDialog.getByRole('combobox', { name: 'Set condition' })
    ).toHaveText('Opened')
    await expect(
      editResaleSetDialog.getByRole('combobox', { name: 'Box condition' })
    ).toHaveText('No box')
  })
})
