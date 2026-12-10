import type { Locator, Page } from '@playwright/test'

import { failNextRequest, readDatabase, readEntryLabels } from './emulators'
import { expect, roleCases, test } from './fixtures'
import { getSnackbar } from './selectors'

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

    test('adds a root tag', async ({ namespace, rolePage: page }) => {
      const tagsDrawer = await openTagsDrawer(page)
      await addRootTag(tagsDrawer)
      await expect(
        getTagTree(tagsDrawer).getByText('Mock Bounty Hunters')
      ).toBeVisible()
      await expect
        .poll(async () =>
          (await readEntryLabels({ namespace, path: 'tags' })).includes(
            'Mock Bounty Hunters'
          )
        )
        .toBe(isSaved)
    })
  })
}

test.describe('tags as owner', () => {
  test.use({ role: 'owner' })

  test('renames a tag and undoes it', async ({ namespace, rolePage: page }) => {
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
    await expect
      .poll(() => readEntryLabels({ namespace, path: 'tags' }))
      .toContain('Exclusive edition')

    await tagsDrawer.getByRole('button', { name: 'Undo' }).click()
    await expect(
      getTagTree(tagsDrawer).getByText('Exclusive', { exact: true })
    ).toBeVisible()
    await expect
      .poll(() => readEntryLabels({ namespace, path: 'tags' }))
      .toContain('Exclusive')
  })

  test('deletes a tag and removes it from its sets', async ({
    namespace,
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
    await page
      .getByRole('dialog', {
        name: 'Are you sure you want to delete Starfighter?',
      })
      .getByRole('button', { name: 'Delete' })
      .click()
    await expect(getTagTree(tagsDrawer).getByText('Starfighter')).toHaveCount(0)
    await expect
      .poll(() => readEntryLabels({ namespace, path: 'tags' }))
      .not.toContain('Starfighter')
    await expect
      .poll(() => readDatabase({ namespace, path: 'sets/0/tags' }))
      .toBeNull()
  })

  test('refuses an edit with a warning', async ({
    namespace,
    rolePage: page,
  }) => {
    const tagsDrawer = await openTagsDrawer(page)
    const tagActionsMenu = await openTagActionsMenu({
      label: 'Characters',
      page,
      tagsDrawer,
    })
    await tagActionsMenu
      .getByRole('menuitemcheckbox', { name: 'Applies to minifigs' })
      .click()
    await expect(getSnackbar(page)).toContainText(
      'Characters must apply to them'
    )
    expect(await readEntryLabels({ namespace, path: 'tags' })).toContain(
      'Characters'
    )
  })

  test('shows a snackbar when saving fails', async ({
    namespace,
    rolePage: page,
  }) => {
    const tagsDrawer = await openTagsDrawer(page)
    await failNextRequest({ page, path: 'tags' })
    await addRootTag(tagsDrawer)
    await expect(getSnackbar(page)).toHaveText('The change could not be saved')
    await expect(
      getTagTree(tagsDrawer).getByText('Mock Bounty Hunters')
    ).toHaveCount(0)
    expect(await readEntryLabels({ namespace, path: 'tags' })).not.toContain(
      'Mock Bounty Hunters'
    )
  })
})
