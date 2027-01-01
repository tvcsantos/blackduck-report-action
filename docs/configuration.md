# Configuration

Set these options under `with` in the workflow step that runs the action. If you
haven't added the action yet, start with the
[quick start](../README.md#quick-start).

## Connect to Black Duck

| Input             | Required | Description                                                 |
| ----------------- | -------- | ----------------------------------------------------------- |
| `blackduck-url`   | Yes      | Address of your Black Duck server, without a trailing slash |
| `blackduck-token` | Yes      | Black Duck API token. Store it as a secret                  |

## Choose the project

| Input             | Default                    | Description                |
| ----------------- | -------------------------- | -------------------------- |
| `project-name`    | `${{ github.repository }}` | Project name in Black Duck |
| `project-version` | `${{ github.ref_name }}`   | Version name in Black Duck |

Both names must match Black Duck exactly, including upper and lower case. The
defaults look for a project named like `owner/repository` and a version named
after the branch or tag that started the workflow.

## Choose a report

| Input           | Default   | Description              |
| --------------- | --------- | ------------------------ |
| `report-type`   | `SPDX_23` | What the report contains |
| `report-format` | `JSON`    | How the file is written  |

Each report type supports certain formats.

| `report-type`  | Report                | `report-format`                     |
| -------------- | --------------------- | ----------------------------------- |
| `SPDX_22`      | SBOM in SPDX 2.2      | `JSON`, `YAML`, `RDF` or `TAGVALUE` |
| `SPDX_23`      | SBOM in SPDX 2.3      | `JSON`, `YAML`, `RDF` or `TAGVALUE` |
| `CYCLONEDX_13` | SBOM in CycloneDX 1.3 | `JSON`                              |
| `CYCLONEDX_14` | SBOM in CycloneDX 1.4 | `JSON`                              |
| `LICENSE`      | License report        | `JSON` or `TEXT`                    |

For example, this step creates a plain text license report.

```yaml
- uses: tvcsantos/blackduck-report-action@v3
  with:
    blackduck-url: ${{ vars.BLACKDUCK_URL }}
    blackduck-token: ${{ secrets.BLACKDUCK_API_TOKEN }}
    report-type: LICENSE
    report-format: TEXT
```

Reports cover the project version you choose. They don't include its
subprojects.

### Use an SBOM template

| Input                  | Default              | Description                            |
| ---------------------- | -------------------- | -------------------------------------- |
| `sbom-report-template` | Black Duck's default | Name of an SBOM template in Black Duck |

The name must match the template exactly. License reports ignore this option.

## Use the report file

| Input              | Default              | Description                                                   |
| ------------------ | -------------------- | ------------------------------------------------------------- |
| `output-directory` | `./blackduck-report` | Folder where the report is saved. Created if it doesn't exist |

| Output             | Description             |
| ------------------ | ----------------------- |
| `report-file-path` | Path to the report file |

Give the step an `id` to use its output in later steps. With `id: report`, the
path is `${{ steps.report.outputs.report-file-path }}`.

## Create a report for every release

This workflow runs when you push a tag and keeps the report with the run. It
uses the default project and version names, so Black Duck needs a version named
after the tag. Scan that version before this workflow runs.

```yaml
name: Black Duck report

on:
  push:
    tags:
      - '*'

permissions: {}

jobs:
  report:
    runs-on: ubuntu-latest
    steps:
      - name: Create report
        id: report
        uses: tvcsantos/blackduck-report-action@v3
        with:
          blackduck-url: ${{ vars.BLACKDUCK_URL }}
          blackduck-token: ${{ secrets.BLACKDUCK_API_TOKEN }}

      - name: Upload report
        uses: actions/upload-artifact@v7
        with:
          name: blackduck-report
          path: ${{ steps.report.outputs.report-file-path }}
```
