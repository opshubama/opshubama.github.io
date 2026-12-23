# OPSHUBAMA Browser Testing

## Purpose
This repository contains browser regression tests for the deployed OPSHUBAMA documentation website. Tests use Playwright with Chromium and verify the public MkDocs site rather than a local mock.

## Environment
- Production site: https://opshubama.com
- Repository: https://github.com/opshubama/opshubama.github.io
- Branch: `main`
- Site generator: MkDocs Material
- Build: `python -m mkdocs build --strict`
- Browser engine: Chromium
- Base URL override: `OPSHUBAMA_BASE_URL`

The browser workflow starts after the `Deploy OPSHUBAMA documentation` workflow completes successfully on `main`. It checks out the source revision associated with that deployment and tests the live website.

## Current coverage
- Landing page title, main heading, and documentation entry link.
- Published OPSHUBAMA Overview page and its core content.
- Navigation from the landing page to the Overview page.

The public tests do not sign in, submit private data, or modify application state.

## Local execution
```bash
npm install
npx playwright install chromium
npm run test:e2e
```

Override the target site with `OPSHUBAMA_BASE_URL`. On Windows PowerShell:
```powershell
$env:OPSHUBAMA_BASE_URL = "https://example.com"
npm run test:e2e
```

## Failure investigation
Do not weaken an assertion simply to make a test pass. Inspect the Playwright trace, screenshot, video, and workflow log. Determine whether a failure comes from a real site regression, deployment timing, or an incorrect test locator. Correct the root cause and rerun the browser tests.

GitHub Actions retains the Playwright report and diagnostics for 14 days.

## Validated Baseline

- Validation date: 2026-12-24 (Korea Standard Time)
- Tested source revision: `5c051d5ce20a54ad1b1c1596dc7e89f994aee9ea`
- Deployment workflow run: [51398485430](https://github.com/opshubama/opshubama.github.io/actions/runs/51398485430) — successful.
- Browser regression workflow run: [51398682987](https://github.com/opshubama/opshubama.github.io/actions/runs/51398682987) — successful.
- Browser: Chromium
- Deployed revision checkout, Node.js setup, Playwright installation, Chromium installation, deployed-site availability check, browser regression tests, and report upload all succeeded.
- Report artifact: `opshubama-playwright-results` — uploaded successfully; retained for 14 days.

The validated scope is limited to the landing page, Overview page content, and navigation between them. It does not represent complete coverage of OPSHUBAMA.
