import { access } from 'node:fs/promises'

import {
  clearE2eCoverage,
  mergeE2eCoverage,
} from '../scripts/testCoverage/mergeE2eCoverage.ts'
import { isCoverageOn } from './support/coverage'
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
  if (!isCoverageOn) return
  clearE2eCoverage()
  return () =>
    mergeE2eCoverage().catch((error: unknown) => {
      // The tests themselves are fine, so this must not fail them
      console.error('The e2e coverage could not be merged:', error)
    })
}
