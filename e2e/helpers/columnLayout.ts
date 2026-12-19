import { expect, type Page } from '@playwright/test'

import { saveAndWait } from '../support/emulators'
import {
  dragColumnHeader,
  getColumnHeader,
  getColumnWidth,
  getFirstGridRow,
  getGrid,
  openColumnMenu,
  resizeColumnHeader,
} from '../support/grid'

export const getLayoutPath = (uid: string) =>
  `userPreferences/${uid}/grids/sets`

export const getSetsGrid = (page: Page) => getGrid({ name: 'Sets', page })

export const getSetsHeader = ({ name, page }: { name: string; page: Page }) =>
  getColumnHeader({ grid: getSetsGrid(page), name })

export const getSetsColumnWidth = ({
  name,
  page,
}: {
  name: string
  page: Page
}) => getColumnWidth({ grid: getSetsGrid(page), name })

export const getFirstSetRow = (page: Page) => getFirstGridRow(getSetsGrid(page))

const getTotalRow = (page: Page) =>
  getSetsGrid(page)
    .getByRole('row')
    .filter({ has: page.getByRole('gridcell') })
    .filter({ hasNot: page.getByRole('button', { name: /^Edit / }) })

export const reloadSets = async (page: Page) => {
  await page.reload()
  await expect(getSetsHeader({ name: 'Name', page })).toBeVisible()
}

export const hideColumn = async ({
  name,
  page,
}: {
  name: string
  page: Page
}) => {
  const columnMenu = await openColumnMenu({ name, page })
  await columnMenu.getByRole('menuitem', { name: 'Hide column' }).click()
}

export const resetColumns = async (page: Page) => {
  const columnMenu = await openColumnMenu({ name: 'Name', page })
  await columnMenu.getByRole('menuitem', { name: 'Reset columns' }).click()
  await page
    .getByRole('dialog', { name: 'Reset the columns?' })
    .getByRole('button', { name: 'Reset' })
    .click()
}

export const saveLayout = ({
  change,
  page,
  uid,
}: {
  change: () => Promise<unknown>
  page: Page
  uid: string
}) => saveAndWait({ page, path: getLayoutPath(uid), run: change })

export const openColumnChooser = async (page: Page) => {
  await page.getByRole('button', { name: 'Columns' }).click()
  return page.getByRole('complementary', { name: 'Columns' })
}

export const expectNamePinnedLeft = async (page: Page) => {
  const nameMenu = await openColumnMenu({ name: 'Name', page })
  await nameMenu.getByRole('menuitem', { name: /^Pin column/ }).click()
  await expect(page.getByRole('menuitemradio', { name: 'Left' })).toBeChecked()
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('menu')).toHaveCount(0)
}

export const expectSortedBySubthemeThenRelease = async (page: Page) => {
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

export const layoutChanges = [
  {
    setting: 'a hidden column',
    change: (page) => hideColumn({ name: 'Subtheme', page }),
    expectChanged: (page) =>
      expect(getSetsHeader({ name: 'Subtheme', page })).toHaveCount(0),
    expectDefault: (page) =>
      expect(getSetsHeader({ name: 'Subtheme', page })).toBeVisible(),
  },
  {
    setting: 'a moved column',
    change: (page) =>
      dragColumnHeader({
        grid: getSetsGrid(page),
        source: 'Subtheme',
        target: 'Name',
      }),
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
    change: (page) =>
      resizeColumnHeader({ grid: getSetsGrid(page), name: 'Name' }),
    expectChanged: (page) =>
      expect
        .poll(() => getSetsColumnWidth({ name: 'Name', page }))
        .toBeGreaterThan(200),
    expectDefault: (page) =>
      expect.poll(() => getSetsColumnWidth({ name: 'Name', page })).toBe(120),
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
      // The open menu hides the grid from role locators
      await page.keyboard.press('Escape')
      await expect(columnMenu).toHaveCount(0)
    },
    expectChanged: async (page) => {
      await expect(getSetsGrid(page).getByRole('row').nth(1)).toBeVisible()
      await expect(getTotalRow(page)).toHaveCount(0)
    },
    expectDefault: (page) => expect(getTotalRow(page)).toContainText('674'),
  },
] satisfies {
  setting: string
  change: (page: Page) => Promise<void>
  expectChanged: (page: Page) => Promise<void>
  expectDefault: (page: Page) => Promise<void>
}[]
