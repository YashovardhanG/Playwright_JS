import { test, expect } from '@playwright/test';
import POManager from '../PageObjects/POManager';
import testData from '../data/testData.json' assert { type: 'json' };
import { customtest } from '../utils/test-data';  

for (const data of testData)
{
test(`@Web E2E -POM for ${data.productName}`, async ({ page }) => {

   const poManager = new POManager(page);
   const loginPage = poManager.getLoginPage();
   const dashboardPage = poManager.getDashboardPage();
   const checkoutPage = poManager.getCheckoutPage();
   const paymentDetailsPage = poManager.getPaymentDetailsPage();
   const orderHistoryPage = poManager.getOrderHistoryPage();
   await loginPage.LandingPage();
   await loginPage.Login(data.userName, data.password);
   await dashboardPage.searchProduct(data.productName);
   await dashboardPage.addToCart();
   // Assertion happens HERE, not in the Page Object
   const isProductVisible = await checkoutPage.checkout(data.productName);
   expect(isProductVisible).toBeTruthy();

   const actualUserName = await paymentDetailsPage.paymentDetails();
   expect(actualUserName).toContain(data.userName); 

   const confirmation = await paymentDetailsPage.submitPayment();
   expect(confirmation).toContain(" Thankyou for the order. "); 

   const orderId = await paymentDetailsPage.getOrderId();
   console.log(orderId);
   await paymentDetailsPage.navigateToOrdersHistory();
   const orderIdDetails = await orderHistoryPage.searchOrderId(orderId);
      
   expect(orderId.includes(orderIdDetails)).toBeTruthy();

   //await page.pause();
});

}

customtest('test with fixture data' ,async ({page,testDataForOrder})=>{
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(testDataForOrder.userName);
   await page.locator("#userPassword").fill(testDataForOrder.password);
   //await page.locator("[value='Logi']").click();
   await page.locator("[value='Login']").click();
   await page.waitForLoadState('networkidle');
   expect(await page.locator(".card-body b").first().isVisible()).toBeTruthy();
});

