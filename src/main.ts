import * as core from '@actions/core'
import { ActionOrchestrator } from './action/action-orchestrator.js'
import { gatherInputs } from './input/inputs.js'
import { setOutputs } from './output/outputs.js'

/**
 * The main function for the action.
 *
 * @returns Resolves when the action is complete.
 */
export async function run(): Promise<void> {
  try {
    const inputs = gatherInputs()
    const outputs = await new ActionOrchestrator().execute(inputs)
    setOutputs(outputs)
  } catch (error) {
    // Fail the workflow run if an error occurs
    core.setFailed(error instanceof Error ? error.message : String(error))
  }
}
