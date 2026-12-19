import { expect, type Page } from '@playwright/test'

import { pickOption, pickTimelineOption } from '../support/actions'
import { expectGridRows, getGrid, openColumnMenu } from '../support/grid'

const getFiltersDrawer = (page: Page) =>
  page.getByRole('dialog', { name: 'Filters' })

export const filterBySubtheme = async (page: Page) => {
  const subthemeMenu = await openColumnMenu({ name: 'Subtheme', page })
  await subthemeMenu.getByRole('menuitem', { name: 'Filter' }).click()
  await pickOption({
    container: page.getByRole('dialog'),
    field: 'Subtheme',
    option: 'The Mandalorian',
  })
  await page.keyboard.press('Escape')
  await page.keyboard.press('Escape')
}

export const getSubthemeChip = (page: Page) =>
  page.getByRole('group', { name: 'Subtheme filter' })

export const expectSets = ({
  hidden,
  page,
  shown,
}: {
  hidden: (number | string)[]
  page: Page
  shown: (number | string)[]
}) => expectGridRows({ grid: getGrid({ name: 'Sets', page }), hidden, shown })

export const expectOnlyMandalorianSets = (page: Page) =>
  expectSets({ hidden: [99001], page, shown: [99006] })

export const openFiltersDrawer = async (page: Page) => {
  await page.getByRole('button', { name: /^Filters/ }).click()
  return getFiltersDrawer(page)
}

export const editFilters = async ({
  edit,
  page,
}: {
  edit: () => Promise<unknown>
  page: Page
}) => {
  const filtersDrawer = await openFiltersDrawer(page)
  await edit()
  await filtersDrawer.getByRole('button', { name: 'Close' }).click()
  await expect(filtersDrawer).toBeHidden()
}

export const pickBooleanFilter = ({
  choice,
  field,
  page,
}: {
  choice: string
  field: string
  page: Page
}) =>
  getFiltersDrawer(page)
    .getByRole('group', { name: field })
    .getByRole('button', { name: choice })
    .click()

export const pickFilterOption = async ({
  field,
  option,
  page,
}: {
  field: string
  option: RegExp
  page: Page
}) => {
  await pickOption({ container: getFiltersDrawer(page), field, option })
  await page.keyboard.press('Escape')
}

export const pickTimelineFilter = ({
  option,
  page,
}: {
  option: RegExp
  page: Page
}) => pickTimelineOption({ container: getFiltersDrawer(page), option })

export const clearFiltersInDrawer = (page: Page) =>
  getFiltersDrawer(page).getByRole('button', { name: 'Clear all' }).click()
