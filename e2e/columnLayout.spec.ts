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

const openColumnMenu = async ({ name, page }: { name: string; page: Page }) => {
  await page.getByRole('button', { name: `${name} column menu` }).click()
  return page.getByRole('menu')
}

const dragHeader = async ({
  page,
  source,
  target,
}: {
  page: Page
  source: string
  target: string
}) => {
  const sourceBox = await getSetsHeader({ name: source, page }).boundingBox()
  const targetBox = await getSetsHeader({ name: target, page }).boundingBox()
  if (!sourceBox || !targetBox) throw new Error('Missing a column header')
  await page.mouse.move(sourceBox.x + 20, sourceBox.y + sourceBox.height / 2)
  await page.mouse.down()
  await page.mouse.move(targetBox.x + 10, targetBox.y + targetBox.height / 2, {
    steps: 15,
  })
  await page.mouse.up()
}

const resizeHeader = async ({ name, page }: { name: string; page: Page }) => {
  const headerBox = await getSetsHeader({ name, page }).boundingBox()
  if (!headerBox) throw new Error(`Missing the ${name} column header`)
  const edgeX = headerBox.x + headerBox.width - 2
  const middleY = headerBox.y + headerBox.height / 2
  await page.mouse.move(edgeX, middleY)
  await page.mouse.down()
  await page.mouse.move(edgeX + 150, middleY, { steps: 10 })
  await page.mouse.up()
}

const getHeaderWidth = async ({ name, page }: { name: string; page: Page }) =>
  (await getSetsHeader({ name, page }).boundingBox())?.width ?? 0

const getFirstSetRow = (page: Page) =>
  getGrid({ name: 'Sets', page }).locator('[role="row"][aria-rowindex="2"]')

const getTotalRow = (page: Page) =>
  getGrid({ name: 'Sets', page })
    .getByRole('row')
    .filter({ has: page.getByRole('gridcell') })
    .filter({ hasNot: page.getByRole('button', { name: /^Edit / }) })

const layoutChanges = [
  {
    setting: 'a hidden column',
    change: async (page) => {
      const columnMenu = await openColumnMenu({ name: 'Subtheme', page })
      await columnMenu.getByRole('menuitem', { name: 'Hide column' }).click()
    },
    expectChanged: (page) =>
      expect(getSetsHeader({ name: 'Subtheme', page })).toHaveCount(0),
    expectDefault: (page) =>
      expect(getSetsHeader({ name: 'Subtheme', page })).toBeVisible(),
  },
  {
    setting: 'a moved column',
    change: (page) => dragHeader({ page, source: 'Subtheme', target: 'Name' }),
    expectChanged: (page) =>
      expect(getSetsHeader({ name: 'Subtheme', page })).toHaveAttribute(
        'aria-colindex',
        '2'
      ),
    expectDefault: (page) =>
      expect(getSetsHeader({ name: 'Subtheme', page })).toHaveAttribute(
        'aria-colindex',
        '3'
      ),
  },
  {
    setting: 'a resized column',
    change: (page) => resizeHeader({ name: 'Name', page }),
    expectChanged: async (page) =>
      expect
        .poll(() => getHeaderWidth({ name: 'Name', page }))
        .toBeGreaterThan(200),
    expectDefault: async (page) =>
      expect.poll(() => getHeaderWidth({ name: 'Name', page })).toBe(120),
  },
  {
    setting: 'a sort',
    change: async (page) => {
      const columnMenu = await openColumnMenu({ name: 'Name', page })
      await columnMenu.getByRole('menuitem', { name: /^Sort by/ }).click()
      await page.getByRole('menuitemradio', { name: 'Ascending' }).click()
    },
    expectChanged: async (page) => {
      await expect(getSetsHeader({ name: 'Name', page })).toHaveAttribute(
        'aria-sort',
        'ascending'
      )
      await expect(getFirstSetRow(page)).toContainText('Mock AT-AT')
    },
    expectDefault: async (page) => {
      await expect(getSetsHeader({ name: 'Id', page })).toHaveAttribute(
        'aria-sort',
        'ascending'
      )
      await expect(getFirstSetRow(page)).toContainText('Mock X-wing')
    },
  },
  {
    setting: 'a hidden total row',
    change: async (page) => {
      const columnMenu = await openColumnMenu({ name: 'Name', page })
      await columnMenu
        .getByRole('menuitemcheckbox', { name: 'Show total row' })
        .click()
    },
    expectChanged: (page) => expect(getTotalRow(page)).toHaveCount(0),
    expectDefault: (page) => expect(getTotalRow(page)).toContainText('674'),
  },
] satisfies {
  setting: string
  change: (page: Page) => Promise<void>
  expectChanged: (page: Page) => Promise<void>
  expectDefault: (page: Page) => Promise<void>
}[]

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
      const layoutSaved = waitForSave({
        page,
        path: getLayoutPath(mockOtherUserUid),
      })
      await change(page)
      await expectChanged(page)
      await layoutSaved

      await reloadSets(page)
      await expectChanged(page)
    })
  }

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

