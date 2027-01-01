import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';
const EMAIL = 'anshika111@gmail.com';
const PASSWORD = 'Iamking@000';

async function login(page: Page) {
  await page.goto('/login');
  await page.getByPlaceholder('you@email.com').fill(EMAIL);
  await page.getByLabel('Password').fill(PASSWORD);
  await page.locator('#login-btn').click();
  await expect(page.getByRole('link', { name: 'Browse Events', exact: true })).toBeVisible();
}

function futureDateValue(): string {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  // Format: YYYY-MM-DDTHH:MM (datetime-local input format)
  return d.toISOString().slice(0, 16);
}

test('Create event, book it, and verify seat reduction', async ({ page }) => {
  // Step 1 — Login
  await login(page);

  // Step 2 — Create a new event
  await page.goto('/admin/events');
  const eventTitle = `Test Event ${Date.now()}`;

  await page.locator('#event-title-input').fill(eventTitle);
  await page.locator('#admin-event-form textarea').fill('Automated test event description');
  await page.getByLabel('City').fill('Mumbai');
  await page.getByLabel('Venue').fill('Test Venue Hall');
  await page.getByLabel('Event Date & Time').fill(futureDateValue());
  await page.getByLabel('Price ($)').fill('100');
  await page.getByLabel('Total Seats').fill('50');
  await page.locator('#add-event-btn').click();

  await expect(page.getByText('Event created!')).toBeVisible();

  // Step 3 — Find the event card and capture seats
  await page.goto('/events');
  const allCards = page.getByTestId('event-card');
  await expect(allCards.first()).toBeVisible();

  const eventCard = allCards.filter({ hasText: eventTitle });
  await expect(eventCard).toBeVisible({ timeout: 5000 });

  const seatLocator = eventCard.locator(':text("seat")');
  const seatText = await seatLocator.innerText();
  const seatsBeforeBooking = parseInt(seatText.match(/\d+/)![0], 10);

  // Step 4 — Start booking
  await eventCard.getByTestId('book-now-btn').click();

  // Step 5 — Fill booking form
  await expect(page.locator('#ticket-count')).toHaveText('1');
  await page.getByLabel('Full Name').fill('Test User');
  await page.locator('#customer-email').fill(EMAIL);
  await page.getByPlaceholder('+91 98765 43210').fill('9876543210');
  await page.locator('.confirm-booking-btn').click();

  // Step 6 — Verify booking confirmation
  const bookingRefEl = page.locator('.booking-ref').first();
  await expect(bookingRefEl).toBeVisible();
  const bookingRef = (await bookingRefEl.innerText()).trim();

  // Step 7 — Verify in My Bookings
  await page.getByRole('link', { name: 'View My Bookings' }).click();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);

  const bookingCards = page.locator('#booking-card');
  await expect(bookingCards.first()).toBeVisible();

  const matchedBooking = bookingCards.filter({
    has: page.locator(`.booking-ref`, { hasText: bookingRef }),
  });
  await expect(matchedBooking).toBeVisible();
  await expect(matchedBooking).toContainText(eventTitle);

  // Step 8 — Verify seat reduction
  await page.goto('/events');
  await expect(allCards.first()).toBeVisible();

  const eventCardAfter = allCards.filter({ hasText: eventTitle });
  await expect(eventCardAfter).toBeVisible();

  const seatTextAfter = await eventCardAfter.locator(':text("seat")').innerText();
  const seatsAfterBooking = parseInt(seatTextAfter.match(/\d+/)![0], 10);

  expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
});
