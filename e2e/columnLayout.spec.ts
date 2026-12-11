import { mockOtherUserUid } from '../mocks/mockUsers'
import {
  expectNamePinnedLeft,
  expectSortedBySubthemeThenRelease,
  getSetsColumnWidth,
  getSetsHeader,
  hideColumn,
  layoutChanges,
  openColumnChooser,
  reloadSets,
  resetColumns,
  saveLayout,
} from './helpers/columnLayout'
import { expect, test } from './support/fixtures'
import { openColumnMenu } from './support/grid'

for (const { setting, change, expectChanged, expectDefault } of layoutChanges) {
  test(`a visitor loses ${setting} after a reload`, async ({
    anonymousPage: page,
  }) => {
    await page.goto('/sets')
    await expect(getSetsHeader({ name: 'Name', page })).toBeVisible()
    await expectDefault(page)
    await change(page)
    await expectChanged(page)

    await reloadSets(page)
    await expectDefault(page)
  })
}

test.describe('column layout when logged in', () => {
  test.use({ role: 'otherUser' })

  for (const {
    setting,
    change,
    expectChanged,
    expectDefault,
  } of layoutChanges) {
    test(`keeps ${setting} after a reload`, async ({ rolePage: page }) => {
      await page.goto('/sets')
      await expect(getSetsHeader({ name: 'Name', page })).toBeVisible()
      await expectDefault(page)
      await saveLayout({
        change: async () => {
          await change(page)
          await expectChanged(page)
        },
        page,
        uid: mockOtherUserUid,
      })

      await reloadSets(page)
      await expectChanged(page)
    })
  }

  test('resets the columns and keeps them reset after a reload', async ({
    rolePage: page,
  }) => {
    await page.goto('/sets')
    await saveLayout({
      change: () => hideColumn({ name: 'Subtheme', page }),
      page,
      uid: mockOtherUserUid,
    })
    await reloadSets(page)
    await expect(getSetsHeader({ name: 'Subtheme', page })).toHaveCount(0)

    await saveLayout({
      change: () => resetColumns(page),
      page,
      uid: mockOtherUserUid,
    })
    await expect(getSetsHeader({ name: 'Subtheme', page })).toBeVisible()
    await reloadSets(page)
    await expect(getSetsHeader({ name: 'Subtheme', page })).toBeVisible()
  })

  test('pins, autosizes, sorts by two columns and chooses columns, then keeps it all', async ({
    rolePage: page,
  }) => {
    const save = (change: () => Promise<unknown>) =>
      saveLayout({ change, page, uid: mockOtherUserUid })
    await page.goto('/sets')
    await expect(getSetsHeader({ name: 'Name', page })).toBeVisible()

    await save(async () => {
      const nameMenu = await openColumnMenu({ name: 'Name', page })
      await nameMenu.getByRole('menuitem', { name: /^Pin column/ }).click()
      await page.getByRole('menuitemradio', { name: 'Left' }).click()
    })
    await expectNamePinnedLeft(page)

    const defaultReleaseWidth = await getSetsColumnWidth({
      name: 'Release',
      page,
    })
    await save(async () => {
      const releaseMenu = await openColumnMenu({ name: 'Release', page })
      await releaseMenu
        .getByRole('menuitem', { name: 'Autosize this column' })
        .click()
    })
    const autosizedReleaseWidth = await getSetsColumnWidth({
      name: 'Release',
      page,
    })
    expect(autosizedReleaseWidth).not.toBe(defaultReleaseWidth)

    await save(async () => {
      const subthemeMenu = await openColumnMenu({ name: 'Subtheme', page })
      await subthemeMenu.getByRole('menuitem', { name: /^Sort by/ }).click()
      await page.getByRole('menuitemradio', { name: 'Ascending' }).click()
    })
    await save(async () => {
      const releaseMenu = await openColumnMenu({ name: 'Release', page })
      await releaseMenu.getByRole('menuitem', { name: /^Add sort by/ }).click()
      await page.getByRole('menuitemradio', { name: 'Descending' }).click()
    })
    await expectSortedBySubthemeThenRelease(page)

    const columnChooserDrawer = await openColumnChooser(page)
    const searchColumns = columnChooserDrawer.getByRole('textbox', {
      name: 'Search columns',
    })
    await searchColumns.fill('Note')
    await expect(
      columnChooserDrawer.getByRole('checkbox', { name: 'Name', exact: true })
    ).toHaveCount(0)
    await save(() =>
      columnChooserDrawer
        .getByRole('checkbox', { name: 'Notes', exact: true })
        .uncheck()
    )
    await searchColumns.fill('')
    await expect(
      columnChooserDrawer.getByRole('checkbox', { name: 'Name', exact: true })
    ).toBeVisible()
    await columnChooserDrawer.getByRole('button', { name: 'Close' }).click()

    await reloadSets(page)
    await expectNamePinnedLeft(page)
    await expect
      .poll(() => getSetsColumnWidth({ name: 'Release', page }))
      .toBe(autosizedReleaseWidth)
    await expectSortedBySubthemeThenRelease(page)
    await openColumnChooser(page)
    await expect(
      columnChooserDrawer.getByRole('checkbox', { name: 'Notes', exact: true })
    ).not.toBeChecked()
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
      const columnChooserDrawer = await openColumnChooser(page)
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
