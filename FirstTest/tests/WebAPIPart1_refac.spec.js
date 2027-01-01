//const { test, expect, request } = require('@playwright/test');
import { test, expect, request } from '@playwright/test';
import { customtest } from '../utils/fixture';





customtest('Token Injection using Fixtures', async ({ page, createOrder }) => {
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, createOrder.authToken);
    await page.goto("https://rahulshettyacademy.com/client");
    const ordersButton = page.getByRole('button', { name: 'ORDERS' });

    await ordersButton.click();
    //await page.pause();




    // Define the order ID and clean it
    let searchOrderId = createOrder.orderId;
    searchOrderId = searchOrderId.replace(/\|/g, '').trim();

    // Get all table rows
    const rows = page.locator('table tbody tr');
    await rows.first().waitFor({ state: 'visible' });
   // const rowCount = await rows.count();
    await page.locator("tbody tr").filter({hasText :createOrder.orderId })
    .getByRole("button", {name : "View"}).click();

    // let found = false;
    // for (let i = 0; i < rowCount; i++) {
    //     const currentOrderId = (await rows.nth(i).locator('th').first().textContent()).trim();
    //     console.log(`Checking row ${i + 1}: ${currentOrderId}`);

    //     if (currentOrderId === searchOrderId) {
    //         found = true;
    //         console.log(`✓ Order ID found: ${searchOrderId}`);

    //         // Click the View button for this order
    //         await rows.nth(i).locator('button.btn-primary').click();
    //         console.log(`✓ Clicked View button for Order ID: ${searchOrderId}`);

    //         break;
    //     }
    // }

    // if (!found) {
    //     console.log(`✗ Order ID NOT found: ${searchOrderId}`);
    // }

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(createOrder.orderId.includes(orderIdDetails)).toBeTruthy();

    //await page.pause();
});