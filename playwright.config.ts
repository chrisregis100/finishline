import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  timeout: 120_000,
  expect: { timeout: 20_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  use: {
    baseURL: "http://127.0.0.1:43199",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 43199",
    url: "http://127.0.0.1:43199",
    reuseExistingServer: false,
    timeout: 180_000,
    env: {
      ...process.env,
      ENABLE_DEV_TOOLS: "1",
      ADMIN_EMAILS: "admin@finishline.test",
      PGLITE_DIR: ".data/e2e",
      BETTER_AUTH_URL: "http://127.0.0.1:43199",
      NODE_ENV: "development",
    },
  },
});
