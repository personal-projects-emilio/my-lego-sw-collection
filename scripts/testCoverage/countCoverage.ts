import { createInstrumenter } from '@vitest/istanbul-lib-instrument'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import type { Plugin } from 'vite'

import { sourceMapsPath } from './mergeE2eCoverage.ts'

const sourceDirectory = `${resolve('src')}/`

const getSourceFile = (id: string) => {
  const [file] = id.split('?')
  return file.startsWith(sourceDirectory) && /\.tsx?$/.test(file)
    ? file
    : undefined
}

/**
 * Adds Istanbul's counters to the e2e build, after Vite compiled each file and
 * with the instrumenter and settings of Vitest. Any difference gives the same
 * code other positions, and the merged report would count it twice.
 */
export const countCoverage = (): Plugin => {
  const sourceMaps: Record<string, unknown> = {}
  const instrumenter = createInstrumenter({
    autoWrap: false,
    combineSourceMaps: false,
    coverageGlobalScope: 'globalThis',
    coverageGlobalScopeFunc: false,
    coverageVariable: '__coverage__',
    esModules: true,
    ignoreLines: true,
    inputSourceMap: false,
    produceSourceMap: true,
  })

  return {
    name: 'count-like-vitest',
    transform(code, id) {
      const file = getSourceFile(id)
      if (!file) return
      const sourceMap = JSON.parse(JSON.stringify(this.getCombinedSourcemap()))
      sourceMap.sources = [file]
      sourceMaps[file] = sourceMap
      return {
        code: instrumenter.instrumentSync(code, file, sourceMap),
        map: JSON.stringify(instrumenter.lastSourceMap()),
      }
    },
    buildEnd() {
      mkdirSync(dirname(sourceMapsPath), { recursive: true })
      writeFileSync(sourceMapsPath, JSON.stringify(sourceMaps))
    },
  }
}
