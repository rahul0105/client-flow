import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  // Where the test files live.
  testDir: "./e2e",

  // E2E tests on the Next.js dev server are slow (first-time page compiles).
  timeout: 60_000,

  // Run test files in parallel. Each test gets its own fresh browser context.
  fullyParallel: true,

  // Don't let a stray test.only reach the main branch on CI.
  forbidOnly: !!process.env.CI,

  // Retry flaky tests on CI only. Locally we want to see failures right away.
  retries: process.env.CI ? 2 : 0,

  reporter: "html",

  use: {
    // Lets tests write page.goto("/login") instead of the full URL.
    baseURL: "http://localhost:3000",
    // Records a trace (step-by-step replay) when a retried test fails.
    trace: "on-first-retry",
  },

  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],

  // Playwright starts the Next.js app for you before the tests run.
  webServer: {
    command: "npm run dev",
    url: "http://localhost:3000",
    // If you already have npm run dev open, reuse it instead of starting another.
    reuseExistingServer: !process.env.CI,
    // The first Next.js compile can be slow.
    timeout: 120_000,
  },
});
