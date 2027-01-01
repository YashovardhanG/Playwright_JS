import { test, expect } from '@playwright/test';
 
test.describe.configure({mode:'parallel'})
test('@Web Popup validations', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator('#hide-textbox')).toBeVisible();
    await page.locator('#hide-textbox').click();
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeHidden();
    await page.locator('#confirmbtn').click();
   // await page.pause();
    page.on('dialog', dialog => {
        console.log(dialog.message());
        dialog.accept();
    });
    await page.getByRole('button', { name: 'Mouse Hover' }).hover();
    const frame = page.frameLocator('#courses-iframe');
    await frame.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck =await frame.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
    await page.pause();

})


test('Visual validations', async ({ page }) => {

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator('#hide-textbox')).toBeVisible();
    await page.locator('#displayed-text').screenshot({ path: 'hide-textbox.png' });
    await page.locator('#hide-textbox').click();
    await page.screenshot({ path: 'hide-textbox-afterclick.png' });
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeHidden();
    await expect(page.getByPlaceholder('Hide/Show Example')).toBeHidden();
    await page.locator('#confirmbtn').click();
   // await page.pause();
    page.on('dialog', dialog => {
        console.log(dialog.message());
        dialog.accept();
    });
    await page.getByRole('button', { name: 'Mouse Hover' }).hover();
    const frame = page.frameLocator('#courses-iframe');
    await frame.locator("li a[href*='lifetime-access']:visible").click();
    const textCheck =await frame.locator(".text h2").textContent();
    console.log(textCheck.split(" ")[1]);
    await page.pause();

})


test('Visual REgression', async ({ page }) => {

    await page.goto("https://www.npmjs.com/");
    expect(await page.screenshot()).toMatchSnapshot('rediff-homepage.png');

})