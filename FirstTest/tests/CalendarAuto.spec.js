const { test, expect } = require("@playwright/test");

// Function to select a date via direct input
async function selectDateViaInput(page, day, month, year) {
  const monthNum = (new Date(`${month} 1, 2000`).getMonth() + 1).toString();
  
  console.log(`Setting date: ${month} ${day}, ${year}`);

  const monthInput = page.locator('input[name="month"]');
  await monthInput.click();
  await monthInput.clear();
  await monthInput.fill(monthNum);
  await expect(monthInput).toHaveValue(monthNum);
  console.log(`✓ Month set: ${monthNum}`);

  const dayInput = page.locator('input[name="day"]');
  await dayInput.click();
  await dayInput.clear();
  await dayInput.fill(day.toString());
  await expect(dayInput).toHaveValue(day.toString());
  console.log(`✓ Day set: ${day}`);

  const yearInput = page.locator('input[name="year"]');
  await yearInput.click();
  await yearInput.clear();
  await yearInput.fill(year.toString());
  await expect(yearInput).toHaveValue(year.toString());
  console.log(`✓ Year set: ${year}`);

  await yearInput.press('Tab');
  await page.waitForTimeout(300);
  console.log(`✓ Date verified: ${month} ${day}, ${year}`);
}

test('Select Date from Calendar', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/offers');
  await selectDateViaInput(page, 4, 'January', 2027);
});