import { ReportProperties } from './report-properties.js'
import { ProjectVersion } from '../model/blackduck.js'

export interface ReportGenerator<T extends ReportProperties> {
  generate(projectVersion: ProjectVersion, reportProperties: T): Promise<string>
}
