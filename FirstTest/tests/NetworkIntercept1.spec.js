import { test, expect, request } from '@playwright/test';
import { customtest } from "../utils/fixture";
const fakePayLoadOrders = { data: [], message: "No Orders" };


customtest('Network Interception-Fulfill', async ({ authenticatedPage }) => {

    //Browser send request-> API gives response ->{}-> Response renders on browser 
    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await route.fetch();
            await route.fulfill({ response, body: JSON.stringify(fakePayLoadOrders) });
        }
    );
    await authenticatedPage.getByRole('button', { name: 'ORDERS' }).click();
    await authenticatedPage.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    await expect(authenticatedPage.locator(".mt-4")).toHaveText(" You have No Orders to show at this time. Please Visit Back Us ");
    console.log(await authenticatedPage.locator(".mt-4").textContent());
});

customtest('Network Interception-CONTINUE', async ({ authenticatedPage }) => {

    //Browser send request-> API gives response ->{}-> Response renders on browser 
    await authenticatedPage.getByRole('button', { name: 'ORDERS' }).click();

    await authenticatedPage.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        async route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6" }));
    await authenticatedPage.locator("button:has-text('View')").first().click();

    await expect(authenticatedPage.getByText("You are not authorize to view this order")).toBeVisible();

});





