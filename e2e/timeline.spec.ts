import type { Page } from '@playwright/test'

import { failNextRequest, waitForSave } from './emulators'
import { expect, roleCases, test } from './fixtures'

const getEntryCard = ({ label, page }: { label: string; page: Page }) =>
  page
    .getByRole('main')
    .getByRole('button', { name: new RegExp(`^(Movie |Show )?${label}( |$)`) })

const addEntry = async (page: Page) => {
  await page.getByRole('button', { name: 'New timeline entry' }).click()
  const newEntryForm = page.getByRole('form', { name: 'New timeline entry' })
  await newEntryForm.getByLabel(/^Label/).fill('Mock Holiday Special')
  await newEntryForm.getByRole('button', { name: 'Save' }).click()
  return newEntryForm
}

const renameEntry = async (page: Page) => {
  await getEntryCard({ label: 'A New Hope', page }).click()
  const editEntryForm = page.getByRole('form', { name: 'Edit timeline entry' })
  await editEntryForm.getByLabel(/^Label/).fill('A New Hope, renamed')
  await editEntryForm.getByRole('button', { name: 'Save' }).click()
  return editEntryForm
}

const deleteEntry = async (page: Page) => {
  await getEntryCard({ label: 'The Mandalorian', page }).click()
  const editEntryForm = page.getByRole('form', { name: 'Edit timeline entry' })
  await editEntryForm.getByRole('button', { name: 'Delete' }).click()
  await editEntryForm.getByRole('button', { name: 'Confirm delete' }).click()
  return editEntryForm
}

const actionCases = [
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

for (const { role, isSaved } of roleCases) {
  test.describe(`timeline as ${role}`, () => {
    test.use({ role })

    for (const { action, run, label, isAdded } of actionCases) {
      test(action, async ({ rolePage: page }) => {
        await page.goto('/timeline')
        await expect(await run(page)).toBeHidden()
        await expect(getEntryCard({ label, page })).toHaveCount(isAdded ? 1 : 0)

        await page.reload()
        await expect(
          getEntryCard({ label: 'Skywalker Saga', page })
        ).toBeVisible()
        await expect(getEntryCard({ label, page })).toHaveCount(
          isSaved === isAdded ? 1 : 0
        )
      })
    }
  })
}

test.describe('timeline save errors', () => {
  test.use({ role: 'owner' })

  for (const { action, run } of actionCases) {
    test(`keeps the form open with an error when it fails to save: ${action}`, async ({
      rolePage: page,
    }) => {
      await page.goto('/timeline')
      await failNextRequest({ page, path: 'timeline' })
      const entryForm = await run(page)
      await expect(
        entryForm
          .getByRole('alert')
          .filter({ hasText: 'The change could not be saved' })
      ).toBeVisible()
    })
  }
})

test.describe('timeline structure as owner', () => {
  test.use({ role: 'owner' })

  const addEntryInside = async ({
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
    await newEntryForm.getByRole('combobox', { name: 'Kind' }).click()
    await page.getByRole('option', { name: kind }).click()
    if (parent) {
      await newEntryForm.getByRole('combobox', { name: 'Parent' }).click()
      await page.getByRole('option', { name: parent }).click()
    }
    await newEntryForm.getByLabel('Start year').fill('-232')
    await newEntryForm.getByLabel(/^Label/).fill(label)
    const timelineSaved = waitForSave({ page, path: 'timeline' })
    await newEntryForm.getByRole('button', { name: 'Save' }).click()
    await timelineSaved
    await expect(newEntryForm).toBeHidden()
  }

  test('builds an era with a trilogy and a title, then deletes an era', async ({
    rolePage: page,
  }) => {
    await page.goto('/timeline')
    await page.getByRole('button', { name: 'New timeline entry' }).click()
    const newEntryForm = page.getByRole('form', { name: 'New timeline entry' })
    await expect(
      newEntryForm.getByRole('button', { name: 'Save' })
    ).toBeDisabled()
    await newEntryForm.getByRole('button', { name: 'Cancel' }).click()

    await addEntryInside({
      kind: 'None (era or trilogy)',
      label: 'Mock High Republic',
      page,
    })
    await addEntryInside({
      kind: 'None (era or trilogy)',
      label: 'Mock Republic Trilogy',
      page,
      parent: 'Mock High Republic',
    })
    await addEntryInside({
      kind: 'Movie',
      label: 'Mock Light of the Jedi',
      page,
      parent: 'Mock High Republic › Mock Republic Trilogy',
    })

    await page.reload()
    const highRepublicEra = page.getByRole('region', {
      name: /^Mock High Republic/,
    })
    await expect(
      highRepublicEra.getByRole('button', { name: /^Mock Republic Trilogy/ })
    ).toBeVisible()
    await expect(
      highRepublicEra.getByRole('button', { name: /Mock Light of the Jedi/ })
    ).toBeVisible()

    await getEntryCard({ label: 'Skywalker Saga', page }).click()
    const editEntryForm = page.getByRole('form', {
      name: 'Edit timeline entry',
    })
    await editEntryForm.getByRole('button', { name: 'Delete' }).click()
    await expect(editEntryForm.getByRole('alert')).toContainText(
      'Its trilogies become eras.'
    )
    const timelineSaved = waitForSave({ page, path: 'timeline' })
    await editEntryForm.getByRole('button', { name: 'Confirm delete' }).click()
    await timelineSaved

    await page.reload()
    await expect(
      page.getByRole('region', { name: /^Original Trilogy/ })
    ).toBeVisible()
    await expect(
      page.getByRole('region', { name: /^Skywalker Saga/ })
    ).toHaveCount(0)
  })
})
