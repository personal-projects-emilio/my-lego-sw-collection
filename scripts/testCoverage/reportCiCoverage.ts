import type { PartStatus } from './buildCoverageTable.ts'
import { writeCoverageReport, writeTable } from './writeCoverageReport.ts'

/** Turns a GitHub step outcome into what the table says. */
const parseOutcome = (outcome?: string): PartStatus => {
  if (outcome === 'success') return 'passed'
  return outcome === 'failure' ? 'failed' : 'did not run'
}

const { COVERAGE_BASE, COVERAGE_SUMMARY, E2E_OUTCOME, STORYBOOK_OUTCOME } =
  process.env
if (!COVERAGE_SUMMARY) throw new Error('COVERAGE_SUMMARY is missing')

writeTable({
  path: COVERAGE_SUMMARY,
  table: writeCoverageReport({
    basePath: COVERAGE_BASE,
    statuses: {
      unit: parseOutcome(process.env.UNIT_OUTCOME),
      storybook: parseOutcome(STORYBOOK_OUTCOME),
      e2e: parseOutcome(E2E_OUTCOME),
    },
  }),
})
