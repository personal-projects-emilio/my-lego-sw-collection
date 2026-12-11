import type { Locator, Page } from '@playwright/test'

import { failNextRequest, waitForSave } from './emulators'
import { expect, roleCases, test } from './fixtures'
import { getGrid, getGridCell, getSnackbar } from './selectors'

const openTagsDrawer = async (page: Page) => {
  await page.goto('/sets/add')
  await page
    .getByRole('dialog', { name: 'Add a set' })
    .getByRole('button', { name: 'Edit the tag vocabulary' })
    .click()
  return page.getByRole('dialog', { name: /^Tags/ })
}

const getTagTree = (tagsDrawer: Locator) =>
  tagsDrawer.getByRole('list', { name: 'Tag tree' })

const addRootTag = async (tagsDrawer: Locator) => {
  await tagsDrawer.getByRole('button', { name: 'Add root' }).click()
  const tagLabelInput = tagsDrawer.getByRole('textbox', { name: 'Tag label' })
  await tagLabelInput.fill('Mock Bounty Hunters')
  await tagLabelInput.press('Enter')
}

const openTagActionsMenu = async ({
  label,
  page,
  tagsDrawer,
}: {
  label: string
  page: Page
  tagsDrawer: Locator
}) => {
  await tagsDrawer.getByRole('button', { name: `Actions for ${label}` }).click()
  return page.getByRole('menu')
}

for (const { role, isSaved } of roleCases) {
  test.describe(`tags as ${role}`, () => {
    test.use({ role })

    test('adds a root tag', async ({ rolePage: page }) => {
      const tagsDrawer = await openTagsDrawer(page)
      const tagsSaved = isSaved && waitForSave({ page, path: 'tags' })
      await addRootTag(tagsDrawer)
      await expect(
        getTagTree(tagsDrawer).getByText('Mock Bounty Hunters')
      ).toBeVisible()
      await tagsSaved

      const reopenedTagsDrawer = await openTagsDrawer(page)
      await expect(
        getTagTree(reopenedTagsDrawer).getByText('Exclusive', { exact: true })
      ).toBeVisible()
      await expect(
        getTagTree(reopenedTagsDrawer).getByText('Mock Bounty Hunters')
      ).toHaveCount(isSaved ? 1 : 0)
    })
  })
}

test.describe('tags as owner', () => {
  test.use({ role: 'owner' })

  test('renames a tag and undoes it', async ({ rolePage: page }) => {
    const tagsDrawer = await openTagsDrawer(page)
    const tagActionsMenu = await openTagActionsMenu({
      label: 'Exclusive',
      page,
      tagsDrawer,
    })
    await tagActionsMenu.getByRole('menuitem', { name: 'Rename' }).click()
    const tagLabelInput = tagsDrawer.getByRole('textbox', { name: 'Tag label' })
    await tagLabelInput.fill('Exclusive edition')
    await tagLabelInput.press('Enter')
    await expect(
      getTagTree(tagsDrawer).getByText('Exclusive edition')
    ).toBeVisible()

    const undoSaved = waitForSave({ page, path: 'tags' })
    await tagsDrawer.getByRole('button', { name: 'Undo' }).click()
    await expect(
      getTagTree(tagsDrawer).getByText('Exclusive', { exact: true })
    ).toBeVisible()
    await undoSaved

    const reopenedTagsDrawer = await openTagsDrawer(page)
    await expect(
      getTagTree(reopenedTagsDrawer).getByText('Exclusive', { exact: true })
    ).toBeVisible()
    await expect(
      getTagTree(reopenedTagsDrawer).getByText('Exclusive edition')
    ).toHaveCount(0)
  })

  test('deletes a tag and removes it from its sets', async ({
    rolePage: page,
  }) => {
    const tagsDrawer = await openTagsDrawer(page)
    await tagsDrawer.getByRole('button', { name: 'Expand all' }).click()
    const tagActionsMenu = await openTagActionsMenu({
      label: 'Starfighter',
      page,
      tagsDrawer,
    })
    await tagActionsMenu.getByRole('menuitem', { name: 'Delete' }).click()
    const setsSaved = waitForSave({ page, path: 'sets' })
    await page
      .getByRole('dialog', {
        name: 'Are you sure you want to delete Starfighter?',
      })
      .getByRole('button', { name: 'Delete' })
      .click()
    await expect(getTagTree(tagsDrawer).getByText('Starfighter')).toHaveCount(0)
    await setsSaved

    await page.goto('/sets')
    await expect(
      await getGridCell({
        column: 'Tags',
        grid: getGrid({ name: 'Sets', page }),
        itemId: 99001,
      })
    ).not.toContainText('Starfighter')
    const reopenedTagsDrawer = await openTagsDrawer(page)
    await reopenedTagsDrawer.getByRole('button', { name: 'Expand all' }).click()
    await expect(
      getTagTree(reopenedTagsDrawer).getByText('Starfighter')
    ).toHaveCount(0)
  })

  test('refuses an edit with a warning', async ({ rolePage: page }) => {
    const tagsDrawer = await openTagsDrawer(page)
    const tagActionsMenu = await openTagActionsMenu({
      label: 'Characters',
      page,
      tagsDrawer,
    })
    const appliesToMinifigs = tagActionsMenu.getByRole('menuitemcheckbox', {
      name: 'Applies to minifigs',
    })
    await appliesToMinifigs.click()
    await expect(getSnackbar(page)).toContainText(
      'Characters must apply to them'
    )
    await expect(appliesToMinifigs).toBeChecked()
  })

  test('shows a snackbar when saving fails', async ({ rolePage: page }) => {
    const tagsDrawer = await openTagsDrawer(page)
    await failNextRequest({ page, path: 'tags' })
    await addRootTag(tagsDrawer)
    await expect(getSnackbar(page)).toHaveText('The change could not be saved')
    await expect(
      getTagTree(tagsDrawer).getByText('Mock Bounty Hunters')
    ).toHaveCount(0)
  })
})

