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
