# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Playwright e2e automation for [EventHub](https://eventhub.rahulshettyacademy.com) — covers login, event creation (admin), event booking, and seat-count verification.

## Commands

```powershell
npm test                  # run all tests (headless)
npm run test:headed       # run with visible browser
npm run test:ui           # interactive Playwright UI mode
npm run report            # open last HTML report
npx playwright test tests/createEvent.spec.ts   # single file
```

## Architecture

```
playwright.config.ts   — baseURL, timeout, browser, reporter
tests/
  createEvent.spec.ts  — single end-to-end test covering Steps 1–8
```

### Key helpers (inside createEvent.spec.ts)

| Helper | Purpose |
|---|---|
| `login(page)` | Navigates to `/login`, fills credentials, asserts Browse Events link |
| `futureDateValue()` | Returns a date 7 days from now in `YYYY-MM-DDTHH:MM` format for the datetime-local input |

### Test flow

1. Login via `/login`
2. Create event via `/admin/events` — title stored as `Test Event ${Date.now()}`
3. Find card on `/events` by `data-testid="event-card"` + `hasText`, read seat count
4. Click `data-testid="book-now-btn"` → fill booking form → `.confirm-booking-btn`
5. Capture `.booking-ref` text
6. Verify booking appears in `/bookings` with correct ref and title
7. Re-check `/events` card — assert seats decreased by 1
