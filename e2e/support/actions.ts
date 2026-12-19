import { expect, type Locator, type Page } from '@playwright/test'

import type { MockUser } from '../../mocks/mockUsers'
import { getAppTabs } from './selectors'

export const loginAs = async ({
  page,
  user,
}: {
  page: Page
  user: MockUser
}) => {
  await page.goto('/minifigs')
  const appTabs = getAppTabs(page)
  await appTabs.getByRole('tab', { name: 'Login' }).click()
  await page.getByLabel('Email').fill(user.email)
  await page.getByLabel(/^Password/).fill(user.password)
  await page.getByRole('button', { name: 'Login' }).click()
  await expect(appTabs.getByRole('tab', { name: 'Logout' })).toBeVisible()
}

export const confirmDelete = async ({
  itemId,
  page,
}: {
  itemId: number | string
  page: Page
}) => {
  await page.getByRole('button', { name: `Delete ${itemId}` }).click()
  await page
    .getByRole('dialog', { name: `Are you sure you want to delete ${itemId}?` })
    .getByRole('button', { name: 'Delete' })
    .click()
}

export const openEditDialog = async ({
  itemId,
  page,
}: {
  itemId: number | string
  page: Page
}) => {
  await page.getByRole('button', { name: `Edit ${itemId}` }).click()
  return page.getByRole('dialog', { name: `Edit ${itemId}` })
}

export const pickOption = async ({
  container,
  field,
  option,
}: {
  container: Locator
  field: RegExp | string
  option: RegExp | string
}) => {
  await container.getByRole('combobox', { name: field }).click()
  await container.page().getByRole('option', { name: option }).click()
}

export const pickSearchedOption = async ({
  container,
  field,
  option,
  search,
}: {
  container: Locator
  field: RegExp | string
  option: RegExp | string
  search: string
}) => {
  await container.getByRole('combobox', { name: field }).fill(search)
  await container.page().getByRole('option', { name: option }).click()
}

export const pickTimelineOption = async ({
  container,
  option,
}: {
  container: Locator
  option: RegExp
}) => {
  const page = container.page()
  await container.getByRole('combobox', { name: 'Timeline' }).click()
  await page
    .getByRole('group', { name: 'Timeline options' })
    .getByRole('button', { name: option })
    .click()
  await page.keyboard.press('Escape')
}
