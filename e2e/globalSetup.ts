import { access } from 'node:fs/promises'

import { createMockUsers, rulesPath } from './support/emulators'

const checkRulesFile = () =>
  access(rulesPath).catch(() => {
    throw new Error(
      'Missing e2e/database.rules.json: copy your Realtime Database rules there (the file is gitignored)'
    )
  })

export default async () => {
  await checkRulesFile()
  await createMockUsers()
}
