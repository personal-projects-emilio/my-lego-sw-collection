import type { CoverageSummaryData } from '@vitest/istanbul-lib-coverage'

import {
  mapTestKindsToLabels,
  type TestKind,
  testKinds,
} from './coverageParts.ts'
import { type Metric, metrics } from './mergeCoverage.ts'

export type PartStatus =
  'passed' | 'failed' | 'did not run' | 'no coverage recorded'

export type PartResult = { status: PartStatus; summary?: CoverageSummaryData }

const mapMetricsToLabels = {
  lines: 'Lines',
  statements: 'Statements',
  functions: 'Functions',
  branches: 'Branches',
} as const satisfies Record<Metric, string>

export const formatChange = ({
  base,
  current,
}: {
  base: number
  current: number
}) => {
  const change = Number((current - base).toFixed(2))
  if (change === 0) return '(no change)'
  return change > 0 ? `⬆️ +${change} pp` : `⬇️ ${change} pp`
}

const formatTotal = ({
  base,
  metric,
  total,
}: {
  base?: CoverageSummaryData
  metric: Metric
  total: CoverageSummaryData
}) => {
  const { covered, pct, total: count } = total[metric]
  const basePct = base?.[metric].pct
  return [
    `**${pct}%** (${covered} / ${count})`,
    ...(typeof pct === 'number' && typeof basePct === 'number'
      ? [formatChange({ base: basePct, current: pct })]
      : []),
  ].join(' ')
}

export const buildCoverageTable = ({
  base,
  mismatchedFiles,
  parts,
  total,
}: {
  base?: CoverageSummaryData
  mismatchedFiles: string[]
  parts: Record<TestKind, PartResult>
  total?: CoverageSummaryData
}) => {
  const headers = [
    '',
    ...testKinds.map((kind) => mapTestKindsToLabels[kind]),
    ...(total ? ['Total'] : []),
  ]
  const rows = metrics.map((metric) => [
    mapMetricsToLabels[metric],
    ...testKinds.map((kind) => {
      const { status, summary } = parts[kind]
      return summary ? `${summary[metric].pct}%` : status
    }),
    ...(total ? [formatTotal({ base, metric, total })] : []),
  ])
  const missingParts = testKinds.filter((kind) => !parts[kind].summary)

  return [
    '## Coverage',
    '',
    ...[headers, headers.map(() => '---'), ...rows].map(
      (cells) => `| ${cells.join(' | ')} |`
    ),
    '',
    ...(missingParts.length
      ? [
          `No total, because it would look like a drop without every kind of test: ${missingParts
            .map(
              (kind) => `${mapTestKindsToLabels[kind]} ${parts[kind].status}`
            )
            .join(', ')}.`,
          '',
        ]
      : []),
    ...(mismatchedFiles.length
      ? [
          `⚠️ The total may be wrong: the kinds of tests don't count some files the same way (${mismatchedFiles.length}, for example \`${mismatchedFiles[0]}\`). Check that Vitest and the e2e build still compile the code the same way in \`vite.config.ts\`.`,
          '',
        ]
      : []),
  ].join('\n')
}
