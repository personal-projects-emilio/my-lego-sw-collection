import type { Page } from '@playwright/test'

import { mockOtherUserUid, mockOwnerUid } from '../mocks/mockUsers'
import { failNextRequest, waitForSave } from './emulators'
import { expect, test } from './fixtures'
import { getColumnHeader, getGrid, getSnackbar } from './selectors'

const getLayoutPath = (uid: string) => `userPreferences/${uid}/grids/sets`

const hideColumn = async ({ name, page }: { name: string; page: Page }) => {
  await page.getByRole('button', { name: `${name} column menu` }).click()
  await page.getByRole('menuitem', { name: 'Hide column' }).click()
}

const resetColumns = async (page: Page) => {
  await page.getByRole('button', { name: 'Name column menu' }).click()
  await page.getByRole('menuitem', { name: 'Reset columns' }).click()
  await page
    .getByRole('dialog', { name: 'Reset the columns?' })
    .getByRole('button', { name: 'Reset' })
    .click()
}

const getSetsHeader = ({ name, page }: { name: string; page: Page }) =>
  getColumnHeader({ grid: getGrid({ name: 'Sets', page }), name })

const reloadSets = async (page: Page) => {
  await page.reload()
  await expect(getSetsHeader({ name: 'Name', page })).toBeVisible()
}

test('a visitor hides a column and gets it back after a reload', async ({
  anonymousPage: page,
}) => {
  await page.goto('/sets')
  await hideColumn({ name: 'Subtheme', page })
  await expect(getSetsHeader({ name: 'Subtheme', page })).toHaveCount(0)

  await reloadSets(page)
  await expect(getSetsHeader({ name: 'Subtheme', page })).toBeVisible()
})

test.describe('column layout when logged in', () => {
  test.use({ role: 'otherUser' })

  test('keeps a hidden column hidden after a reload', async ({
    rolePage: page,
  }) => {
    await page.goto('/sets')
    const layoutSaved = waitForSave({
      page,
      path: getLayoutPath(mockOtherUserUid),
    })
    await hideColumn({ name: 'Subtheme', page })
    await layoutSaved
    await expect(getSetsHeader({ name: 'Subtheme', page })).toHaveCount(0)

    await reloadSets(page)
    await expect(getSetsHeader({ name: 'Subtheme', page })).toHaveCount(0)
  })

  test('resets the columns and keeps them reset after a reload', async ({
    rolePage: page,
  }) => {
    await page.goto('/sets')
    const layoutSaved = waitForSave({
      page,
      path: getLayoutPath(mockOtherUserUid),
    })
    await hideColumn({ name: 'Subtheme', page })
    await layoutSaved
    await reloadSets(page)
    await expect(getSetsHeader({ name: 'Subtheme', page })).toHaveCount(0)

    const layoutReset = waitForSave({
      page,
      path: getLayoutPath(mockOtherUserUid),
    })
    await resetColumns(page)
    await layoutReset
    await expect(getSetsHeader({ name: 'Subtheme', page })).toBeVisible()
    await reloadSets(page)
    await expect(getSetsHeader({ name: 'Subtheme', page })).toBeVisible()
  })
})

for (const { role, isShown } of [
  { role: 'owner', isShown: true },
  { role: 'otherUser', isShown: false },
  { role: 'anonymous', isShown: false },
] as const) {
  test.describe(`sets prices as ${role}`, () => {
    test.use({ role })

    test(`${isShown ? 'shows' : 'hides'} the price columns`, async ({
      rolePage: page,
    }) => {
      await page.goto('/sets')
      await expect(getSetsHeader({ name: 'Name', page })).toBeVisible()
      await page.getByRole('button', { name: 'Columns' }).click()
      const columnChooserDrawer = page.getByRole('complementary', {
        name: 'Columns',
      })
      await expect(
        columnChooserDrawer.getByRole('checkbox', { name: 'Name', exact: true })
      ).toBeVisible()
      for (const name of ['Bought', 'Market Value', 'Store Value'])
        await expect(
          columnChooserDrawer.getByRole('checkbox', { name, exact: true })
        ).toHaveCount(isShown ? 1 : 0)
    })
  })
}

test.describe('column layout errors', () => {
  test.use({ role: 'owner' })

  test('shows a snackbar when saving fails', async ({ rolePage: page }) => {
    await page.goto('/sets')
    await failNextRequest({ page, path: getLayoutPath(mockOwnerUid) })
    await hideColumn({ name: 'Subtheme', page })
    await expect(getSnackbar(page)).toHaveText(
      'Unable to save the column layout'
    )
  })

  test('shows a snackbar when resetting fails', async ({ rolePage: page }) => {
    await page.goto('/sets')
    await failNextRequest({
      method: 'DELETE',
      page,
      path: getLayoutPath(mockOwnerUid),
    })
    await resetColumns(page)
    await expect(getSnackbar(page)).toHaveText(
      'Unable to reset the column layout'
    )
  })

  test('warns when the layout cannot load', async ({ rolePage: page }) => {
    await page.route(`**/${getLayoutPath(mockOwnerUid)}.json*`, (route) =>
      route.fulfill({ status: 500, json: { error: 'Forced failure' } })
    )
    await page.goto('/sets')
    await expect(getSnackbar(page)).toHaveText(
      'Unable to load your column layout, so column changes are not saved',
      { timeout: 20_000 }
    )
  })
})
