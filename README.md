<!-- markdownlint-disable MD013 MD033 MD041 -->

![Create Black Duck Report Action banner: software packages turning into a finished report](docs/assets/banner.svg)

<p align="center">
  <a href="https://github.com/tvcsantos/blackduck-report-action/actions/workflows/ci.yml"><img alt="Build status" src="https://img.shields.io/github/actions/workflow/status/tvcsantos/blackduck-report-action/ci.yml?branch=main&amp;label=build"></a>
  <a href="https://github.com/tvcsantos/blackduck-report-action/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/tvcsantos/blackduck-report-action"></a>
  <a href="./LICENSE"><img alt="MIT license" src="https://img.shields.io/github/license/tvcsantos/blackduck-report-action"></a>
</p>

<!-- markdownlint-enable MD013 MD033 MD041 -->

# Create Black Duck Report Action

Create Black Duck Report Action is a GitHub Action that turns a project you
already track in Black Duck into a downloadable report of what's inside your
software.

## Motivation

Every release ships with more than the code you wrote. There are the libraries
you chose, the libraries they depend on, and a license for each one. It's a long
ingredients list, and most teams couldn't recite it.

Sooner or later, someone asks for it. A customer needs it before signing a
contract. Legal wants to check the licenses before launch. A security team has
to know whether you use the package in this morning's headlines. Black Duck
already has the answer, but somebody still has to sign in, find the right
version, request a report, wait for it and send the file along. Then they do it
all again for the next release.

This action makes the report part of your workflow. Each time it runs, it asks
Black Duck for the report, waits until it's ready and hands you the file. The
answer is there before anyone asks the question.

## Key features

- **Have the list ready before someone asks.** Create a report each time you tag
  a release, so a customer's request for a software bill of materials (SBOM)
  becomes a file you already have.
- **Give legal what they need.** Produce a license report instead, and let your
  legal team review the licenses in a release without needing a Black Duck
  account.
- **Match what the other side expects.** Choose SPDX or CycloneDX, two widely
  used SBOM formats, when a customer or a scanning tool asks for one in
  particular.
- **Stick to your company's layout.** Name an SBOM template you've set up in
  Black Duck, and every report follows it.
- **Send the file wherever it's needed.** Later steps in your workflow know
  where the report was saved, so they can attach it to a release or archive it
  with your build.

## Quick start

Create an SBOM for a project and download it from GitHub. You'll need:

- A project in Black Duck with at least one scanned version. This action creates
  reports but doesn't scan your code.
- A Black Duck account that's allowed to create reports for that project.
- A GitHub repository where you can change the settings, with runners that can
  reach your Black Duck server. If the server is only available on your company
  network, use a self-hosted runner.

1. In Black Duck, open the user menu and select **My Access Tokens**, then
   **Create New Token**. Choose read and write access, because the action
   creates a report. Copy the token right away, since Black Duck shows it only
   once.
1. In your GitHub repository, open **Settings > Secrets and variables >
   Actions**. On the **Secrets** tab, select **New repository secret**. Name it
   `BLACKDUCK_API_TOKEN` and paste in the token.
1. On the **Variables** tab, select **New repository variable**. Name it
   `BLACKDUCK_URL` and enter the address of your Black Duck server without a
   trailing slash, such as `https://blackduck.example.com`.
1. On your default branch, create `.github/workflows/blackduck-report.yml` with
   this content. Replace `my-project` and `1.0.0` with the project and version
   names exactly as they appear in Black Duck.

   ```yaml
   name: Black Duck report

   on: workflow_dispatch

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
             project-name: my-project
             project-version: 1.0.0

         - name: Upload report
           uses: actions/upload-artifact@v7
           with:
             name: blackduck-report
             path: ${{ steps.report.outputs.report-file-path }}
   ```

1. Open the **Actions** tab, select **Black Duck report** and then **Run
   workflow**.

When the run finishes, open it and look for `blackduck-report` under
**Artifacts**. Download it to find your SBOM, in SPDX 2.3 format as JSON.

From here, you can:

- [Create a report for every release](./docs/configuration.md#create-a-report-for-every-release)
- [Choose another report type or format](./docs/configuration.md#choose-a-report)
- [Use your own SBOM template](./docs/configuration.md#use-an-sbom-template)
- [Fix a run that didn't work](./docs/troubleshooting.md)

## Inputs

Set these under `with` in the workflow step that runs the action.

| Input                  | Required | Default                    | Description                                                                                            |
| ---------------------- | -------- | -------------------------- | ------------------------------------------------------------------------------------------------------ |
| `blackduck-url`        | Yes      | -                          | Address of your Black Duck server, without a trailing slash                                            |
| `blackduck-token`      | Yes      | -                          | Black Duck API token. Store it as a secret                                                             |
| `project-name`         | No       | `${{ github.repository }}` | Project name in Black Duck                                                                             |
| `project-version`      | No       | `${{ github.ref_name }}`   | Version name in Black Duck                                                                             |
| `report-type`          | No       | `SPDX_23`                  | `SPDX_22`, `SPDX_23`, `CYCLONEDX_13`, `CYCLONEDX_14` or `LICENSE`                                      |
| `report-format`        | No       | `JSON`                     | `JSON` for any report. SPDX also supports `YAML`, `RDF` and `TAGVALUE`. `LICENSE` also supports `TEXT` |
| `sbom-report-template` | No       | Black Duck's default       | Name of an SBOM template in Black Duck                                                                 |
| `output-directory`     | No       | `./blackduck-report`       | Folder where the report is saved                                                                       |

See the [configuration guide](./docs/configuration.md) for examples and details.

## Outputs

| Output             | Description             |
| ------------------ | ----------------------- |
| `report-file-path` | Path to the report file |

## Development

You'll need Git and Node.js 24 or later. The exact version used in CI is in
`.node-version`.

### Set up the project

```sh
git clone https://github.com/tvcsantos/blackduck-report-action.git
cd blackduck-report-action
npm ci
```

### Test and build

```sh
npm run format:check
npm run lint
npm test
npm run bundle
```

Jest should report that every test suite passed. The last command formats the
code and rebuilds `dist/index.js`, which is the file GitHub runs. Commit any
changes in `dist/` along with your source changes, because CI checks that they
match.

### Run locally

The tests use a stand-in for Black Duck, so they don't need a server. To run the
action against a real one, copy the sample settings and fill in your own in
`.env`, which Git ignores.

```sh
cp .env.example .env
npm run local-action
```

The output ends with the location of the report file. See the
[maintainer guide](./docs/maintaining.md#publish-a-release) for how releases
work.

## Contributing

Thanks for helping improve Create Black Duck Report Action! Before you get
started, take a look at our [contributing guide](./CONTRIBUTING.md) and
[Code of Conduct](./CODE_OF_CONDUCT.md).

## License

Create Black Duck Report Action is available under the [MIT License](./LICENSE).
