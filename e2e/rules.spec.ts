import { mockUsers } from '../mocks/mockUsers'
import { databaseEmulatorUrl, getIdToken, readDatabase } from './emulators'
import { expect, mapRolesToUsers, type Role, test } from './fixtures'

const everyRole: Role[] = ['owner', 'otherUser', 'anonymous']
const ownerOnly: Role[] = ['owner']

const publicPaths = ['sets', 'minifigs', 'looseMinifigs', 'tags', 'timeline']
const privatePaths = ['resaleSets', 'bricksetIgnoreList']

const ruleCases: {
  path: string
  method: string
  allowedRoles: Role[]
  testedRoles?: Role[]
}[] = [
  ...publicPaths.flatMap((path) => [
    { path, method: 'GET', allowedRoles: everyRole },
    { path, method: 'PUT', allowedRoles: ownerOnly },
  ]),
  ...privatePaths.flatMap((path) => [
    { path, method: 'GET', allowedRoles: ownerOnly },
    { path, method: 'PUT', allowedRoles: ownerOnly },
  ]),
  ...(['owner', 'otherUser'] as const).flatMap((preferencesOwner) =>
    ['GET', 'PUT'].map((method) => ({
      path: `userPreferences/${mockUsers[preferencesOwner].uid}`,
      method,
      allowedRoles: [preferencesOwner],
      testedRoles: [preferencesOwner, 'anonymous'],
    }))
  ),
]

for (const role of everyRole) {
  test.describe(`database rules as ${role}`, () => {
    for (const {
      path,
      method,
      allowedRoles,
      testedRoles = everyRole,
    } of ruleCases) {
      if (!testedRoles.includes(role)) continue
      const isAllowed = allowedRoles.includes(role)

      test(`${isAllowed ? 'allows' : 'refuses'} ${method} ${path}`, async ({
        namespace,
      }) => {
        const user = mapRolesToUsers[role]
        const query = new URLSearchParams({ ns: namespace })
        if (user) query.set('auth', await getIdToken(user))
        const currentValue = await readDatabase({ namespace, path })
        const response = await fetch(
          `${databaseEmulatorUrl}/${path}.json?${query}`,
          method === 'PUT'
            ? { body: JSON.stringify(currentValue ?? {}), method }
            : { method }
        )
        expect(response.ok).toBe(isAllowed)
      })
    }
  })
}
