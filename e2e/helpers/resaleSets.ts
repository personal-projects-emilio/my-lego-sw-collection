import type { Page } from '@playwright/test'

export const addResaleSet = async (page: Page) => {
  await page.getByRole('link', { name: 'Add resale set' }).click()
  const addResaleSetDialog = page.getByRole('dialog', {
    name: 'Add a resale set',
  })
  await addResaleSetDialog.getByLabel(/^Set id/).fill('99103')
  await addResaleSetDialog.getByLabel(/^Name/).fill('Mock Slave I')
  await addResaleSetDialog.getByLabel(/^Unit bought price/).fill('50')
  await addResaleSetDialog
    .getByRole('button', { name: 'Add a resale set' })
    .click()
  return addResaleSetDialog
}

export const editResaleSetName = async (page: Page) => {
  await page.getByRole('button', { name: 'Edit 99101' }).click()
  const editResaleSetDialog = page.getByRole('dialog', { name: 'Edit 99101' })
  await editResaleSetDialog
    .getByLabel(/^Name/)
    .fill('Mock Millennium Falcon, renamed')
  await editResaleSetDialog.getByRole('button', { name: 'Save' }).click()
  return editResaleSetDialog
}
