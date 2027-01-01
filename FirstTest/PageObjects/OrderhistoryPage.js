export default class OrderHistoryPage {
    
    constructor(page) {
        this.page = page;
        this.rows=page.locator('table tbody tr');
        this.orderIdDetails = page.locator(".col-text");
        
    }

   async searchOrderId(orderId) {
        // Define the order ID and clean it
        let searchOrderId = orderId;
        await this.rows.first().waitFor({ state: 'visible' });
        const rowCount = await this.rows.count();

        let found = false;
           for (let i = 0; i < rowCount; i++) {
              const currentOrderId = (await this.rows.nth(i).locator('th').first().textContent()).trim();
              console.log(`Checking row ${i + 1}: ${currentOrderId}`);
        
              if (currentOrderId === searchOrderId) {
                 found = true;
                 console.log(`✓ Order ID found: ${searchOrderId}`);
        
                 // Click the View button for this order
                 await this.rows.nth(i).locator('button.btn-primary').click();
                 console.log(`✓ Clicked View button for Order ID: ${searchOrderId}`);
        
                 break;
              }
           }
        
           if (!found) {
              console.log(`✗ Order ID NOT found: ${searchOrderId}`);
           }
        
           const orderIdDetails = await this.orderIdDetails.textContent();
           console.log(`Order ID Details: ${orderIdDetails}`);
   return orderIdDetails;     
       
}

}