test.describe('tag tree as owner', () => {
  test.use({ role: 'owner' })

  test('nests, moves, sets inheritance and deletes a root', async ({
    rolePage: page,
  }) => {
    const tagsDrawer = await openTagsDrawer(page)
    await tagsDrawer.getByRole('button', { name: 'Expand all' }).click()
    const yodaSaved = waitForSave({ page, path: 'tags' })
    await tagsDrawer
      .getByRole('button', { name: 'Add a tag inside Jedi' })
      .click()
    const tagLabelInput = tagsDrawer.getByRole('textbox', { name: 'Tag label' })
    await tagLabelInput.fill('Mock Yoda')
    await tagLabelInput.press('Enter')
    await yodaSaved

    const moveSaved = waitForSave({ page, path: 'tags' })
    const moveHandle = tagsDrawer.getByRole('button', {
      name: 'Move Mock Yoda',
    })
    const handleBox = await moveHandle.boundingBox()
    if (!handleBox) throw new Error('The Mock Yoda handle is not visible')
    const handleX = handleBox.x + handleBox.width / 2
    const handleY = handleBox.y + handleBox.height / 2
    await page.mouse.move(handleX, handleY)
    await page.mouse.down()
    await page.mouse.move(handleX + 8, handleY)
    await page.mouse.move(handleX + 32, handleY, { steps: 4 })
    await page.mouse.up()
    await expect(tagsDrawer.getByText(/^Moved Mock Yoda into/)).toBeVisible()
    await moveSaved

    const inheritanceSaved = waitForSave({ page, path: 'tags' })
    const exclusiveMenu = await openTagActionsMenu({
      label: 'Exclusive',
      page,
      tagsDrawer,
    })
    await exclusiveMenu
      .getByRole('menuitemcheckbox', {
        name: 'Minifigs inherit it from their sets',
      })
      .click()
    await inheritanceSaved
    await page.keyboard.press('Escape')

    const vehiclesMenu = await openTagActionsMenu({
      label: 'Vehicles',
      page,
      tagsDrawer,
    })
    await vehiclesMenu.getByRole('menuitem', { name: 'Delete' }).click()
    const deleteVehiclesDialog = page.getByRole('dialog', {
      name: 'Are you sure you want to delete Vehicles?',
    })
    await deleteVehiclesDialog
      .getByRole('combobox', { name: 'Move its tags to' })
      .click()
    await page.getByRole('option', { name: 'Characters' }).click()
    const deleteSaved = waitForSave({ page, path: 'tags' })
    await deleteVehiclesDialog.getByRole('button', { name: 'Delete' }).click()
    await deleteSaved

    const reopenedTagsDrawer = await openTagsDrawer(page)
    await expect(
      getTagTree(reopenedTagsDrawer).getByText('Vehicles', { exact: true })
    ).toHaveCount(0)
    const reopenedExclusiveMenu = await openTagActionsMenu({
      label: 'Exclusive',
      page,
      tagsDrawer: reopenedTagsDrawer,
    })
    await expect(
      reopenedExclusiveMenu.getByRole('menuitemcheckbox', {
        name: 'Minifigs inherit it from their sets',
      })
    ).toBeChecked()
    await page.keyboard.press('Escape')
    await reopenedTagsDrawer.getByRole('button', { name: 'Close' }).click()

    await page
      .getByRole('dialog', { name: 'Add a set' })
      .getByRole('combobox', { name: 'Tags' })
      .click()
    const charactersGroup = page
      .getByRole('listbox', { name: 'Tags' })
      .getByRole('group', { name: 'Characters' })
    await expect(
      charactersGroup.getByRole('option', { name: /Starfighter/ })
    ).toBeVisible()
    await expect(
      charactersGroup.getByRole('option', {
        name: /Luke Skywalker › Mock Yoda$/,
      })
    ).toBeVisible()
  })
})
