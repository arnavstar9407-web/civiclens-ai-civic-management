import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e",
  timeout: 45000,
  use: { baseURL: "http://127.0.0.1:3217", browserName: "chromium", actionTimeout: 10000, trace: "retain-on-failure" },
  webServer: { command: "npm run start -- --hostname 127.0.0.1 --port 3217", url: "http://127.0.0.1:3217", reuseExistingServer: true, timeout: 120000 }
});
