import { createCoverageMap } from '@vitest/istanbul-lib-coverage'
import { expect, test } from 'vitest'

import {
  addMissingFiles,
  findMismatchedFiles,
  mergeMaps,
} from './mergeCoverage.ts'

const buildMap = ({
  files,
  shiftedLines = 0,
}: {
  files: Record<string, number[]>
  /** How many statements start one column later */
  shiftedLines?: number
}) =>
  createCoverageMap(
    Object.fromEntries(
      Object.entries(files).map(([path, hits]) => [
        path,
        {
          path,
          statementMap: Object.fromEntries(
            hits.map((_, index) => [
              index,
              {
                start: {
                  line: index + 1,
                  column: index < shiftedLines ? 1 : 0,
                },
                end: { line: index + 1, column: 10 },
              },
            ])
          ),
          fnMap: {},
          branchMap: {},
          s: Object.fromEntries(hits.map((hit, index) => [index, hit])),
          f: {},
          b: {},
        },
      ])
    )
  )

test('counts a statement run by two kinds of tests once', () => {
  const unit = buildMap({ files: { 'a.ts': [1, 0, 0] } })
  const merged = mergeMaps([unit, buildMap({ files: { 'a.ts': [2, 3, 0] } })])
  expect(merged.getCoverageSummary().statements).toMatchObject({
    covered: 2,
    total: 3,
  })
  expect(unit.getCoverageSummary().statements.covered).toBe(1)
})

test('adds the files a part never loads as uncovered', () => {
  const map = addMissingFiles({
    allFiles: buildMap({ files: { 'a.ts': [1, 1], 'b.ts': [1, 1, 1] } }),
    map: buildMap({ files: { 'a.ts': [1, 0] } }),
  })
  expect(map.files().sort()).toEqual(['a.ts', 'b.ts'])
  expect(map.getCoverageSummary().statements).toMatchObject({
    covered: 1,
    total: 5,
  })
})

test.for([
  {
    name: 'the same counts',
    e2e: buildMap({ files: { 'a.ts': [0, 1] } }),
    expected: [],
  },
  {
    name: 'another count',
    e2e: buildMap({ files: { 'a.ts': [1, 1, 1] } }),
    expected: ['a.ts'],
  },
  {
    name: 'a file missing in one part',
    e2e: buildMap({ files: {} }),
    expected: [],
  },
])('finds mismatched files with $name', ({ e2e, expected }) => {
  expect(
    findMismatchedFiles({
      unit: buildMap({ files: { 'a.ts': [1, 0] } }),
      e2e,
    })
  ).toEqual(expected)
})

test.for([
  { name: 'reports', shiftedLines: 2, expected: ['a.ts'] },
  { name: 'tolerates', shiftedLines: 1, expected: [] },
])(
  '$name $shiftedLines of 100 statements at another position',
  ({ shiftedLines, expected }) => {
    const files = { 'a.ts': Array.from({ length: 100 }, () => 1) }
    expect(
      findMismatchedFiles({
        unit: buildMap({ files }),
        e2e: buildMap({ files, shiftedLines }),
      })
    ).toEqual(expected)
  }
)
