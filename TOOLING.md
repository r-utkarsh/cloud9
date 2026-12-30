# Tooling

I used IntelliJ IDEA and JetBrains Air for the project. Junie’s [original plan](.junie/plans/c9-hackathon-strategy-fearless-ledger.md) records the early analysis, and its manual draft types and tests gave me a starting point for upcoming-series entry. I used Codex in Air to extend the browser, import, and verification workflows.

The same TypeScript draft engine runs in the local server and the fictional browser build. Node.js 24 runs the import and validation commands. React and Vite build the browser workspace, and the Pages build generates its fictional history in a temporary folder. [CLI usage](cli/README.md) · [Pages build source](cli/fearless/fictional-pages.ts)

Node’s test runner covers draft rules and parsing. Playwright runs the local and fictional browser flows, including mobile layout, the blind reveal, retrying a failed load, and the one-page PDF. GitHub Actions runs those checks before deployment. [Checks workflow](.github/workflows/checks.yml)

## Release checks

```powershell
npm.cmd run build:pages
node cli/release-gate.ts --dist dist-pages --history
```

The scanner checks tracked files, unignored source, the Pages build, and build-machine paths. If you configure the dataset, it also checks for matching series IDs and names. Review name matches because champion names and everyday words can show up in both places. The history check looks for restricted paths and exact series IDs in reachable local Git refs. Keep local archives and validation reports in the ignored local folder. [Starter data license](https://github.com/cloud9esports/stl-hackathon-2026-grid-starter/blob/main/LICENSE.md)

## GitHub Pages

The Cloud9 repo serves the fictional demo from its `gh-pages` branch. A commit to `master` updates the source. To publish from the branch, run `npm.cmd run build:pages` and put the checked contents of `dist-pages` at the root of `gh-pages`. [Repository](https://github.com/r-utkarsh/cloud9) · [Demo](https://utkarshrast0gi.me/cloud9/)

To deploy through the workflow, set the Pages source to **GitHub Actions** and the repository variable `ENABLE_PAGES_DEPLOY` to `true`. When the checks pass on `master`, the workflow publishes `dist-pages` and tests the live site. [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

To run the browser tests against a deployment, set `FEARLESS_PAGES_URL` to the site URL and run `npm.cmd run test:browser`. That run skips tests that need the local server or direct control of the local Pages build.
