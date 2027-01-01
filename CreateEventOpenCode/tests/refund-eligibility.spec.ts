import { test, expect, Page } from '@playwright/test';

const BASE_URL = 'https://eventhub.rahulshettyacademy.com';

async function loginAndGoToBooking(page: Page): Promise<void> {
  await page.goto('/login');
  await page.getByPlaceholder('you@email.com').fill('anshika111@gmail.com');
  await page.getByLabel('Password').fill('Iamking@000');
  await page.locator('#login-btn').click();
  await expect(page.getByText('Browse Events →')).toBeVisible();
}

async function bookFirstEvent(page: Page, ticketCount: number): Promise<void> {
  await page.goto('/events');
  await page.locator('[data-testid="event-card"]').first().locator('[data-testid="book-now-btn"]').click();

  while (ticketCount > 1) {
    await page.locator('button:has-text("+")').click();
    ticketCount--;
  }

  await page.getByLabel('Full Name').fill('Test User');
  await page.locator('#customer-email').fill('testuser@example.com');
  await page.getByPlaceholder('+91 98765 43210').fill('9876543210');
  await page.locator('.confirm-booking-btn').click();
}

async function goToBookingDetail(page: Page): Promise<{ bookingRef: string; eventTitle: string }> {
  await page.getByText('View My Bookings').click();
  await expect(page).toHaveURL(`${BASE_URL}/bookings`);
  await page.getByText('View Details').first().click();
  await expect(page.getByText('Booking Information')).toBeVisible();

  const bookingRef = await page.locator('.font-mono.font-bold').first().innerText().then(t => t.trim());
  const eventTitle = await page.locator('h1').innerText().then(t => t.trim());

  expect(bookingRef.charAt(0)).toBe(eventTitle.charAt(0));

  return { bookingRef, eventTitle };
}

async function checkRefundEligibility(page: Page): Promise<void> {
  await page.locator('#check-refund-btn').click();
  await expect(page.locator('#refund-spinner')).toBeVisible();
  await expect(page.locator('#refund-spinner')).not.toBeVisible({ timeout: 6000 });
}

test('single ticket booking is eligible for refund', async ({ page }) => {
  await loginAndGoToBooking(page);
  await bookFirstEvent(page, 1);
  await goToBookingDetail(page);
  await checkRefundEligibility(page);

  const result = page.locator('#refund-result');
  await expect(result).toBeVisible();
  await expect(result).toContainText('Eligible for refund');
  await expect(result).toContainText('Single-ticket bookings qualify for a full refund');
});

test('group ticket booking is not eligible for refund', async ({ page }) => {
  await loginAndGoToBooking(page);
  await bookFirstEvent(page, 3);
  await goToBookingDetail(page);
  await checkRefundEligibility(page);

  const result = page.locator('#refund-result');
  await expect(result).toBeVisible();
  await expect(result).toContainText('Not eligible for refund');
  await expect(result).toContainText('Group bookings (3 tickets) are non-refundable');
});
