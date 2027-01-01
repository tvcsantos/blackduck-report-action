import { ReportFormat, ReportType } from '../input/inputs.js'

export interface ReportProperties {
  readonly type: ReportType
  readonly format: ReportFormat
  readonly outputDirectory: string
}
