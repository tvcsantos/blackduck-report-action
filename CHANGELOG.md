<!-- markdownlint-configure-file {
  "MD013": { "headings": false, "tables": false },
  "MD024": { "siblings_only": true }
} -->

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

<!-- Next Version Placeholder -->

## [3.0.1](https://github.com/tvcsantos/blackduck-report-action/compare/v3.0.0...v3.0.1) - 2027-01-01

### 📝 Documentation

- Correct CycloneDX and tag-value names
  ([09876d1](https://github.com/tvcsantos/blackduck-report-action/commit/09876d1734b96b69ba35eff3eeeb80572f2aa6ba))
- Fix lint errors
  ([0e362de](https://github.com/tvcsantos/blackduck-report-action/commit/0e362de88ef1120b2f495b85fb83ec608da3ffc5))
- Refresh readme and project guides
  ([aa76b24](https://github.com/tvcsantos/blackduck-report-action/commit/aa76b241cb332a12bd85f897be5ab8f78ac24785))

### 🤖 Build

- Align with latest typescript-action template
  ([7c354bc](https://github.com/tvcsantos/blackduck-report-action/commit/7c354bc9ee1d593124986aab1e0c24557f4ce377))
- Update package lock
  ([6a82ed9](https://github.com/tvcsantos/blackduck-report-action/commit/6a82ed9396238cf464a85ad7886c58a1facbc6f0))
- Update vulnerable development dependencies
  ([374ee7f](https://github.com/tvcsantos/blackduck-report-action/commit/374ee7fa0f8dab188bf3ce14f03c53e8ec506d65))
- Bump the npm-development group across 1 directory with 14 updates
  ([#95](https://github.com/tvcsantos/blackduck-report-action/issues/95))
  ([4ba252e](https://github.com/tvcsantos/blackduck-report-action/commit/4ba252e027e46df565a76494cb4e73004268174a))
  (deps-dev)

### 🔁 CI

- Release with versu
  ([44d4a34](https://github.com/tvcsantos/blackduck-report-action/commit/44d4a34e7b0d720a3c620fbba19814346c4d5bae))

### 📦 Chores

- Remove release script replaced by versu
  ([fc8e64d](https://github.com/tvcsantos/blackduck-report-action/commit/fc8e64dc5b20307eae82f0d6cc2b42860649ca3b))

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
