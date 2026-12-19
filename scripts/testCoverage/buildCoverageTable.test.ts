import type { CoverageSummaryData } from '@vitest/istanbul-lib-coverage'
import { describe, expect, test } from 'vitest'

import {
  buildCoverageTable,
  formatChange,
  type PartResult,
} from './buildCoverageTable.ts'

const buildSummary = (pct: number): CoverageSummaryData => {
  const totals = { covered: pct, pct, skipped: 0, total: 100 }
  return {
    lines: totals,
    statements: totals,
    functions: totals,
    branches: totals,
  }
}

const buildPassed = (pct: number): PartResult => ({
  status: 'passed',
  summary: buildSummary(pct),
})

const passedParts = {
  unit: buildPassed(30),
  storybook: buildPassed(60),
  e2e: buildPassed(80),
}

test.for([
  { base: 73.37, current: 90.21, expected: '⬆️ +16.84 pp' },
  { base: 90.5, current: 90.3, expected: '⬇️ -0.2 pp' },
  { base: 90, current: 90, expected: '(no change)' },
])(
  'formats the change from $base to $current',
  ({ base, current, expected }) => {
    expect(formatChange({ base, current })).toBe(expected)
  }
)

describe('buildCoverageTable', () => {
  test.for([
    {
      name: 'shows the total and its change',
      base: buildSummary(88),
      row: '| Lines | 30% | 60% | 80% | **90%** (90 / 100) ⬆️ +2 pp |',
    },
    {
      name: 'shows the total alone without a base',
      base: undefined,
      row: '| Lines | 30% | 60% | 80% | **90%** (90 / 100) |',
    },
  ])('$name', ({ base, row }) => {
    const table = buildCoverageTable({
      base,
      mismatchedFiles: [],
      parts: passedParts,
      total: buildSummary(90),
    })
    expect(table).toContain('|  | Unit | Storybook | E2E | Total |')
    expect(table).toContain(row)
    expect(table).not.toContain('No total')
    expect(table).not.toContain('⚠️')
  })

  test.for(['failed', 'did not run', 'no coverage recorded'] as const)(
    'leaves out the total when a part says "%s"',
    (status) => {
      const table = buildCoverageTable({
        mismatchedFiles: [],
        parts: { ...passedParts, e2e: { status } },
      })
      expect(table).toContain('|  | Unit | Storybook | E2E |\n')
      expect(table).toContain(`| Lines | 30% | 60% | ${status} |`)
      expect(table).toContain(`every kind of test: E2E ${status}.`)
    }
  )

  test('warns about files the parts count differently', () => {
    expect(
      buildCoverageTable({
        mismatchedFiles: ['src/a.ts', 'src/b.ts'],
        parts: passedParts,
        total: buildSummary(90),
      })
    ).toContain(
      "don't count some files the same way (2, for example `src/a.ts`)"
    )
  })
})
