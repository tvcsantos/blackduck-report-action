import {
  LicenseReportType,
  ReportType,
  SbomReportType
} from '../input/inputs.js'
import { BlackDuckClient } from '../blackduck/black-duck-client.js'
import { ReportGenerator } from './report-generator.js'
import { ReportProperties } from './report-properties.js'
import { DefaultReportGenerator } from './default-report-generator.js'
import {
  LICENSE_REPORT_METADATA_PROVIDER,
  SBOM_REPORT_METADATA_PROVIDER
} from './report-metadata-provider.js'
import { ReportMetadata } from './report-metadata.js'

export class ReportGeneratorFactory {
  private constructor() {}

  getReportGenerator(
    blackDuckClient: BlackDuckClient,
    reportType: ReportType
  ): ReportGenerator<ReportProperties> {
    let reportMetadataProvider: (
      blackDuckClient: BlackDuckClient,
      reportProperties: never
    ) => Promise<ReportMetadata<unknown>>
    if (reportType in SbomReportType) {
      reportMetadataProvider = SBOM_REPORT_METADATA_PROVIDER
    } else if (reportType in LicenseReportType) {
      reportMetadataProvider = LICENSE_REPORT_METADATA_PROVIDER
    } else {
      throw new Error('Invalid report type.')
    }
    return new DefaultReportGenerator(blackDuckClient, reportMetadataProvider)
  }

  private static instance = new ReportGeneratorFactory()

  static getInstance(): ReportGeneratorFactory {
    return ReportGeneratorFactory.instance
  }
}
