# DemoBlaze Playwright Framework

A starter end-to-end test framework for https://www.demoblaze.com using Playwright, TypeScript, Page Object Model (POM), and custom fixtures.

## Requirements
- Node.js 18+
- npm

## Setup
```bash
npm install
npx playwright install
```
Copy `.env.example` to `.env` and adjust `BASE_URL` if needed.

## Run tests
```bash
npm test
npm run test:headed
npm run test:ui
npm run test:smoke
npm run test:regression
npm run test:chromium
npm run typecheck
npm run report
```

## Structure
- `tests/`: test scenarios and assertions
- `pages/`: POM classes and page-specific locators/actions
- `fixtures/`: custom Playwright fixtures that provide page objects
- `utils/`: reusable helpers and test data
- `test-data/`: external JSON data
- `config/`: environment configuration
- `components/`: reusable UI component objects
- `api/`: API helper foundation
- `types/`: shared TypeScript types
- `constants/`: shared application constants
- `reports/`: HTML and JUnit reports
- `test-results/`: screenshots, videos, traces and other run artifacts

## Notes about DemoBlaze
DemoBlaze is a shared public demo application. Tests that create accounts, add items to a cart, or submit orders can affect shared state. Use a dedicated test account, unique signup usernames, and avoid running state-changing tests concurrently against the same account. The included tests focus on browsing and a basic login flow; adapt credentials through environment variables before enabling login tests.

The site's JavaScript dialogs (for example, login/signup alerts) are handled using Playwright's dialog event API. Dialog text and timing can change, so validate against the live application before relying on exact messages.

## Reports
HTML report: `reports/html`
JUnit XML: `reports/junit/results.xml`
Raw test artifacts: `test-results/`

Generated reports and test artifacts are ignored by Git by default.
