import { mockRemovedFilterSearch } from '../mocks/mockCollection'
import { mockOtherUserUid, mockOwnerUid } from '../mocks/mockUsers'
import { failNextRequest, readDatabase } from './emulators'
import { expect, test } from './fixtures'
import {
  getAppTabs,
  getGrid,
  getGridRow,
  getSearchField,
  getSnackbar,
} from './selectors'

test('reads the filter from the URL', async ({ anonymousPage: page }) => {
  await page.goto('/sets?q=X-wing')
  await expect(getSearchField(page)).toHaveValue('X-wing')
  const setsGrid = getGrid({ name: 'Sets', page })
  await expect(getGridRow({ grid: setsGrid, itemId: 99001 })).toBeVisible()
  await expect(getGridRow({ grid: setsGrid, itemId: 99005 })).toHaveCount(0)
})

test('writes the filter to the URL and keeps it across pages', async ({
  anonymousPage: page,
}) => {
  await page.goto('/sets')
  await getSearchField(page).fill('Razor')
  await expect(page).toHaveURL(/\/sets\?q=Razor$/)
  await getAppTabs(page).getByRole('tab', { name: 'Minifigs' }).click()
  await expect(page).toHaveURL(/\/minifigs\?q=Razor$/)
  await expect(getSearchField(page)).toHaveValue('Razor')
})

test('shares a filter link with someone logged out', async ({
  anonymousPage,
  ownerPage,
}) => {
  await ownerPage.goto('/sets')
  await getSearchField(ownerPage).fill('TIE')
  await expect(ownerPage).toHaveURL(/q=TIE/)

  await anonymousPage.goto(ownerPage.url())
  await expect(getSearchField(anonymousPage)).toHaveValue('TIE')
  const setsGrid = getGrid({ name: 'Sets', page: anonymousPage })
  await expect(getGridRow({ grid: setsGrid, itemId: '99002-2' })).toBeVisible()
  await expect(getGridRow({ grid: setsGrid, itemId: 99001 })).toHaveCount(0)
})

test('removes values that no longer exist and warns', async ({
  anonymousPage: page,
}) => {
  await page.goto(`/minifigs${mockRemovedFilterSearch}`)
  await expect(getSnackbar(page)).toHaveText(
    'Removed from the filter because they no longer exist: Minifig ID: sw9999zz; Tags: gone-tag'
  )
  await expect(page).toHaveURL(/\/minifigs\?minifigId=sw0001a$/)
})

test.describe('saved filters', () => {
  const getFilterPath = (uid: string) => `userPreferences/${uid}/filter`

  test('saves the filter per user and restores it', async ({
    namespace,
    otherUserPage,
    ownerPage,
  }) => {
    await ownerPage.goto('/sets')
    await getSearchField(ownerPage).fill('AT-AT')
    await expect
      .poll(() =>
        readDatabase({ namespace, path: getFilterPath(mockOwnerUid) })
      )
      .toEqual({ q: 'AT-AT' })

    await ownerPage.goto('/sets')
    await expect(getSearchField(ownerPage)).toHaveValue('AT-AT')

    await otherUserPage.goto('/sets')
    await expect(getGrid({ name: 'Sets', page: otherUserPage })).toBeVisible()
    await expect(getSearchField(otherUserPage)).toHaveValue('')
    expect(
      await readDatabase({ namespace, path: getFilterPath(mockOtherUserUid) })
    ).toBeNull()
  })

  test('saves nothing when logged out', async ({ anonymousPage: page }) => {
    const preferenceWrites: string[] = []
    page.on('request', (request) => {
      if (
        request.method() !== 'GET' &&
        request.url().includes('userPreferences')
      )
        preferenceWrites.push(request.url())
    })
    await page.goto('/sets')
    await getSearchField(page).fill('AT-AT')
    await expect(page).toHaveURL(/q=AT-AT/)
    await page.goto('/sets')
    await expect(getSearchField(page)).toHaveValue('')
    expect(preferenceWrites).toEqual([])
  })

  test('shows a snackbar when saving fails', async ({ ownerPage: page }) => {
    await page.goto('/sets')
    await failNextRequest({ page, path: getFilterPath(mockOwnerUid) })
    await getSearchField(page).fill('AT-AT')
    await expect(getSnackbar(page)).toHaveText('Unable to save the filter')
  })
})
