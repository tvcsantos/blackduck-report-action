/**
 * Unit tests for the action's main functionality, src/main.ts
 */
import { jest } from '@jest/globals'
import * as core from '../__fixtures__/core.js'
import {
  ActionOrchestrator,
  execute
} from '../__fixtures__/action-orchestrator.js'

// Mocks should be declared before the module being tested is imported.
jest.unstable_mockModule('@actions/core', () => core)
jest.unstable_mockModule('../src/action/action-orchestrator.js', () => ({
  ActionOrchestrator
}))

// The module being tested should be imported dynamically. This ensures that the
// mocks are used in place of any actual dependencies.
const { run } = await import('../src/main.js')

describe('main.ts', () => {
  let inputs: Record<string, string>

  beforeEach(() => {
    inputs = {
      'blackduck-url': 'https://blackduck.test',
      'blackduck-token': 'token',
      'project-name': 'project',
      'project-version': 'main',
      'report-format': 'JSON',
      'report-type': 'SPDX_23',
      'output-directory': './out'
    }
    core.getInput.mockImplementation((name) => inputs[name] ?? '')
    execute.mockResolvedValue({ reportFilePath: './out/report.zip' })
  })

  it('Generates the report and sets the output', async () => {
    await run()

    expect(execute).toHaveBeenCalledWith({
      blackDuckUrl: 'https://blackduck.test',
      blackDuckToken: 'token',
      projectName: 'project',
      projectVersion: 'main',
      reportFormat: 'JSON',
      reportType: 'SPDX_23',
      outputDirectory: './out',
      sbomReportTemplate: undefined
    })
    expect(core.setOutput).toHaveBeenCalledWith(
      'report-file-path',
      './out/report.zip'
    )
    expect(core.setFailed).not.toHaveBeenCalled()
  })

  it.each([
    ['report-type', 'NOPE', "Invalid report-type option 'NOPE'"],
    ['report-format', 'NOPE', "Invalid report-format option 'NOPE'"],
    [
      'report-format',
      'TEXT',
      "Report type 'SPDX_23' does not support report format 'TEXT'"
    ]
  ])('Fails when %s is %s', async (name, value, message) => {
    inputs[name] = value

    await run()

    expect(core.setFailed).toHaveBeenCalledWith(message)
    expect(execute).not.toHaveBeenCalled()
  })

  it('Fails when report generation fails', async () => {
    execute.mockRejectedValueOnce(new Error('boom'))

    await run()

    expect(core.setFailed).toHaveBeenCalledWith('boom')
    expect(core.setOutput).not.toHaveBeenCalled()
  })

  it('Fails when something other than an Error is thrown', async () => {
    execute.mockRejectedValueOnce('boom')

    await run()

    expect(core.setFailed).toHaveBeenCalledWith('boom')
  })
})
