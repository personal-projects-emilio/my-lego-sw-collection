import type { Locator, Page } from '@playwright/test'

export const getAppTabs = (page: Page) =>
  page.getByRole('tablist', { name: 'Application tab navigation' })

export const getSnackbar = (page: Page) =>
  page
    .getByRole('alert')
    .filter({ has: page.getByRole('button', { name: 'Close' }) })

export const getSearchField = (page: Page) =>
  page
    .getByRole('search', { name: 'Filter' })
    .getByRole('textbox', { name: 'Search' })

export const getGrid = ({ name, page }: { name: string; page: Page }) =>
  page.getByRole('region', { name }).getByRole('grid')

export const getColumnHeader = ({
  grid,
  name,
}: {
  grid: Locator
  name: string
}) =>
  grid.getByRole('columnheader', {
    name: new RegExp(`^${name} `),
  })

export const getGridRow = ({
  grid,
  itemId,
}: {
  grid: Locator
  itemId: number | string
}) =>
  grid.getByRole('row').filter({
    has: grid.page().getByRole('gridcell', {
      name: new RegExp(` ${itemId}$`),
    }),
  })

export const getGridCell = async ({
  column,
  grid,
  itemId,
}: {
  column: string
  grid: Locator
  itemId: number | string
}) => {
  const columnIndex = await getColumnHeader({
    grid,
    name: column,
  }).getAttribute('aria-colindex')
  return getGridRow({ grid, itemId }).locator(
    `[role="gridcell"][aria-colindex="${columnIndex}"]`
  )
}
