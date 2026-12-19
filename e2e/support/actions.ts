import { expect, type Page } from '@playwright/test'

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
