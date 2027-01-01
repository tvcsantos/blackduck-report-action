import { ReportProperties } from './report-properties.js'
import { SbomReportFormat, SbomReportType } from '../input/inputs.js'

export interface SbomReportProperties extends ReportProperties {
  readonly type: SbomReportType
  readonly format: SbomReportFormat
  readonly template?: string
}
