import type {
  FullResult,
  Reporter,
  Suite,
  TestCase,
  TestError,
} from '@playwright/test/reporter'
import { appendFileSync } from 'node:fs'
import { stripVTControlCharacters } from 'node:util'

const mapOutcomesToLabels = {
  expected: 'Passed',
  unexpected: 'Failed',
  flaky: 'Flaky',
  skipped: 'Skipped',
} as const satisfies Record<ReturnType<TestCase['outcome']>, string>

const maxFailures = 10
const maxMessageLength = 2000

const formatErrorMessage = (error?: TestError) =>
  [
    '```',
    stripVTControlCharacters(error?.message ?? 'No error message')
      .split('\n')
      .slice(0, 20)
      .join('\n')
      .slice(0, maxMessageLength),
    '```',
  ].join('\n')

const getTestTitle = (test: TestCase) =>
  test.titlePath().filter(Boolean).slice(1).join(' › ')

const getFailure = (test: TestCase) => {
  const location = test.location
  return [
    `<details><summary>${getTestTitle(test)}</summary>`,
    '',
    `\`${location.file.replace(/^.*[\\/]e2e[\\/]/, 'e2e/')}:${location.line}\``,
    '',
    formatErrorMessage(test.results.at(-1)?.errors[0]),
    '</details>',
  ].join('\n')
}

export default class GithubSummaryReporter implements Reporter {
  private errors: TestError[] = []
  private rootSuite?: Suite

  onBegin(_config: unknown, suite: Suite) {
    this.rootSuite = suite
  }

  onError(error: TestError) {
    this.errors.push(error)
  }

  onEnd({ duration, status }: FullResult) {
    const summaryPath = process.env.E2E_SUMMARY
    if (!summaryPath) return
    const tests = this.rootSuite?.allTests() ?? []
    const counts = Object.entries(mapOutcomesToLabels).map(
      ([outcome, label]) =>
        `| ${label} | ${tests.filter((test) => test.outcome() === outcome).length} |`
    )
    const failures = tests.filter((test) => test.outcome() === 'unexpected')
    const flakyTests = tests.filter((test) => test.outcome() === 'flaky')
    const summary = [
      tests.length
        ? `## E2E: ${status === 'passed' ? 'passed' : 'failed'} in ${Math.round(duration / 1000)}s`
        : '## E2E: did not run',
      '',
      ...(tests.length
        ? ['| Result | Tests |', '| --- | --- |', ...counts, '']
        : []),
      ...(this.errors.length
        ? [
            '### Errors',
            '',
            ...this.errors.slice(0, maxFailures).map(formatErrorMessage),
            '',
          ]
        : []),
      ...(failures.length
        ? [
            '### Failures',
            '',
            ...failures.slice(0, maxFailures).map(getFailure),
            '',
            ...(failures.length > maxFailures
              ? [`And ${failures.length - maxFailures} more in the report.`, '']
              : []),
          ]
        : []),
      ...(flakyTests.length
        ? [
            '### Flaky',
            '',
            ...flakyTests.map((test) => `- ${getTestTitle(test)}`),
            '',
          ]
        : []),
    ]
    appendFileSync(summaryPath, summary.join('\n'))
  }
}
