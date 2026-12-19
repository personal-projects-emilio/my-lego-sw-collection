import { mockUsers } from '../mocks/mockUsers'
import { appPaths, collectPrivateReads, ownerOnlyTabs } from './helpers/auth'
import { loginAs } from './support/actions'
import { expect, test } from './support/fixtures'
import { getAppTabs } from './support/selectors'

for (const { role, isOwner, loginTab } of [
  { role: 'owner', isOwner: true, loginTab: 'Logout' },
  { role: 'otherUser', isOwner: false, loginTab: 'Logout' },
  { role: 'anonymous', isOwner: false, loginTab: 'Login' },
] as const) {
  test.describe(`navigation as ${role}`, () => {
    test.use({ role })

    test(`shows the ${loginTab} tab and ${isOwner ? 'the' : 'no'} owner tabs`, async ({
      rolePage: page,
    }) => {
      await page.goto('/minifigs')
      const appTabs = getAppTabs(page)
      await expect(appTabs.getByRole('tab', { name: loginTab })).toBeVisible()
      for (const tab of ownerOnlyTabs)
        await expect(appTabs.getByRole('tab', { name: tab })).toHaveCount(
          isOwner ? 1 : 0
        )
      await expect(
        page.getByRole('button', { name: 'Import Brickset CSV' })
      ).toHaveCount(isOwner ? 1 : 0)
    })

    test(`${isOwner ? 'reads' : 'never reads'} the resale sets and the ignore list`, async ({
      rolePage: page,
    }) => {
      const privateReads = collectPrivateReads(page)
      for (const path of appPaths) {
        await page.goto(path)
        await expect(getAppTabs(page)).toBeVisible()
        // Leaves time for a read sent after the tabs render
        await page.waitForLoadState('networkidle')
      }
      if (isOwner) {
        await page.goto('/sets')
        await page.getByRole('button', { name: 'Import Brickset CSV' }).click()
        await expect(
          page.getByRole('dialog', { name: 'Import a Brickset CSV' })
        ).toBeVisible()
        await expect
          .poll(() => [...new Set(privateReads)].sort())
          .toEqual(['/bricksetIgnoreList.json', '/resaleSets.json'])
      } else expect(privateReads).toEqual([])
    })
  })
}

for (const role of ['otherUser', 'anonymous'] as const) {
  test.describe(`owner pages as ${role}`, () => {
    test.use({ role })

    for (const { path, redirectPath } of [
      { path: '/loose-minifigs', redirectPath: '/minifigs' },
      { path: '/resale-sets', redirectPath: '/sets' },
    ])
      test(`sends ${path} back to ${redirectPath}`, async ({
        rolePage: page,
      }) => {
        await page.goto(path)
        await expect(page).toHaveURL(new RegExp(`${redirectPath}$`))
      })
  })
}

test.describe('login', () => {
  for (const user of Object.values(mockUsers)) {
    test(`logs in and out as ${user.email}`, async ({
      anonymousPage: page,
    }) => {
      await loginAs({ page, user })
      await expect(page).toHaveURL(/\/minifigs$/)
      const appTabs = getAppTabs(page)
      await expect(
        appTabs.getByRole('tab', { name: 'Resale sets' })
      ).toHaveCount(user.isOwner ? 1 : 0)
      await appTabs.getByRole('tab', { name: 'Logout' }).click()
      await expect(appTabs.getByRole('tab', { name: 'Login' })).toBeVisible()
      await expect(
        appTabs.getByRole('tab', { name: 'Resale sets' })
      ).toHaveCount(0)
    })
  }

  for (const { name, email, password, message } of [
    {
      name: 'an empty form',
      email: '',
      password: '',
      message: 'Email is required',
    },
    {
      name: 'an invalid email',
      email: 'not-an-email',
      password: 'x',
      message: 'Please enter a valid email',
    },
    {
      name: 'a wrong password',
      email: mockUsers.owner.email,
      password: 'wrong-password',
      message: 'Wrong email or password',
    },
  ]) {
    test(`shows an error for ${name}`, async ({ anonymousPage: page }) => {
      await page.goto('/auth')
      await page.getByLabel('Email').fill(email)
      await page.getByLabel(/^Password/).fill(password)
      await page.getByRole('button', { name: 'Login' }).click()
      await expect(page.getByText(message)).toBeVisible()
      await expect(
        getAppTabs(page).getByRole('tab', { name: 'Login' })
      ).toBeVisible()
    })
  }
})
