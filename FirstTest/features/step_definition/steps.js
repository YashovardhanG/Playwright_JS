import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { chromium } from 'playwright';
import POManager from '../../PageObjects/POManager.js';



Given('A login to ecommerce website with valid {string} and {string}', { timeout: 100 * 1000 },
    async function (username, password) {
        // Write code here that turns the phrase above into concrete actions
        const isCI = process.env.CI === 'true';
        this.browser = await chromium.launch({ headless: isCI });
        this.context = await this.browser.newContext();
        this.page = await this.context.newPage();
        this.username = username;
        this.poManager = new POManager(this.page);
        const loginPage = this.poManager.getLoginPage();
        await loginPage.LandingPage();
        await loginPage.Login(username, password);
    });

When('I add a product {string} to the cart',
    async function (productName) {
        const dashboardPage = this.poManager.getDashboardPage();
        await dashboardPage.searchProduct(productName);
        await dashboardPage.addToCart();
    });

Then('Verify {string} is displayed in the cart',
    async function (productName) {
        const checkoutPage = this.poManager.getCheckoutPage();
        const isProductVisible = await checkoutPage.checkout(productName);
        expect(isProductVisible).toBeTruthy()
    });
When('I enter shipping details and place the order', { timeout: 100 * 1000 },
    async function () {
        // Write code here that turns the phrase above into concrete actions
        const paymentDetailsPage = this.poManager.getPaymentDetailsPage();
        const actualUserName = await paymentDetailsPage.paymentDetails();
        expect(actualUserName).toContain(this.username);
        const confirmation = await paymentDetailsPage.submitPayment();
        expect(confirmation).toContain(" Thankyou for the order. ");
        this.orderId = await paymentDetailsPage.getOrderId();
        console.log(this.orderId);
        await paymentDetailsPage.navigateToOrdersHistory();
    });

Then('Verify order is placed successfully and order id is generated',
    async function () {
        const orderHistoryPage = this.poManager.getOrderHistoryPage();
        const orderIdDetails = await orderHistoryPage.searchOrderId(this.orderId);
        expect(this.orderId.includes(orderIdDetails)).toBeTruthy();
        await this.browser.close();
        await this.context.close();
    });

Given('A login to ecommerce website with  {string} and {string}', async function (username, password) {
    const isCI = process.env.CI === 'true';
    this.browser = await chromium.launch({ headless: isCI });
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    const user = this.page.locator('#username');
    const pass = this.page.locator("#password");
    const signIn = this.page.locator("#signInBtn");
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    await user.fill(username);
    await pass.fill(password);
    await signIn.click();

});

Then('Verify Error in given', async function () {
    console.log(await this.page.locator("[style*='block']").textContent());
    await expect(this.page.locator("[style*='block']")).toHaveText("Incorrect username/password.");
    await this.browser.close();
    await this.context.close();
});         
