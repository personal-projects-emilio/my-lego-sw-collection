import { actionCases, addEntryInside, getEntryCard } from './helpers/timeline'
import { failNextRequest, waitForSave } from './support/emulators'
import { expect, roleCases, test } from './support/fixtures'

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
