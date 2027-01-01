import { test as base, expect, request } from '@playwright/test';
const loginPayLoad = { userEmail: "anshikaw@gmail.com", userPassword: "Learning@830$3mK3" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };



//exports.customtest = base.test.extend({
export const customtest = base.extend({
    authenticatedPage: async ({ browser }, use) => {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://rahulshettyacademy.com/client");
        await page.locator("#userEmail").fill("anshikaw@gmail.com");
        await page.locator("#userPassword").fill("Learning@830$3mK3");
        await page.locator("[value='Login']").click();
        await page.waitForLoadState('networkidle');
        //tells playwright"I have prepared this page. Now provide it to the test that requested authenticatedPage."
        await use(page);
        // await context.storageState({ path: 'state.json' });
        // webContext = await browser.newContext({ storageState: 'state.json' });
    },

    createOrder: async ({ browser }, use) => {
        const context = await browser.newContext();
        const response = await context.request.post(
            'https://rahulshettyacademy.com/api/ecom/auth/login',
            { data: loginPayLoad }
        );
        expect(response.ok()).toBeTruthy();
        const responseBody = await response.json();
        const authToken = responseBody.token;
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
        const orderId = orderResponseBody.orders[0];
        console.log('Order ID:', orderId);
        await use({ authToken, orderId });
        await context.close();
    }


});



