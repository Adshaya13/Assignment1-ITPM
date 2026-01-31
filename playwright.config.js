// @ts-check
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 90000, // 90 seconds per test (increased)
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0, // No retries - run each test once
  workers: 1, // Run tests sequentially to avoid overwhelming the website
  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],
  use: {
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: true,
    navigationTimeout: 45000, // 45 seconds for page navigation
    actionTimeout: 30000, // 30 seconds for actions (increased for long text)
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
