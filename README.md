# demo_loginSite_jenkins

TypeScript Playwright tests for the [Jenkins project demo](https://dipakpardeshi7.github.io/Jenkins_project/). The page objects in `pages/` hold selectors and common actions; `tests/login.spec.ts` describes the user scenarios.

## Run in VS Code

1. Open this folder in VS Code.
2. Run `npm install` in the integrated terminal.
3. Run `npx playwright install chromium` once to install the browser.
4. Run `npm test` for the full suite, or `npm run test:headed` to watch the browser.
5. Run `npm run test:report` to open the HTML report. Open a test result and select its **Video** attachment to watch the recording.

The tests use the demo credentials shown on the login page (`admin@gmail.com` / `123456`). To run against another deployment, set `BASE_URL` to its login page URL. In PowerShell:

```powershell
$env:BASE_URL = 'https://example.com/path/'
npm test
```

Each test uses a separate browser context and keeps a video, including passing tests. Videos are stored in `test-results/` and linked from the HTML report. Failed tests also retain a trace and screenshot. The report and recordings are generated locally when you run the tests; they are not committed to GitHub.
