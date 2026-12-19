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

/** The share of code the merge may count twice, for tiny position differences. */
const toleratedDuplicates = 0.01

const getFileTotals = ({ file, map }: { file: string; map: CoverageMap }) => {
  const summary = map.fileCoverageFor(file).toSummary()
  return metrics.map((metric) => summary[metric].total)
}

/** The files the merge counts partly twice, when that is too much to ignore. */
const findDuplicatedFiles = (maps: CoverageMap[]) => {
  const merged = mergeMaps(maps)
  const files = merged.files().map((file) => {
    const partTotals = maps
      .filter((map) => map.files().includes(file))
      .map((map) => getFileTotals({ file, map }))
    const totals = getFileTotals({ file, map: merged })
    const duplicates = totals.map(
      (total, index) =>
        total - Math.max(...partTotals.map((part) => part[index]))
    )
    return { duplicates, file, totals }
  })
  const isTolerated = metrics.every((_, index) => {
    const duplicates = files.reduce(
      (sum, file) => sum + file.duplicates[index],
      0
    )
    const total = files.reduce((sum, file) => sum + file.totals[index], 0)
    return duplicates <= total * toleratedDuplicates
  })
  return isTolerated
    ? []
    : files
        .filter(({ duplicates }) => duplicates.some((count) => count > 0))
        .map(({ file }) => file)
}

/** The files the parts don't count the same way, which makes the total wrong. */
export const findMismatchedFiles = (
  parts: Partial<Record<TestKind, CoverageMap>>
) => {
  const maps = Object.values(parts)
  const files = [...new Set(maps.flatMap((map) => map.files()))]
  const differentFiles = files.filter((file) => {
    const totals = maps
      .filter((map) => map.files().includes(file))
      .map((map) => getFileTotals({ file, map }).join('/'))
    return new Set(totals).size > 1
  })
  return [...new Set([...differentFiles, ...findDuplicatedFiles(maps)])].sort()
}
