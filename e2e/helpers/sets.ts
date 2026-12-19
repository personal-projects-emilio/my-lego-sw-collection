import type { Page } from '@playwright/test'

export const addSet = async (page: Page) => {
  await page.getByRole('link', { name: 'Add set' }).click()
  const addSetDialog = page.getByRole('dialog', { name: 'Add a set' })
  await addSetDialog.getByLabel(/^Id/).fill('99009')
  await addSetDialog.getByLabel(/^Name/).fill('Mock Y-wing')
  await addSetDialog
    .getByRole('combobox', { name: /^Subtheme/ })
    .fill('Original')
  await page.getByRole('option', { name: 'Original Trilogy' }).click()
  await addSetDialog.getByLabel(/^Location/).fill('Shelf D')
  await addSetDialog.getByRole('button', { name: 'Add a set' }).click()
  return addSetDialog
}

export const editSetName = async ({
  name,
  page,
  setId,
}: {
  name: string
  page: Page
  setId: number | string
}) => {
  await page.getByRole('button', { name: `Edit ${setId}` }).click()
  const editSetDialog = page.getByRole('dialog', { name: `Edit ${setId}` })
  await editSetDialog.getByLabel(/^Name/).fill(name)
  await editSetDialog.getByRole('button', { name: `Edit ${setId}` }).click()
  return editSetDialog
}
