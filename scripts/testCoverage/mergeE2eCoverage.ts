import { createCoverageMap } from '@vitest/istanbul-lib-coverage'
import { createSourceMapStore } from '@vitest/istanbul-lib-source-maps'
import { readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { getPartDirectory, getPartPath } from './coverageParts.ts'

export const rawDirectory = resolve(getPartDirectory('e2e'), 'raw')

export const sourceMapsPath = resolve(
  getPartDirectory('e2e'),
  'sourceMaps.json'
)

export const clearE2eCoverage = () => {
  rmSync(rawDirectory, { force: true, recursive: true })
  rmSync(getPartPath('e2e'), { force: true })
}

/** Merges what every page recorded into one file that points at `src`. */
export const mergeE2eCoverage = async () => {
  const recorded = createCoverageMap()
  for (const file of readdirSync(rawDirectory))
    recorded.merge(
      JSON.parse(readFileSync(resolve(rawDirectory, file), 'utf8'))
    )
  const store = createSourceMapStore()
  const sourceMaps = JSON.parse(readFileSync(sourceMapsPath, 'utf8'))
  for (const file of recorded.files()) store.registerMap(file, sourceMaps[file])
  const merged = await store.transformCoverage(recorded)
  writeFileSync(getPartPath('e2e'), JSON.stringify(merged))
  rmSync(rawDirectory, { recursive: true })
}
