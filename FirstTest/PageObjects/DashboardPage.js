export default class DashboardPage {

    constructor(page) {
        this.page = page;
        this.products = page.locator(".card-body");
        this.cartButton = page.locator("[routerlink*='cart']");
    }


    async searchProduct(productName) {

        await this.page.locator(".card-body b").nth(0).waitFor();
        const titles = await this.products.allTextContents();
        console.log(titles);
        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                //add to cart
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }

    async addToCart() {
        await this.cartButton.click();
        await this.page.locator("div li").first().waitFor();
    }
}