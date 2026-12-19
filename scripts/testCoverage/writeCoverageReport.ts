import type { CoverageMap } from '@vitest/istanbul-lib-coverage'
import { create, createContext } from '@vitest/istanbul-lib-report'
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { relative } from 'node:path'

import {
  buildCoverageTable,
  type PartResult,
  type PartStatus,
} from './buildCoverageTable.ts'
import { readPart, type TestKind } from './coverageParts.ts'
import {
  addMissingFiles,
  findMismatchedFiles,
  mergeMaps,
} from './mergeCoverage.ts'

const reportDirectory = 'coverage'

const readPassedPart = ({
  kind,
  statuses,
}: {
  kind: TestKind
  statuses: Record<TestKind, PartStatus>
}) => (statuses[kind] === 'passed' ? readPart(kind) : undefined)

const readBase = (basePath?: string) =>
  basePath && existsSync(basePath)
    ? JSON.parse(readFileSync(basePath, 'utf8')).total
    : undefined

/** Writes the merged report to `coverage/` and returns the Markdown table. */
export const writeCoverageReport = ({
  basePath,
  statuses,
}: {
  basePath?: string
  statuses: Record<TestKind, PartStatus>
}) => {
  rmSync(reportDirectory, { force: true, recursive: true })
  const unit = readPassedPart({ kind: 'unit', statuses })
  const storybook = readPassedPart({ kind: 'storybook', statuses })
  const recordedE2e = readPassedPart({ kind: 'e2e', statuses })
  // A part that failed still lists every file
  const allFiles = readPart('unit') ?? readPart('storybook')
  const e2e =
    recordedE2e && allFiles
      ? addMissingFiles({ allFiles, map: recordedE2e })
      : recordedE2e

  const getResult = ({
    kind,
    map,
  }: {
    kind: TestKind
    map?: CoverageMap
  }): PartResult =>
    map
      ? { status: 'passed', summary: map.getCoverageSummary().toJSON() }
      : {
          status:
            statuses[kind] === 'passed'
              ? 'no coverage recorded'
              : statuses[kind],
        }

  const total =
    unit && storybook && e2e ? mergeMaps([unit, storybook, e2e]) : undefined
  if (total) {
    const context = createContext({ coverageMap: total, dir: reportDirectory })
    create('html').execute(context)
    create('json').execute(context)
    create('json-summary').execute(context)
  }

  return buildCoverageTable({
    base: readBase(basePath),
    mismatchedFiles: findMismatchedFiles({
      ...(unit && { unit }),
      ...(storybook && { storybook }),
      ...(e2e && { e2e }),
    }).map((file) => relative(process.cwd(), file)),
    parts: {
      unit: getResult({ kind: 'unit', map: unit }),
      storybook: getResult({ kind: 'storybook', map: storybook }),
      e2e: getResult({ kind: 'e2e', map: e2e }),
    },
    total: total?.getCoverageSummary().toJSON(),
  })
}

export const writeTable = ({ path, table }: { path: string; table: string }) =>
  writeFileSync(path, table)
