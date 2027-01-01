import { SbomReportFormat, SbomReportType } from '../input/inputs.js'

export type SbomReportPayload = {
  reportFormat: SbomReportFormat
  specification: SbomReportType
  includeSubprojects: boolean
  template?: string
}
