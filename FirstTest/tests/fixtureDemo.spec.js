import {test, expect,request} from '@playwright/test';
import { customtest } from '../utils/fixture';


customtest('Fixture Demo', async ({ authenticatedPage,createOrder }) => {

   await authenticatedPage.goto("https://rahulshettyacademy.com/client");
   await authenticatedPage.locator(".card-body b").nth(0).waitFor();
   await authenticatedPage.getByRole('button', { name: 'ORDERS' }).click();
   await authenticatedPage.locator("tbody").waitFor();
   await expect(authenticatedPage.getByText(createOrder.orderId)).toBeVisible();

})