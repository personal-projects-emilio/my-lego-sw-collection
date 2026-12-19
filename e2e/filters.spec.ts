import { mockRemovedFilterSearch } from '../mocks/mockCollection'
import { mockOtherUserUid, mockOwnerUid } from '../mocks/mockUsers'
import {
  clearFiltersInDrawer,
  editFilters,
  expectOnlyMandalorianSets,
  expectSets,
  filterBySubtheme,
  getSubthemeChip,
  openFiltersDrawer,
  pickBooleanFilter,
  pickFilterOption,
  pickTimelineFilter,
} from './helpers/filters'
import { failNextRequest, waitForSave } from './support/emulators'
import { expect, test } from './support/fixtures'
import { getGrid, getGridRow } from './support/grid'
import { getAppTabs, getSearchField, getSnackbar } from './support/selectors'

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

test('shows a snackbar when saving the filter fails', async ({
  ownerPage: page,
}) => {
  await page.goto('/sets')
  await failNextRequest({
    page,
    path: `userPreferences/${mockOwnerUid}/filter`,
  })
  await getSearchField(page).fill('AT-AT')
  await expect(getSnackbar(page)).toHaveText('Unable to save the filter')
})

test('a visitor filters and gets an empty filter after coming back', async ({
  anonymousPage: page,
}) => {
  await page.goto('/sets')
  await getSearchField(page).fill('AT-AT')
  await expect(page).toHaveURL(/q=AT-AT/)

  await page.goto('/sets')
  await expect(getGrid({ name: 'Sets', page })).toBeVisible()
  await expect(getSearchField(page)).toHaveValue('')
})

test.describe('filter when logged in', () => {
  test.use({ role: 'otherUser' })

  test('restores the filter after coming back', async ({ rolePage: page }) => {
    await page.goto('/sets')
    const filterSaved = waitForSave({
      page,
      path: `userPreferences/${mockOtherUserUid}/filter`,
    })
    await getSearchField(page).fill('AT-AT')
    await filterSaved
    await expect(page).toHaveURL(/q=AT-AT/)

    await page.goto('/sets')
    await expect(getSearchField(page)).toHaveValue('AT-AT')
  })
})

test('filters with a chip and removes it', async ({ anonymousPage: page }) => {
  await page.goto('/sets')
  await filterBySubtheme(page)
  await expect(getSubthemeChip(page)).toContainText('The Mandalorian')
  await expectOnlyMandalorianSets(page)

  await page.getByRole('button', { name: 'Remove Subtheme filter' }).click()
  await expect(getSubthemeChip(page)).toHaveCount(0)
  await expect(
    getGridRow({ grid: getGrid({ name: 'Sets', page }), itemId: 99001 })
  ).toBeVisible()
})

test('a visitor loses a filter chip after coming back', async ({
  anonymousPage: page,
}) => {
  await page.goto('/sets')
  await filterBySubtheme(page)
  await expectOnlyMandalorianSets(page)

  await page.goto('/sets')
  await expect(
    getGridRow({ grid: getGrid({ name: 'Sets', page }), itemId: 99001 })
  ).toBeVisible()
  await expect(getSubthemeChip(page)).toHaveCount(0)
})

test.describe('filter chip when logged in', () => {
  test.use({ role: 'otherUser' })

  test('restores the chip after coming back', async ({ rolePage: page }) => {
    await page.goto('/sets')
    const filterSaved = waitForSave({
      page,
      path: `userPreferences/${mockOtherUserUid}/filter`,
    })
    await filterBySubtheme(page)
    await filterSaved

    await page.goto('/sets')
    await expect(getSubthemeChip(page)).toContainText('The Mandalorian')
    await expectOnlyMandalorianSets(page)
  })
})

test('combines every filter, turns one off and clears them all', async ({
  anonymousPage: page,
}) => {
  await page.goto('/sets')

  await editFilters({
    edit: () => pickBooleanFilter({ choice: 'Yes', field: 'Retired', page }),
    page,
  })
  await expectSets({ hidden: [99005], page, shown: [99001, 99007] })
  await editFilters({
    edit: () => pickBooleanFilter({ choice: 'No', field: 'Owned', page }),
    page,
  })
  await expectSets({ hidden: [99001], page, shown: [99007] })

  await page.getByRole('button', { name: 'Apply Owned filter' }).click()
  await expectSets({ hidden: [99005], page, shown: [99001, 99007] })
  await page.getByRole('button', { name: 'Apply Owned filter' }).click()
  await expectSets({ hidden: [99001], page, shown: [99007] })

  await editFilters({
    edit: async () => {
      await clearFiltersInDrawer(page)
      await pickFilterOption({
        field: 'Character',
        option: /Rebel Pilot/,
        page,
      })
    },
    page,
  })
  await expectSets({ hidden: [99005], page, shown: [99001, '99002-2'] })
  await editFilters({
    edit: () =>
      pickFilterOption({ field: 'Minifig ID', option: /sw0004/, page }),
    page,
  })
  await expectSets({ hidden: [99001], page, shown: ['99002-2'] })

  await editFilters({
    edit: async () => {
      await clearFiltersInDrawer(page)
      await pickFilterOption({ field: 'Set ID', option: /99008/, page })
    },
    page,
  })
  await expectSets({ hidden: [99001], page, shown: [99008] })

  await editFilters({
    edit: async () => {
      await clearFiltersInDrawer(page)
      await pickFilterOption({ field: 'Tags', option: /Starfighter/, page })
    },
    page,
  })
  await expectSets({ hidden: [99005], page, shown: [99001, '99002-2'] })

  await editFilters({
    edit: async () => {
      await clearFiltersInDrawer(page)
      await pickTimelineFilter({ option: /The Mandalorian/, page })
    },
    page,
  })
  await expectSets({ hidden: [99001], page, shown: [99006] })

  await page.getByRole('button', { name: 'Clear all filters' }).click()
  await expectSets({ hidden: [], page, shown: [99001, 99006] })

  await getAppTabs(page).getByRole('tab', { name: 'Minifigs' }).click()
  const filtersDrawer = await openFiltersDrawer(page)
  await expect(
    filtersDrawer
      .getByRole('group', { name: /^Retired/ })
      .getByRole('img', { name: 'Not applied on this page' })
  ).toBeVisible()
})
