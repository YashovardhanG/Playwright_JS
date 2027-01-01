const { test, expect } = require('@playwright/test');

test('EventHub', async ({ page }) => {
   await page.goto("https://eventhub.rahulshettyacademy.com/");
   await page.getByPlaceholder('you@email.com').fill("anshika111@gmail.com");
   await page.getByLabel('Password', { exact: true }).fill("Iamking@000");
   await page.getByText('Sign In', { exact: true }).click();
   await page.pause();
   
});