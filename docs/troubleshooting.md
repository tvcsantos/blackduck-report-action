# Troubleshooting

Start with the log. Open the **Actions** tab in your repository, select the run
and expand the step that uses `tvcsantos/blackduck-report-action`. For more
detail, rerun the job with **Enable debug logging** selected. Debug logs include
responses from Black Duck, such as project names and addresses, so check them
before sharing.

## Project or version not found

The names must match Black Duck exactly, including upper and lower case. If you
didn't set them, the action looks for a project named like `owner/repository`
and a version named after the branch or tag. Set
[`project-name` and `project-version`](./configuration.md#choose-the-project) if
yours are different.

If the names are right, check that the token's owner can see the project.

## Request failed with status code 401 or 403

- **401** usually means Black Duck didn't accept the token. Check that the
  secret holds the whole token and that it still exists in Black Duck.
- **403** usually means the token's owner isn't allowed to do this. Use a token
  with read and write access, and ask your Black Duck administrator whether the
  account can create reports for the project.

## The action can't connect to Black Duck

Errors such as `ENOTFOUND`, `ECONNREFUSED` or `ETIMEDOUT` mean the runner can't
reach the server. Check `blackduck-url` first. If the server is only available
on your company network, run the job on a self-hosted runner inside it.

## Invalid report type or format

Check the spelling against the
[list of report types](./configuration.md#choose-a-report). The message "does
not support report format" means that both values are valid but don't work
together. For example, CycloneDX reports are only available as `JSON`.

## Template not found

Check that [`sbom-report-template`](./configuration.md#use-an-sbom-template)
matches the template's name in Black Duck exactly.

## Unable to get a COMPLETED report

Black Duck either couldn't create the report or needed more time. The action
checks for about eight and a half minutes before giving up. Open the project
version in Black Duck and look at its reports to see what happened, then run the
workflow again.

## Still stuck?

Search the
[existing issues](https://github.com/tvcsantos/blackduck-report-action/issues)
or open a new one using the
[contributing guide](../CONTRIBUTING.md#report-a-bug).
