# AGENTS.md

Repository is an empty Playwright project (root `C:\personal\01_Learning\Playwright\CreateEventOpenCode`).

## Setup

- Requires Node.js 18+ and `npm install` to install Playwright + browsers
- `npx playwright install` to install Chromium, Firefox, WebKit

## Key Commands

| Command | Purpose |
|---|---|
| `npx playwright test` | Run all tests headlessly |
| `npx playwright test --ui` | Run with Playwright UI mode |
| `npx playwright test --headed` | Run with visible browser |
| `npx playwright test --debug` | Run in debug mode (Pause on breakpoints) |
| `npx playwright test --project=chromium` | Single browser only |
| `npx playwright test --grep "pattern"` | Run tests matching pattern |
| `npx playwright show-report` | View last HTML report |
| `npx playwright codegen` | Generate tests via recorder |

## Conventions

- Tests go under `tests/` by default; spec files match `*.spec.ts` or `*.test.ts`
- Page Object Model preferred: `tests/pages/*.ts` or `tests/page-objects/*.ts`
- Shared fixtures and helpers in `tests/fixtures/` or `tests/utils/`
- `playwright.config.ts` at root controls browsers, baseURL, timeouts, retries
- Tests run against a local dev server (set `webServer` in config or start manually)

## Common Patterns

```ts
// Basic test
test('title matches', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/expected/);
});
```

- Use `test.describe` for grouping
- Use `test.beforeEach` for shared setup
- Avoid `page.waitFor(timeout)` — prefer locator waits (`waitForSelector`, `toHaveText`, etc.)

## Credentials & Secrets

- `.env` or `playwright/.auth/` for test user storage
- Never commit real credentials; use environment variables (`process.env.TEST_USER`)
