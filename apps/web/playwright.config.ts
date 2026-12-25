import path from 'node:path';
import { defineConfig } from '@playwright/test';
import { E2E_API_URL, E2E_DATABASE_URL, E2E_WEB_URL } from './e2e/env';

export default defineConfig({
  testDir: './e2e/tests',
  globalTeardown: './e2e/global-teardown.ts',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  // The dev server compiles each page on first visit, which is slow on a busy machine
  timeout: 60_000,
  reporter: process.env.CI ? 'github' : [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: E2E_WEB_URL,
    // Set PLAYWRIGHT_CHANNEL=chrome to use an installed Chrome instead of Playwright's Chromium
    channel: process.env.PLAYWRIGHT_CHANNEL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  // Never reuse running servers: they could be connected to the development database
  webServer: [
    {
      // Creates the test database if needed, then applies migrations
      command: 'npx prisma migrate deploy && npx ts-node -r tsconfig-paths/register src/main.ts',
      cwd: path.resolve(__dirname, '../api'),
      env: {
        DATABASE_URL: E2E_DATABASE_URL,
        API_PORT: new URL(E2E_API_URL).port,
        WEB_ORIGIN: E2E_WEB_URL,
      },
      url: `${E2E_API_URL}/api/health`,
      reuseExistingServer: false,
      timeout: 60_000,
    },
    {
      command: `npx next dev --port ${new URL(E2E_WEB_URL).port}`,
      env: {
        NEXT_DIST_DIR: '.next-e2e',
        NEXT_PUBLIC_API_URL: E2E_API_URL,
        API_URL: E2E_API_URL,
      },
      url: E2E_WEB_URL,
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
