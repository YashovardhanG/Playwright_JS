const { test, expect } = require('@playwright/test');


test('@Web Browser Context-Validating Error login', async ({ page }) => {

   const email = "anshika@gmail.com";
   const productName = "ZARA COAT 3";
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("#userEmail").fill(email);
   await page.locator("#userPassword").fill("Iamking@000");
   await page.locator("[value='Login']").click();
   // await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").nth(0).waitFor();
   const titles = await products.allTextContents();
  // console.log(titles);
   const count = await products.count();
   for (let i = 0; i < count; ++i) {
      if (await products.nth(i).locator("b").textContent() === productName) {
         //add to cart
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
   }
   await page.locator("[routerlink*='cart']").click();
   await page.locator("div li").first().waitFor();
   const bool = await page.locator(`h3:has-text("${productName}")`).isVisible();
   expect(bool).toBeTruthy();
   await page.locator("text=Checkout").click();

   await page.locator("[placeholder*='Country']").pressSequentially("ind");
   const dropdown = page.locator(".ta-results");
   await dropdown.waitFor();
   const optionsCount = await dropdown.locator("button").count();
   for (let i = 0; i < optionsCount; ++i) {
      const text = await dropdown.locator("button").nth(i).textContent();
      if (text === " India") {
         await dropdown.locator("button").nth(i).click();
         break;
      }
   }
   expect(page.locator(".details__user [style*='color']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log(orderId);
   const ordersLink = page.getByText('Orders History Page');
   await ordersLink.click();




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

