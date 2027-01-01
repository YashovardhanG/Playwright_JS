//const { test, expect, request } = require('@playwright/test');
import { test, expect, request } from '@playwright/test';
const loginPayLoad = { userEmail: "anshikaw@gmail.com", userPassword: "Learning@830$3mK3" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };

let authToken = '';
let orderId = '';


test.beforeAll('API Login', async ({ browser }) => {
    const context = await browser.newContext();
    const response = await context.request.post(
        'https://rahulshettyacademy.com/api/ecom/auth/login',
        { data: loginPayLoad }
    );
    expect(response.ok()).toBeTruthy();
    const responseBody = await response.json();
    authToken = responseBody.token;
    console.log('Token:', authToken);


    const orderResponse = await context.request.post('https://rahulshettyacademy.com/api/ecom/order/create-order', {
        data: orderPayLoad,
        headers: {
            'Authorization': authToken,
            'Content-Type': 'application/json'
        }
    });

    expect(orderResponse.ok()).toBeTruthy();
    const orderResponseBody = await orderResponse.json();
    console.log('Order Response:', orderResponseBody);
    orderId = orderResponseBody.orders[0];
    console.log('Order ID:', orderId);
    //const productId = orderResponseBody.productOrderedId[0];

    await context.close();
});

test('@Web Browser Context-Validating Error login', async ({ page }) => {

     const email = "anshikaw@gmail.com";

    
    //    await page.locator("#userEmail").fill(email);
    //    await page.locator("#userPassword").fill("Iamking@000");
    //    await page.locator("[value='Login']").click();
    // await page.waitForLoadState('networkidle');
    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, authToken);
    await page.goto("https://rahulshettyacademy.com/client");
    // const productName = "ZARA COAT 3";
    // const products = page.locator(".card-body");
    // await page.locator(".card-body b").nth(0).waitFor();
    // const titles = await products.allTextContents();
    // // console.log(titles);
    // const count = await products.count();
    // for (let i = 0; i < count; ++i) {
    //     if (await products.nth(i).locator("b").textContent() === productName) {
    //         //add to cart
    //         await products.nth(i).locator("text= Add To Cart").click();
    //         break;
    //     }
    // }
    // await page.locator("[routerlink*='cart']").click();
    // await page.locator("div li").first().waitFor();
    // const bool = await page.locator(`h3:has-text("${productName}")`).isVisible();
    // expect(bool).toBeTruthy();
    // await page.locator("text=Checkout").click();

    // await page.locator("[placeholder*='Country']").pressSequentially("ind");
    // const dropdown = page.locator(".ta-results");
    // await dropdown.waitFor();
    // const optionsCount = await dropdown.locator("button").count();
    // for (let i = 0; i < optionsCount; ++i) {
    //     const text = await dropdown.locator("button").nth(i).textContent();
    //     if (text === " India") {
    //         await dropdown.locator("button").nth(i).click();
    //         break;
    //     }
    // }
    // expect(page.locator(".details__user [style*='color']").first()).toHaveText(email);
    // await page.locator(".action__submit").click();
    // await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    // const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    // console.log(orderId);
    //const ordersLink = page.getByText('Orders History Page');
    const ordersButton = page.getByRole('button', { name: 'ORDERS' });
    
    await ordersButton.click();
    await page.pause();




    // Define the order ID and clean it
    let searchOrderId = orderId;
    searchOrderId = searchOrderId.replace(/\|/g, '').trim();

    // Get all table rows
    const rows = page.locator('table tbody tr');
    await rows.first().waitFor({ state: 'visible' });
    const rowCount = await rows.count();

    let found = false;
    for (let i = 0; i < rowCount; i++) {
        const currentOrderId = (await rows.nth(i).locator('th').first().textContent()).trim();
        console.log(`Checking row ${i + 1}: ${currentOrderId}`);

        if (currentOrderId === searchOrderId) {
            found = true;
            console.log(`✓ Order ID found: ${searchOrderId}`);

            // Click the View button for this order
            await rows.nth(i).locator('button.btn-primary').click();
            console.log(`✓ Clicked View button for Order ID: ${searchOrderId}`);

            break;
        }
    }

    if (!found) {
        console.log(`✗ Order ID NOT found: ${searchOrderId}`);
    }

    const orderIdDetails = await page.locator(".col-text").textContent();
    expect(orderId.includes(orderIdDetails)).toBeTruthy();

    //await page.pause();
});