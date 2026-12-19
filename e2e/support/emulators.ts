import type { Page } from '@playwright/test'
import { readFile } from 'node:fs/promises'

import {
  mockBricksetIgnoreList,
  mockLooseMinifigsList,
  mockMinifigsList,
  mockResaleSetsList,
  mockSetsList,
  mockTagsList,
  mockTimelineList,
} from '../../mocks/mockCollection'
import { mockUsers } from '../../mocks/mockUsers'

export const emulatorProjectId = 'demo-lego-sw-e2e'
export const databaseEmulatorUrl = 'http://127.0.0.1:9000'
const authEmulatorUrl = 'http://127.0.0.1:9099'

export const rulesPath = new URL('../database.rules.json', import.meta.url)

const adminHeaders = { Authorization: 'Bearer owner' }

export const createMockUsers = async () => {
  await fetch(
    `${authEmulatorUrl}/emulator/v1/projects/${emulatorProjectId}/accounts`,
    { headers: adminHeaders, method: 'DELETE' }
  )
  const response = await fetch(
    `${authEmulatorUrl}/identitytoolkit.googleapis.com/v1/projects/${emulatorProjectId}/accounts:batchCreate`,
    {
      body: JSON.stringify({
        users: Object.values(mockUsers).map(
          ({ email, isOwner, password, uid }) => ({
            customAttributes: JSON.stringify({ owner: isOwner }),
            email,
            localId: uid,
            rawPassword: password,
          })
        ),
      }),
      headers: { ...adminHeaders, 'Content-Type': 'application/json' },
      method: 'POST',
    }
  )
  const { error } = await response.json()
  if (!response.ok || error?.length)
    throw new Error(`Creating the mock users failed: ${JSON.stringify(error)}`)
}

const putAsAdmin = async ({
  body,
  namespace,
  path,
}: {
  body: string
  namespace: string
  path: string
}) => {
  const response = await fetch(
    `${databaseEmulatorUrl}/${path}?ns=${namespace}`,
    { body, headers: adminHeaders, method: 'PUT' }
  )
  if (!response.ok)
    throw new Error(`Seeding ${path} failed with status ${response.status}`)
}

export const seedDatabase = async (namespace: string) => {
  await putAsAdmin({
    body: await readFile(rulesPath, 'utf8'),
    namespace,
    path: '.settings/rules.json',
  })
  await putAsAdmin({
    body: JSON.stringify({
      bricksetIgnoreList: mockBricksetIgnoreList,
      looseMinifigs: mockLooseMinifigsList,
      minifigs: mockMinifigsList,
      resaleSets: mockResaleSetsList,
      sets: mockSetsList,
      tags: mockTagsList,
      timeline: mockTimelineList,
    }),
    namespace,
    path: '.json',
  })
}

export const failNextRequest = async ({
  method = 'PUT',
  page,
  path,
  skip = 0,
}: {
  method?: 'DELETE' | 'GET' | 'PUT'
  page: Page
  path: string
  skip?: number
}) => {
  let requestsLeft = skip + 1
  await page.route(
    (url) =>
      url.origin === databaseEmulatorUrl && url.pathname === `/${path}.json`,
    (route) => {
      if (requestsLeft === 0 || route.request().method() !== method)
        return route.fallback()
      requestsLeft -= 1
      if (requestsLeft > 0) return route.fallback()
      return route.fulfill({ status: 500, json: { error: 'Forced failure' } })
    }
  )
}

export const waitForSave = ({ page, path }: { page: Page; path: string }) =>
  page.waitForResponse(
    (response) =>
      new URL(response.url()).pathname === `/${path}.json` &&
      response.request().method() !== 'GET'
  )

export const saveAndWait = async ({
  page,
  path,
  run,
}: {
  page: Page
  path: string
  run: () => Promise<unknown>
}) => {
  await Promise.all([waitForSave({ page, path }), run()])
}
