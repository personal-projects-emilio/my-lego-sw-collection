import {
  addResaleSet,
  editResaleSetName,
  expectResaleSetsUnchanged,
} from './helpers/resaleSets'
import { confirmDelete, openEditDialog, pickOption } from './support/actions'
import { failNextRequest, saveAndWait } from './support/emulators'
import { expect, test } from './support/fixtures'
import { getGrid, getGridCell, getGridRow } from './support/grid'
import { getSnackbar } from './support/selectors'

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
    await saveAndWait({
      page,
      path: 'resaleSets',
      run: () => confirmDelete({ itemId: 99101, page }),
    })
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
      await expectResaleSetsUnchanged(page)
    })
  }

  test('reports it and changes nothing when deleting fails', async ({
    rolePage: page,
  }) => {
    await page.goto('/resale-sets')
    await failNextRequest({ page, path: 'resaleSets' })
    await confirmDelete({ itemId: 99101, page })
    await expect(getSnackbar(page)).toHaveText(
      'Unable to delete the resale set'
    )
    await expectResaleSetsUnchanged(page)
  })
})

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
    await pickOption({
      container: addResaleSetDialog,
      field: 'Set condition',
      option: 'Opened',
    })
    await pickOption({
      container: addResaleSetDialog,
      field: 'Box condition',
      option: 'No box',
    })
    await saveAndWait({
      page,
      path: 'resaleSets',
      run: () => submitButton.click(),
    })

    await page.reload()
    const editResaleSetDialog = await openEditDialog({ itemId: 99103, page })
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
