import { spawnSync } from 'node:child_process'
import { rmSync } from 'node:fs'

import type { PartStatus } from './buildCoverageTable.ts'
import { getPartDirectory, type TestKind, testKinds } from './coverageParts.ts'
import { writeCoverageReport } from './writeCoverageReport.ts'

const mapTestKindsToCommands = {
  unit: 'pnpm coverage:unit',
  storybook: 'pnpm coverage:storybook',
  e2e: 'pnpm e2e',
} as const satisfies Record<TestKind, string>

const runTests = (kind: TestKind): PartStatus => {
  rmSync(getPartDirectory(kind), { force: true, recursive: true })
  const { signal, status } = spawnSync(mapTestKindsToCommands[kind], {
    env: { ...process.env, COVERAGE: 'true' },
    shell: true,
    stdio: 'inherit',
  })
  // Ctrl+C stops everything, not only the current tests
  if (signal || status === 130) process.exit(130)
  return status === 0 ? 'passed' : 'failed'
}

const statuses = {
  unit: runTests('unit'),
  storybook: runTests('storybook'),
  e2e: runTests('e2e'),
}

console.log(`\n${writeCoverageReport({ statuses })}`)
if (testKinds.some((kind) => statuses[kind] !== 'passed')) process.exitCode = 1
else console.log('Open coverage/index.html for the full report.')
