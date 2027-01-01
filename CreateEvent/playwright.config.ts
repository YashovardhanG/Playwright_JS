import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60_000,
  use: {
    baseURL: 'https://eventhub.rahulshettyacademy.com',
    headless: false,
    viewport: { width: 1280, height: 720 },
    trace: 'on',
  },
  reporter: [['list'], ['html', { open: 'never' }]],
});
