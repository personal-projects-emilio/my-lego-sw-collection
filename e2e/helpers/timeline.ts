import { expect, type Page } from '@playwright/test'

import { pickOption } from '../support/actions'
import { saveAndWait } from '../support/emulators'

export const getEntryCard = ({ label, page }: { label: string; page: Page }) =>
  page
    .getByRole('main')
    .getByRole('button', { name: new RegExp(`^(Movie |Show )?${label}( |$)`) })

export const addEntry = async (page: Page) => {
  await page.getByRole('button', { name: 'New timeline entry' }).click()
  const newEntryForm = page.getByRole('form', { name: 'New timeline entry' })
  await newEntryForm.getByLabel(/^Label/).fill('Mock Holiday Special')
  await newEntryForm.getByRole('button', { name: 'Save' }).click()
  return newEntryForm
}

export const renameEntry = async (page: Page) => {
  await getEntryCard({ label: 'A New Hope', page }).click()
  const editEntryForm = page.getByRole('form', { name: 'Edit timeline entry' })
  await editEntryForm.getByLabel(/^Label/).fill('A New Hope, renamed')
  await editEntryForm.getByRole('button', { name: 'Save' }).click()
  return editEntryForm
}

export const deleteEntry = async (page: Page) => {
  await getEntryCard({ label: 'The Mandalorian', page }).click()
  const editEntryForm = page.getByRole('form', { name: 'Edit timeline entry' })
  await editEntryForm.getByRole('button', { name: 'Delete' }).click()
  await editEntryForm.getByRole('button', { name: 'Confirm delete' }).click()
  return editEntryForm
}

export const actionCases = [
  {
    action: 'adds an entry',
    run: addEntry,
    label: 'Mock Holiday Special',
    isAdded: true,
  },
  {
    action: 'renames an entry',
    run: renameEntry,
    label: 'A New Hope, renamed',
    isAdded: true,
  },
  {
    action: 'deletes an entry',
    run: deleteEntry,
    label: 'The Mandalorian',
    isAdded: false,
  },
] as const

export const addEntryInside = async ({
  kind,
  label,
  page,
  parent,
}: {
  kind: string
  label: string
  page: Page
  parent?: string
}) => {
  await page.getByRole('button', { name: 'New timeline entry' }).click()
  const newEntryForm = page.getByRole('form', { name: 'New timeline entry' })
  await pickOption({ container: newEntryForm, field: 'Kind', option: kind })
  if (parent)
    await pickOption({
      container: newEntryForm,
      field: 'Parent',
      option: parent,
    })
  await newEntryForm.getByLabel('Start year').fill('-232')
  await newEntryForm.getByLabel(/^Label/).fill(label)
  await saveAndWait({
    page,
    path: 'timeline',
    run: () => newEntryForm.getByRole('button', { name: 'Save' }).click(),
  })
  await expect(newEntryForm).toBeHidden()
}
