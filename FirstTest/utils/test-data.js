import { test as base } from '@playwright/test';

export const customtest = base.extend({

    testDataForOrder: {

        userName: "anshika@gmail.com",
        password: "Iamking@000",
        productName: "iphone 13 pro"
    }
})