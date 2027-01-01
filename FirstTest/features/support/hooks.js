import { Before, After, AfterStep, Status } from '@cucumber/cucumber';

Before({ name: 'Set up test state' }, async function () {
    // Browser setup is handled in step definitions (steps.js)
    // This keeps browser lifecycle in one place
});

AfterStep(async function ({ result }) {
    // Take screenshot on step failure
    if (result.status === Status.FAILED && this.page) {
        try {
            const fs = await import('fs');
            const path = await import('path');
            const screenshotDir = path.join(process.cwd(), 'screenshots');
            if (!fs.existsSync(screenshotDir)) {
                fs.mkdirSync(screenshotDir, { recursive: true });
            }
            const timestamp = new Date().toISOString().replace(/:/g, '-').replace(/\..+/, '');
            const screenshotPath = path.join(screenshotDir, `step-failure-${timestamp}.png`);
            await this.page.screenshot({ path: screenshotPath, fullPage: true });
            console.log(`Screenshot saved: ${screenshotPath}`);
        } catch (err) {
            console.error('Failed to capture screenshot:', err.message);
        }
    }
});

After(async function ({ result }) {
    // Take screenshot on scenario failure
    if (result && result.status === Status.FAILED && this.page) {
        try {
            const fs = await import('fs');
            const path = await import('path');
            const screenshotDir = path.join(process.cwd(), 'screenshots');
            if (!fs.existsSync(screenshotDir)) {
                fs.mkdirSync(screenshotDir, { recursive: true });
            }
            const timestamp = new Date().toISOString().replace(/:/g, '-').replace(/\..+/, '');
            const screenshotPath = path.join(screenshotDir, `scenario-failure-${timestamp}.png`);
            await this.page.screenshot({ path: screenshotPath, fullPage: true });
            console.log(`Screenshot saved: ${screenshotPath}`);
        } catch (err) {
            console.error('Failed to capture screenshot:', err.message);
        }
    }

    // Close resources safely (only if they exist)
    try {
        if (this.context) {
            await this.context.close();
        }
    } catch (err) {
        console.error('Failed to close context:', err.message);
    }
    try {
        if (this.browser) {
            await this.browser.close();
        }
    } catch (err) {
        console.error('Failed to close browser:', err.message);
    }
    console.log("After Hook Executed");
});