test.describe('column tools when logged in', () => {
  test.use({ role: 'otherUser' })

  test('pins, autosizes, sorts by two columns and chooses columns, then keeps it all', async ({
    rolePage: page,
  }) => {
    const layoutPath = getLayoutPath(mockOtherUserUid)
    const saveLayout = async (change: () => Promise<void>) => {
      const layoutSaved = waitForSave({ page, path: layoutPath })
      await change()
      await layoutSaved
    }
    const expectPinnedLeft = async () => {
      const nameMenu = await openColumnMenu({ name: 'Name', page })
      await nameMenu.getByRole('menuitem', { name: /^Pin column/ }).click()
      await expect(
        page.getByRole('menuitemradio', { name: 'Left' })
      ).toBeChecked()
      await page.keyboard.press('Escape')
      await page.keyboard.press('Escape')
      await expect(page.getByRole('menu')).toHaveCount(0)
    }
    const expectTwoSorts = async () => {
      await expect(getSetsHeader({ name: 'Subtheme', page })).toHaveAttribute(
        'aria-sort',
        'ascending'
      )
      await expect(getSetsHeader({ name: 'Release', page })).toHaveAttribute(
        'aria-sort',
        'descending'
      )
      await expect(getFirstSetRow(page)).toContainText('Mock TIE Fighter')
    }

    await page.goto('/sets')
    await expect(getSetsHeader({ name: 'Name', page })).toBeVisible()

    await saveLayout(async () => {
      const nameMenu = await openColumnMenu({ name: 'Name', page })
      await nameMenu.getByRole('menuitem', { name: /^Pin column/ }).click()
      await page.getByRole('menuitemradio', { name: 'Left' }).click()
    })
    await expectPinnedLeft()

    const defaultReleaseWidth = await getHeaderWidth({ name: 'Release', page })
    await saveLayout(async () => {
      const releaseMenu = await openColumnMenu({ name: 'Release', page })
      await releaseMenu
        .getByRole('menuitem', { name: 'Autosize this column' })
        .click()
    })
    const autosizedReleaseWidth = await getHeaderWidth({
      name: 'Release',
      page,
    })
    expect(autosizedReleaseWidth).not.toBe(defaultReleaseWidth)

    await saveLayout(async () => {
      const subthemeMenu = await openColumnMenu({ name: 'Subtheme', page })
      await subthemeMenu.getByRole('menuitem', { name: /^Sort by/ }).click()
      await page.getByRole('menuitemradio', { name: 'Ascending' }).click()
    })
    await saveLayout(async () => {
      const releaseMenu = await openColumnMenu({ name: 'Release', page })
      await releaseMenu.getByRole('menuitem', { name: /^Add sort by/ }).click()
      await page.getByRole('menuitemradio', { name: 'Descending' }).click()
    })
    await expectTwoSorts()

    await page.getByRole('button', { name: 'Columns' }).click()
    const columnChooserDrawer = page.getByRole('complementary', {
      name: 'Columns',
    })
    const searchColumns = columnChooserDrawer.getByRole('textbox', {
      name: 'Search columns',
    })
    await searchColumns.fill('Note')
    await expect(
      columnChooserDrawer.getByRole('checkbox', { name: 'Name', exact: true })
    ).toHaveCount(0)
    await saveLayout(() =>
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
    await expectPinnedLeft()
    await expect
      .poll(() => getHeaderWidth({ name: 'Release', page }))
      .toBe(autosizedReleaseWidth)
    await expectTwoSorts()
    await page.getByRole('button', { name: 'Columns' }).click()
    await expect(
      columnChooserDrawer.getByRole('checkbox', { name: 'Notes', exact: true })
    ).not.toBeChecked()
  })
})
