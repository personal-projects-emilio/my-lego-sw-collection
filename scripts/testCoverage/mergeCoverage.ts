import {
  type CoverageMap,
  type CoverageMapData,
  createCoverageMap,
} from '@vitest/istanbul-lib-coverage'

import type { TestKind } from './coverageParts.ts'

export const metrics = ['lines', 'statements', 'functions', 'branches'] as const

export type Metric = (typeof metrics)[number]

const toMapData = (map: CoverageMap): CoverageMapData =>
  JSON.parse(JSON.stringify(map))

const buildUncoveredMap = (map: CoverageMap) => {
  const uncovered = createCoverageMap(toMapData(map))
  uncovered
    .files()
    .forEach((file) => uncovered.fileCoverageFor(file).resetHits())
  return uncovered
}

/** Merges the parts, so code run by several kinds of tests counts once. */
export const mergeMaps = (maps: CoverageMap[]) => {
  const merged = createCoverageMap()
  maps.forEach((map) => merged.merge(toMapData(map)))
  return merged
}

/** Adds the files the e2e app never loads, so every part has the same files. */
export const addMissingFiles = ({
  allFiles,
  map,
}: {
  allFiles: CoverageMap
  map: CoverageMap
}) => {
  const missing = buildUncoveredMap(allFiles)
  missing.filter((file) => !map.files().includes(file))
  return mergeMaps([map, missing])
}

const getFileTotals = ({ file, map }: { file: string; map: CoverageMap }) => {
  const summary = map.fileCoverageFor(file).toSummary()
  return metrics.map((metric) => summary[metric].total).join('/')
}

/** The files the parts don't count the same way, which makes the total wrong. */
export const findMismatchedFiles = (
  parts: Partial<Record<TestKind, CoverageMap>>
) => {
  const maps = Object.values(parts)
  const files = new Set(maps.flatMap((map) => map.files()))
  return [...files]
    .filter((file) => {
      const totals = maps
        .filter((map) => map.files().includes(file))
        .map((map) => getFileTotals({ file, map }))
      return new Set(totals).size > 1
    })
    .sort()
}
