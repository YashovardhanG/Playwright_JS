import { Before, After, AfterStep, Status } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import POManager from '../../PageObjects/POManager.js';


Before({ name: 'Set up test state' }, async function () {
    this.browser = await chromium.launch({headless:false});
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.poManager = new POManager(this.page);
    
        
});

AfterStep(async function ({ result }) {
    // Take screenshot on step failure
    if (result.status === Status.FAILED) {

        await this.page.screenshot({ path:'screenshotPath.png'});

    }
});

After(async function ({}) {
    
    await this.browser.close();
    await this.context.close();


    console.log("After Hook Executed");
});
