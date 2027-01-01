import { Inputs, SbomReportType } from '../input/inputs.js'
import { ReportGeneratorFactory } from '../report/report-generator-factory.js'
import { BlackDuckClient } from '../blackduck/black-duck-client.js'
import { BlackDuckEnhancedClient } from '../blackduck/black-duck-enhanced-client.js'
import { ProjectProperties } from '../model/project-properties.js'
import { ReportProperties } from '../report/report-properties.js'
import { Outputs } from '../output/outputs.js'
import { SbomReportProperties } from '../report/sbom-report-properties.js'
import { LicenseReportProperties } from '../report/license-report-properties.js'

export class ActionOrchestrator {
  private inputs!: Inputs
  private blackDuckClient!: BlackDuckClient
  private blackDuckEnhancedClient!: BlackDuckEnhancedClient
  private readonly reportGeneratorFactory: ReportGeneratorFactory =
    ReportGeneratorFactory.getInstance()

  private makeBlackDuckClient(): BlackDuckClient {
    return new BlackDuckClient(
      this.inputs.blackDuckUrl,
      this.inputs.blackDuckToken
    )
  }

  private makeBlackDuckEnhancedClient(): BlackDuckEnhancedClient {
    return new BlackDuckEnhancedClient(
      this.blackDuckClient,
      this.reportGeneratorFactory
    )
  }

  private getProjectProperties(): ProjectProperties {
    return {
      name: this.inputs.projectName,
      version: this.inputs.projectVersion
    }
  }

  private getReportProperties(): ReportProperties {
    if (this.inputs.reportType in SbomReportType) {
      return {
        type: this.inputs.reportType,
        format: this.inputs.reportFormat,
        outputDirectory: this.inputs.outputDirectory,
        template: this.inputs.sbomReportTemplate
      } as SbomReportProperties
    }

    return {
      type: this.inputs.reportType,
      format: this.inputs.reportFormat,
      outputDirectory: this.inputs.outputDirectory
    } as LicenseReportProperties
  }

  async execute(inputs: Inputs): Promise<Outputs> {
    this.inputs = inputs
    this.blackDuckClient = this.makeBlackDuckClient()
    this.blackDuckEnhancedClient = this.makeBlackDuckEnhancedClient()
    const filePath = await this.blackDuckEnhancedClient.generateReport(
      this.getProjectProperties(),
      this.getReportProperties()
    )
    return { reportFilePath: filePath }
  }
}
