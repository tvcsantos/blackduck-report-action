import { ReportProperties } from './report-properties.js'
import { LicenseReportFormat, LicenseReportType } from '../input/inputs.js'

export interface LicenseReportProperties extends ReportProperties {
  readonly type: LicenseReportType
  readonly format: LicenseReportFormat
}
