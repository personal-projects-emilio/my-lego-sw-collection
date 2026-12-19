import {
  type CoverageMap,
  createCoverageMap,
} from '@vitest/istanbul-lib-coverage'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export const testKinds = ['unit', 'storybook', 'e2e'] as const

export type TestKind = (typeof testKinds)[number]

export const mapTestKindsToLabels = {
  unit: 'Unit',
  storybook: 'Storybook',
  e2e: 'E2E',
} as const satisfies Record<TestKind, string>

const partsDirectory = resolve('coverage-parts')

export const getPartDirectory = (kind: TestKind) =>
  resolve(partsDirectory, kind)

export const getPartPath = (kind: TestKind) =>
  resolve(getPartDirectory(kind), 'coverage-final.json')

export const readPart = (kind: TestKind): CoverageMap | undefined => {
  const path = getPartPath(kind)
  return existsSync(path)
    ? createCoverageMap(JSON.parse(readFileSync(path, 'utf8')))
    : undefined
}
