import type {
  FullResult,
  Reporter,
  Suite,
  TestCase,
} from '@playwright/test/reporter'
import { appendFileSync } from 'node:fs'
import { stripVTControlCharacters } from 'node:util'

const mapOutcomesToLabels = {
  expected: 'Passed',
  unexpected: 'Failed',
  flaky: 'Flaky',
  skipped: 'Skipped',
} as const satisfies Record<ReturnType<TestCase['outcome']>, string>

const getTestTitle = (test: TestCase) =>
  test.titlePath().filter(Boolean).slice(1).join(' › ')

const getFailure = (test: TestCase) => {
  const error = test.results.at(-1)?.errors[0]
  const message = stripVTControlCharacters(error?.message ?? 'No error message')
  const location = test.location
  return [
    `<details><summary>${getTestTitle(test)}</summary>`,
    '',
    `\`${location.file.replace(/^.*[\\/]e2e[\\/]/, 'e2e/')}:${location.line}\``,
    '',
    '```',
    message.split('\n').slice(0, 20).join('\n'),
    '```',
    '</details>',
  ].join('\n')
}

export default class GithubSummaryReporter implements Reporter {
  private rootSuite?: Suite

  onBegin(_config: unknown, suite: Suite) {
    this.rootSuite = suite
  }

  onEnd({ duration, status }: FullResult) {
    const summaryPath = process.env.GITHUB_STEP_SUMMARY
    if (!summaryPath || !this.rootSuite) return
    const tests = this.rootSuite.allTests()
    const counts = Object.entries(mapOutcomesToLabels).map(
      ([outcome, label]) =>
        `| ${label} | ${tests.filter((test) => test.outcome() === outcome).length} |`
    )
    const failures = tests.filter((test) => test.outcome() === 'unexpected')
    const flakyTests = tests.filter((test) => test.outcome() === 'flaky')
    const summary = [
      `## E2E: ${status === 'passed' ? 'passed' : 'failed'} in ${Math.round(duration / 1000)}s`,
      '',
      '| Result | Tests |',
      '| --- | --- |',
      ...counts,
      '',
      ...(failures.length
        ? ['### Failures', '', ...failures.map(getFailure), '']
        : []),
      ...(flakyTests.length
        ? [
            '### Flaky',
            '',
            ...flakyTests.map((test) => `- ${getTestTitle(test)}`),
            '',
          ]
        : []),
      'The full report opens in the browser from the `e2e-report-….html` artifact of this run. Screenshots and traces are in the zipped `e2e-report-…` artifact: unzip it and run `pnpm exec playwright show-report <folder>`.',
      '',
    ]
    appendFileSync(summaryPath, summary.join('\n'))
  }
}
