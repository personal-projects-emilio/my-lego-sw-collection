import { type Browser, type Page, test as base } from '@playwright/test'
import { fileURLToPath } from 'node:url'

import { type MockUser, mockUsers } from '../../mocks/mockUsers'
import { saveCoverage, startCoverage } from './coverage'
import { databaseEmulatorUrl, seedDatabase } from './emulators'

export const mapRolesToUsers = {
  anonymous: undefined,
  otherUser: mockUsers.otherUser,
  owner: mockUsers.owner,
} as const

export type Role = keyof typeof mapRolesToUsers

export const roleCases = [
  { role: 'owner', isSaved: true },
  { role: 'otherUser', isSaved: false },
  { role: 'anonymous', isSaved: false },
] as const satisfies { role: Role; isSaved: boolean }[]

export const getStorageStatePath = ({ uid }: MockUser) =>
  fileURLToPath(new URL(`../.auth/${uid}.json`, import.meta.url))

const openRolePage = async ({
  browser,
  namespace,
  role,
}: {
  browser: Browser
  namespace: string
  role: Role
}) => {
  const user = mapRolesToUsers[role]
  const context = await browser.newContext({
    storageState: user && getStorageStatePath(user),
  })
  await context.route(`${databaseEmulatorUrl}/**`, (route) => {
    const url = new URL(route.request().url())
    url.searchParams.set('ns', namespace)
    return route.fallback({ url: url.toString() })
  })
  await context.route(
    /^https:\/\/([\w-]+\.)*(brickset|bricklink)\.com\//,
    (route) => route.abort('blockedbyclient')
  )
  await startCoverage({ context })
  return context.newPage()
}

const buildRolePageFixture =
  (role: Role) =>
  async (
    { browser, namespace }: { browser: Browser; namespace: string },
    use: (page: Page) => Promise<void>
  ) => {
    const page = await openRolePage({ browser, namespace, role })
    await use(page)
    await saveCoverage(page)
    await page.context().close()
  }

type RoleFixtures = {
  anonymousPage: Page
  namespace: string
  ownerPage: Page
  role: Role
  rolePage: Page
}

export const test = base.extend<RoleFixtures>({
  namespace: [
    async ({}, use, testInfo) => {
      const namespace = `e2e-${testInfo.workerIndex}`
      await seedDatabase(namespace)
      await use(namespace)
    },
    { auto: true },
  ],
  role: ['anonymous', { option: true }],
  rolePage: async ({ browser, namespace, role }, use) => {
    const page = await openRolePage({ browser, namespace, role })
    await use(page)
    await saveCoverage(page)
    await page.context().close()
  },
  anonymousPage: buildRolePageFixture('anonymous'),
  ownerPage: buildRolePageFixture('owner'),
})

export { expect } from '@playwright/test'
