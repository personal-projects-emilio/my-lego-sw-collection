import type { Page } from '@playwright/test'

import { mockOtherUserUid, mockOwnerUid } from '../mocks/mockUsers'
import { failNextRequest, readDatabase } from './emulators'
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

const getSubthemeHeader = (page: Page) =>
  getColumnHeader({ grid: getGrid({ name: 'Sets', page }), name: 'Subtheme' })

for (const { role, uid } of [
  { role: 'owner', uid: mockOwnerUid },
  { role: 'otherUser', uid: mockOtherUserUid },
] as const) {
  test.describe(`column layout as ${role}`, () => {
    test.use({ role })

    test('saves the layout and keeps it after a reload', async ({
      namespace,
      rolePage: page,
    }) => {
      await page.goto('/sets')
      const subthemeHeader = getSubthemeHeader(page)
      await expect(subthemeHeader).toBeVisible()
      await hideColumn({ name: 'Subtheme', page })
      await expect(subthemeHeader).toHaveCount(0)
      await expect
        .poll(() => readDatabase({ namespace, path: getLayoutPath(uid) }))
        .not.toBeNull()

      await page.reload()
      await expect(
        getColumnHeader({ grid: getGrid({ name: 'Sets', page }), name: 'Name' })
      ).toBeVisible()
      await expect(subthemeHeader).toHaveCount(0)
    })

    test('resets the layout', async ({ namespace, rolePage: page }) => {
      await page.goto('/sets')
      await hideColumn({ name: 'Subtheme', page })
      await expect
        .poll(() => readDatabase({ namespace, path: getLayoutPath(uid) }))
        .not.toBeNull()

      await resetColumns(page)
      await expect(getSubthemeHeader(page)).toBeVisible()
      await expect
        .poll(() => readDatabase({ namespace, path: getLayoutPath(uid) }))
        .toBeNull()
    })
  })
}

test('keeps one layout per user', async ({
  namespace,
  otherUserPage,
  ownerPage,
}) => {
  await ownerPage.goto('/sets')
  await hideColumn({ name: 'Subtheme', page: ownerPage })
  await expect
    .poll(() => readDatabase({ namespace, path: getLayoutPath(mockOwnerUid) }))
    .not.toBeNull()

  await otherUserPage.goto('/sets')
  await expect(getSubthemeHeader(otherUserPage)).toBeVisible()
})

test.describe('column layout when logged out', () => {
  test('keeps changes until the reload, without saving them', async ({
    anonymousPage: page,
  }) => {
    const preferenceWrites: string[] = []
    page.on('request', (request) => {
      if (
        request.method() !== 'GET' &&
        request.url().includes('userPreferences')
      )
        preferenceWrites.push(request.url())
    })
    await page.goto('/sets')
    const subthemeHeader = getSubthemeHeader(page)
    await hideColumn({ name: 'Subtheme', page })
    await expect(subthemeHeader).toHaveCount(0)

    await page.reload()
    await expect(subthemeHeader).toBeVisible()
    expect(preferenceWrites).toEqual([])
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
      await expect(getSubthemeHeader(page)).toBeVisible()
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
