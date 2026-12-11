import { expect, type Page } from '@playwright/test'

import { expectGridRows, getGrid } from '../support/grid'

const getFiltersDrawer = (page: Page) =>
  page.getByRole('dialog', { name: 'Filters' })

export const filterBySubtheme = async (page: Page) => {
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
  await getFiltersDrawer(page).getByRole('combobox', { name: field }).click()
  await page.getByRole('option', { name: option }).click()
  await page.keyboard.press('Escape')
}

export const pickTimelineFilter = async ({
  option,
  page,
}: {
  option: RegExp
  page: Page
}) => {
  await getFiltersDrawer(page)
    .getByRole('combobox', { name: 'Timeline' })
    .click()
  await page
    .getByRole('group', { name: 'Timeline options' })
    .getByRole('button', { name: option })
    .click()
  await page.keyboard.press('Escape')
}

export const clearFiltersInDrawer = (page: Page) =>
  getFiltersDrawer(page).getByRole('button', { name: 'Clear all' }).click()
