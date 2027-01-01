import {test, expect} from '@playwright/test';

test('my test', async ({page}) => {
  // Your test code goes here
  await  page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.getByRole('textbox', { name: 'Username' }).fill('student');
  await page.getByRole('textbox', { name: 'Password' }).fill('Password123');
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page).toHaveURL('https://practicetestautomation.com/logged-in-successfully/');

});