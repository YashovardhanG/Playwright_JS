export default class PaymentdetailsPage {


    constructor(page) {
        this.page = page;
        this.countryDropdown = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        this.validateUserName = page.locator(".details__user [style*='color']").first();
        this.submitButton = page.locator(".action__submit");
        this.orderConfirmation = page.locator(".hero-primary");
        this.orderIdLocator = page.locator(".em-spacer-1 .ng-star-inserted");
        this.ordersHistoryLink = page.getByText('Orders History Page');
    }

    async paymentDetails() {
        await this.countryDropdown.pressSequentially("ind");
        await this.dropdown.waitFor();
        const optionsCount = await this.dropdown.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) {
            const text = await this.dropdown.locator("button").nth(i).textContent();
            if (text === " India") {
                await this.dropdown.locator("button").nth(i).click();
                break;
            }
        }

        const actualUserName = await this.validateUserName.textContent();
        return actualUserName
    }


    async submitPayment() {
        await this.submitButton.click();
        const confirmationText = await this.orderConfirmation.textContent();
        return confirmationText;
    }

    async getOrderId() {
        const orderid = await this.orderIdLocator.textContent();
        const cleanedOrderId = orderid.replace(/\|/g, '').trim();
        return cleanedOrderId;
    }

    navigateToOrdersHistory() {
        return this.ordersHistoryLink.click();
    }

}