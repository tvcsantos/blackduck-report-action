import { jest } from '@jest/globals'
import type { ActionOrchestrator as Orchestrator } from '../src/action/action-orchestrator.js'

export const execute = jest.fn<Orchestrator['execute']>()

export const ActionOrchestrator = jest.fn(() => ({ execute }))
