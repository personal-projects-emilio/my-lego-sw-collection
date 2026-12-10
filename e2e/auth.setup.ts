import { mockUsers } from '../mocks/mockUsers'
import { loginAs } from './actions'
import { getStorageStatePath, test } from './fixtures'

for (const user of Object.values(mockUsers)) {
  test(`log in as ${user.email}`, async ({ anonymousPage }) => {
    await loginAs({ page: anonymousPage, user })
    await anonymousPage
      .context()
      .storageState({ indexedDB: true, path: getStorageStatePath(user) })
  })
}
