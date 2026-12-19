import { transform } from '@swc/core'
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
 * Adds Istanbul's counters to the e2e build. It compiles each file with the
 * same settings as @vitejs/plugin-react-swc uses in Vitest, and counts it with
 * Vitest's own instrumenter. Any difference gives the same code other positions,
 * and the merged report would count it twice.
 */
export const countCoverage = (): Plugin[] => {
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

  return [
    {
      name: 'compile-like-vitest',
      enforce: 'pre',
      async transform(code, id) {
        const file = getSourceFile(id)
        if (!file) return
        const compiled = await transform(code, {
          configFile: false,
          filename: file,
          jsc: {
            parser: { syntax: 'typescript', tsx: file.endsWith('x') },
            target: 'es2022',
            transform: {
              // The production build of React has no development JSX
              react: { development: false, runtime: 'automatic' },
              useDefineForClassFields: true,
            },
          },
          sourceMaps: true,
          swcrc: false,
        })
        return { code: compiled.code, map: compiled.map }
      },
    },
    {
      name: 'count-like-vitest',
      enforce: 'pre',
      transform(code, id) {
        const file = getSourceFile(id)
        if (!file) return
        const sourceMap = JSON.parse(
          JSON.stringify(this.getCombinedSourcemap())
        )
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
    },
  ]
}
