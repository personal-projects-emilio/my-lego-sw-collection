import type { Locator, Page } from '@playwright/test'

export const openTagsDrawer = async (page: Page) => {
  await page.goto('/sets/add')
  await page
    .getByRole('dialog', { name: 'Add a set' })
    .getByRole('button', { name: 'Edit the tag vocabulary' })
    .click()
  return page.getByRole('dialog', { name: /^Tags/ })
}

export const getTagTree = (tagsDrawer: Locator) =>
  tagsDrawer.getByRole('list', { name: 'Tag tree' })

export const addRootTag = async ({
  label = 'Mock Bounty Hunters',
  tagsDrawer,
}: {
  label?: string
  tagsDrawer: Locator
}) => {
  await tagsDrawer.getByRole('button', { name: 'Add root' }).click()
  const tagLabelInput = tagsDrawer.getByRole('textbox', { name: 'Tag label' })
  await tagLabelInput.fill(label)
  await tagLabelInput.press('Enter')
}

export const openTagActionsMenu = async ({
  label,
  page,
  tagsDrawer,
}: {
  label: string
  page: Page
  tagsDrawer: Locator
}) => {
  await tagsDrawer.getByRole('button', { name: `Actions for ${label}` }).click()
  return page.getByRole('menu')
}
