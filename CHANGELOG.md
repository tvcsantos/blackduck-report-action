<!-- markdownlint-configure-file { "MD024": { "siblings_only": true } } -->

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Fixed

- Wait for the report file to be fully written before finishing

### Changed

- Align project structure and tooling with the latest
  `actions/typescript-action` template

## [3.0.0] - 2026-05-12

### Fixed

- Fix sbom reports payload, replace `sbomType` with `specification`

### Changed

- Update action to use node24

## [2.1.1] - 2024-09-24

### Fixed

- Fix wrong URL for templates

## [2.1.0] - 2024-09-24

### Added

- Add support for specifying SBOM template

## [2.0.0] - 2024-03-02

### Changed

- Update to latest `actions/typescript-action`

## [1.1.3] - 2023-10-18

### Fixed

- Fix wrong resource name for license report

## [1.1.2] - 2023-10-18

### Fixed

- Fix wrong resource URL for license report

## [1.1.1] - 2023-10-18

### Fixed

- Add missing report format and type to allowed inputs

## [1.1.0] - 2023-10-18

### Added

- Add support for license reports

## [1.0.0] - 2023-10-04

### Added

- Implement `blackduck-report-action` GitHub Action

[3.0.0]:
  https://github.com/tvcsantos/blackduck-report-action/compare/v2.1.0...v3.0.0
[2.1.0]:
  https://github.com/tvcsantos/blackduck-report-action/compare/v2.0.0...v2.1.0
[2.0.0]:
  https://github.com/tvcsantos/blackduck-report-action/compare/v1.1.3...v2.0.0
[1.1.3]:
  https://github.com/tvcsantos/blackduck-report-action/compare/v1.1.2...v1.1.3
[1.1.2]:
  https://github.com/tvcsantos/blackduck-report-action/compare/v1.1.1...v1.1.2
[1.1.1]:
  https://github.com/tvcsantos/blackduck-report-action/compare/v1.1.0...v1.1.1
[1.1.0]:
  https://github.com/tvcsantos/blackduck-report-action/compare/v1.0.0...v1.1.0
[1.0.0]:
  https://github.com/tvcsantos/blackduck-report-action/releases/tag/v1.0.0
