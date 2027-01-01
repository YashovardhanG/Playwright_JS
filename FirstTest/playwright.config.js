// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { on } from 'node:cluster';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
 retries:1,
 workers:2,
  timeout: 30000,
  expect: {
    timeout: 5000
  },
  reporter: [
    ['html', { outputFolder: 'playwright-report' }],
    ['list']
  ],
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot : 'on',
    trace: 'on',
    //video:'on',
    //ignoreHttpsErrors:true
    //permissions:['geolocation']
    //viewport :{width:720,height:720}
   // ...devices['Pixel 5']
    
  },
});
module.exports =config

