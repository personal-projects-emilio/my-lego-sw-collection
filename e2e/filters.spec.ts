import type { Page } from '@playwright/test'

import { mockRemovedFilterSearch } from '../mocks/mockCollection'
import { mockOtherUserUid, mockOwnerUid } from '../mocks/mockUsers'
import { failNextRequest, waitForSave } from './emulators'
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

const filterBySubtheme = async (page: Page) => {
  await page.getByRole('button', { name: 'Subtheme column menu' }).click()
  await page.getByRole('menuitem', { name: 'Filter' }).click()
  await page
    .getByRole('dialog')
    .getByRole('combobox', { name: 'Subtheme' })
    .click()
  await page.getByRole('option', { name: 'The Mandalorian' }).click()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
}

const getSubthemeChip = (page: Page) =>
  page.getByRole('group', { name: 'Subtheme filter' })

const expectOnlyMandalorianSets = async (page: Page) => {
  const setsGrid = getGrid({ name: 'Sets', page })
  await expect(getGridRow({ grid: setsGrid, itemId: 99006 })).toBeVisible()
  await expect(getGridRow({ grid: setsGrid, itemId: 99001 })).toHaveCount(0)
}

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
  const setsGrid = getGrid({ name: 'Sets', page })
  const filtersDrawer = page.getByRole('dialog', { name: 'Filters' })
  const expectSets = async ({
    hidden,
    shown,
  }: {
    hidden: (number | string)[]
    shown: (number | string)[]
  }) => {
    for (const itemId of shown)
      await expect(getGridRow({ grid: setsGrid, itemId })).toBeVisible()
    for (const itemId of hidden)
      await expect(getGridRow({ grid: setsGrid, itemId })).toHaveCount(0)
  }
  const editFilters = async (edit: () => Promise<void>) => {
    await page.getByRole('button', { name: /^Filters/ }).click()
    await edit()
    await filtersDrawer.getByRole('button', { name: 'Close' }).click()
    await expect(filtersDrawer).toBeHidden()
  }
  const pickBoolean = async ({
    choice,
    field,
  }: {
    choice: string
    field: string
  }) =>
    filtersDrawer
      .getByRole('group', { name: field })
      .getByRole('button', { name: choice })
      .click()
  const pickOption = async ({
    field,
    option,
  }: {
    field: string
    option: RegExp
  }) => {
    await filtersDrawer.getByRole('combobox', { name: field }).click()
    await page.getByRole('option', { name: option }).click()
    await page.keyboard.press('Escape')
  }
  const clearAllInDrawer = () =>
    filtersDrawer.getByRole('button', { name: 'Clear all' }).click()

  await editFilters(() => pickBoolean({ choice: 'Yes', field: 'Retired' }))
  await expectSets({ shown: [99001, 99007], hidden: [99005] })
  await editFilters(() => pickBoolean({ choice: 'No', field: 'Owned' }))
  await expectSets({ shown: [99007], hidden: [99001] })

  await page.getByRole('button', { name: 'Apply Owned filter' }).click()
  await expectSets({ shown: [99001, 99007], hidden: [99005] })
  await page.getByRole('button', { name: 'Apply Owned filter' }).click()
  await expectSets({ shown: [99007], hidden: [99001] })

  await editFilters(async () => {
    await clearAllInDrawer()
    await pickOption({ field: 'Character', option: /Rebel Pilot/ })
  })
  await expectSets({ shown: [99001, '99002-2'], hidden: [99005] })
  await editFilters(() => pickOption({ field: 'Minifig ID', option: /sw0004/ }))
  await expectSets({ shown: ['99002-2'], hidden: [99001] })

  await editFilters(async () => {
    await clearAllInDrawer()
    await pickOption({ field: 'Set ID', option: /99008/ })
  })
  await expectSets({ shown: [99008], hidden: [99001] })

  await editFilters(async () => {
    await clearAllInDrawer()
    await pickOption({ field: 'Tags', option: /Starfighter/ })
  })
  await expectSets({ shown: [99001, '99002-2'], hidden: [99005] })

  await editFilters(async () => {
    await clearAllInDrawer()
    await filtersDrawer.getByRole('combobox', { name: 'Timeline' }).click()
    await page
      .getByRole('group', { name: 'Timeline options' })
      .getByRole('button', { name: /The Mandalorian/ })
      .click()
    await page.keyboard.press('Escape')
  })
  await expectSets({ shown: [99006], hidden: [99001] })

  await page.getByRole('button', { name: 'Clear all filters' }).click()
  await expectSets({ shown: [99001, 99006], hidden: [] })

  await getAppTabs(page).getByRole('tab', { name: 'Minifigs' }).click()
  await page.getByRole('button', { name: /^Filters/ }).click()
  await expect(
    filtersDrawer
      .getByRole('group', { name: /^Retired/ })
      .getByRole('img', { name: 'Not applied on this page' })
  ).toBeVisible()
})
