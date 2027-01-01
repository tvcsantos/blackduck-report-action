/**
 * Runs src/action/action-orchestrator.ts against a local fake Black Duck server
 */
import { jest } from '@jest/globals'
import { mkdtemp, readFile, rm } from 'fs/promises'
import { createServer, type Server } from 'http'
import type { AddressInfo } from 'net'
import { tmpdir } from 'os'
import { join } from 'path'
import * as core from '../__fixtures__/core.js'
import type { Inputs } from '../src/input/inputs.js'

jest.unstable_mockModule('@actions/core', () => core)

const { ActionOrchestrator } =
  await import('../src/action/action-orchestrator.js')
const { LicenseReportFormat, LicenseReportType, SbomReportType } =
  await import('../src/input/inputs.js')

describe('action-orchestrator.ts', () => {
  let server: Server
  let url: string
  let outputDirectory: string
  let reportRequests: { path?: string; body: unknown }[]

  beforeEach(async () => {
    reportRequests = []
    outputDirectory = await mkdtemp(join(tmpdir(), 'blackduck-report-'))

    server = createServer(async (req, res) => {
      const { pathname } = new URL(req.url ?? '', url)
      const version = `${url}/api/projects/1/versions/1`
      const json: Record<string, unknown> = {
        '/api/tokens/authenticate': {
          bearerToken: 'bearer',
          expiresInMilliseconds: 7_200_000
        },
        '/api/': { projects: `${url}/api/projects` },
        '/api/projects': {
          items: [
            { name: 'project-other', _meta: { href: `${url}/other` } },
            {
              name: 'project',
              _meta: {
                href: `${url}/api/projects/1`,
                links: [
                  { rel: 'versions', href: `${url}/api/projects/1/versions` }
                ]
              }
            }
          ]
        },
        '/api/projects/1/versions': {
          items: [
            {
              versionName: 'main',
              _meta: {
                href: version,
                links: [
                  { rel: 'licenseReports', href: `${version}/license-reports` }
                ]
              }
            }
          ]
        },
        '/api/sbom-templates': {
          items: [{ name: 'custom', _meta: { href: `${url}/template/1` } }]
        },
        '/api/reports/1': {
          status: 'COMPLETED',
          fileName: 'report.zip',
          _meta: {
            href: `${url}/api/reports/1`,
            links: [{ rel: 'download', href: `${url}/download` }]
          }
        }
      }

      const expectedToken =
        pathname === '/api/tokens/authenticate'
          ? 'token token'
          : 'Bearer bearer'
      if (req.headers.authorization !== expectedToken) {
        res.writeHead(401).end()
      } else if (pathname.endsWith('-reports')) {
        let body = ''
        for await (const chunk of req) body += chunk
        reportRequests.push({ path: pathname, body: JSON.parse(body) })
        res.writeHead(201, { location: `${url}/api/reports/1` }).end()
      } else if (pathname === '/download') {
        res.end('report content')
      } else if (pathname in json) {
        res.setHeader('content-type', 'application/json')
        res.end(JSON.stringify(json[pathname]))
      } else {
        res.writeHead(404).end()
      }
    })
    await new Promise<void>((resolve) =>
      server.listen(0, '127.0.0.1', () => resolve())
    )
    url = `http://127.0.0.1:${(server.address() as AddressInfo).port}`
  })

  afterEach(async () => {
    server.closeAllConnections()
    await new Promise((resolve) => server.close(resolve))
    await rm(outputDirectory, { recursive: true })
  })

  function makeInputs(overrides: Partial<Inputs> = {}): Inputs {
    return {
      blackDuckUrl: url,
      blackDuckToken: 'token',
      projectName: 'project',
      projectVersion: 'main',
      reportFormat: LicenseReportFormat.JSON,
      reportType: SbomReportType.SPDX_23,
      outputDirectory,
      ...overrides
    }
  }

  it('Creates and downloads an SBOM report using a template', async () => {
    const { reportFilePath } = await new ActionOrchestrator().execute(
      makeInputs({ sbomReportTemplate: 'custom' })
    )

    expect(reportRequests).toEqual([
      {
        path: '/api/projects/1/versions/1/sbom-reports',
        body: {
          reportFormat: 'JSON',
          specification: 'SPDX_23',
          includeSubprojects: false,
          template: `${url}/template/1`
        }
      }
    ])
    expect(reportFilePath).toBe(`${outputDirectory}/report.zip`)
    expect(await readFile(reportFilePath, 'utf8')).toBe('report content')
  })

  it('Creates a license report', async () => {
    await new ActionOrchestrator().execute(
      makeInputs({ reportType: LicenseReportType.LICENSE })
    )

    expect(reportRequests).toEqual([
      {
        path: '/api/projects/1/versions/1/license-reports',
        body: {
          reportFormat: 'JSON',
          categories: [],
          includeSubprojects: false
        }
      }
    ])
  })

  it.each([
    [{ projectName: 'missing' }, "Project 'missing' not found"],
    [
      { projectVersion: 'missing' },
      "Version 'missing' not found in project 'project'"
    ],
    [{ sbomReportTemplate: 'missing' }, 'Template missing not found.']
  ])('Rejects when %j', async (overrides, message) => {
    await expect(
      new ActionOrchestrator().execute(makeInputs(overrides))
    ).rejects.toThrow(message)
  })
})
