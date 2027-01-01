//import { expect } from '@playwright/test';

export default class CheckoutPage {

    constructor(page) {
        this.page = page;
        this.checkoutButton = page.locator("text=Checkout");
    }

    async checkout(productName) {
        const bool = await this.page.locator(`h3:has-text("${productName}")`).isVisible();
       // expect(bool).toBeTruthy();
        await this.checkoutButton.click();
        await this.page.locator("div li").first().waitFor();
        return bool;
    }
}