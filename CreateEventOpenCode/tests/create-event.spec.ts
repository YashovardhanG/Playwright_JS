import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';

function futureDateValue(): string {
  const d = new Date();
  d.setMonth(d.getMonth() + 1);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T14:00`;
}

async function login(page: Page): Promise<void> {
  await page.goto('/login');
  await page.getByPlaceholder('you@email.com').fill('anshika111@gmail.com');
  await page.getByLabel('Password').fill('Iamking@000');
  await page.locator('#login-btn').click();
  await expect(page.getByText('Browse Events →')).toBeVisible();
}

test('create an event, book a ticket, verify seat reduction', async ({ page }) => {
  await login(page);

  const eventTitle = `Test Event ${Date.now()}`;

  await page.goto('/admin/events');
  await page.locator('#event-title-input').fill(eventTitle);
  await page.locator('#admin-event-form textarea').fill('This is a test event description.');
  await page.getByLabel('City').fill('Mumbai');
  await page.getByLabel('Venue').fill('Andheri Sports Complex');
  await page.getByLabel('Event Date & Time').fill(futureDateValue());
  await page.getByLabel('Price ($)').fill('100');
  await page.getByLabel('Total Seats').fill('50');
  await page.locator('#add-event-btn').click();
  await expect(page.getByText('Event created!')).toBeVisible();

  await page.goto('/events');
  const eventCards = page.locator('[data-testid="event-card"]');
  await expect(eventCards.first()).toBeVisible();

  const matchedCard = eventCards.filter({ hasText: eventTitle });
  await expect(matchedCard).toBeVisible({ timeout: 5000 });

  const seatsText = await matchedCard.getByText(/seats? available/).innerText();
  const seatsBeforeBooking = parseInt(seatsText.match(/\d+/)?.[0] ?? '0', 10);

  await matchedCard.locator('[data-testid="book-now-btn"]').click();

  await expect(page.locator('#ticket-count')).toHaveText('1');
  await page.getByLabel('Full Name').fill('Test User');
  await page.locator('#customer-email').fill('testuser@example.com');
  await page.getByPlaceholder('+91 98765 43210').fill('9876543210');
  await page.locator('.confirm-booking-btn').click();

  const bookingRef = await page.locator('.booking-ref').first().innerText().then(t => t.trim());

  await page.getByText('View My Bookings').click();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  const bookingCards = page.locator('#booking-card');
  await expect(bookingCards.first()).toBeVisible();

  const matchedBooking = bookingCards.filter({
    has: page.locator('.booking-ref', { hasText: bookingRef }),
  });
  await expect(matchedBooking).toBeVisible();
  await expect(matchedBooking).toContainText(eventTitle);

  await page.goto('/events');
  await expect(eventCards.first()).toBeVisible();
  await matchedCard.waitFor({ state: 'visible' });

  const seatsAfterText = await matchedCard.getByText(/seats? available/).innerText();
  const seatsAfterBooking = parseInt(seatsAfterText.match(/\d+/)?.[0] ?? '0', 10);

  expect(seatsAfterBooking).toBe(seatsBeforeBooking - 1);
});
