import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { defineConfig, devices } from "@playwright/test";
import { E2E_REQUEST_CAPS, PLATFORM_OWNER_EMAIL, PLATFORM_OWNER_PASSWORD } from "./e2e/saas/support/env";

const PORT = 5331;
const API_PORT = 3331;
const platformDir = mkdtempSync(path.join(tmpdir(), "mezan-guide-"));

export default defineConfig({
  testDir: "./docs/user-guide/tools",
  testMatch: /.*\.capture\.ts/,
  fullyParallel: false,
  workers: 1,
  retries: 0,
  timeout: 600_000,
  reporter: [["list"]],
  outputDir: "e2e-results/guide",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: `http://127.0.0.1:${PORT}`,
    viewport: { width: 1440, height: 900 },
    locale: "ar-EG",
  },
  webServer: [
    {
      command: `pnpm exec tsx apps/server/src/index.ts`,
      url: `http://127.0.0.1:${API_PORT}/healthz`,
      reuseExistingServer: true,
      timeout: 180_000,
      env: {
        PORT: String(API_PORT),
        MEZAN_DB: ":memory:",
        MEZAN_SEED_DEMO: "1",
        MEZAN_PLATFORM_DIR: platformDir,
        MEZAN_PLATFORM_OWNER_EMAIL: PLATFORM_OWNER_EMAIL,
        MEZAN_PLATFORM_OWNER_PASSWORD: PLATFORM_OWNER_PASSWORD,
        ...E2E_REQUEST_CAPS,
      },
    },
    {
      command: `cd apps/web && pnpm exec vite --port ${PORT} --strictPort --host 127.0.0.1`,
      url: `http://127.0.0.1:${PORT}`,
      reuseExistingServer: true,
      timeout: 180_000,
      env: { MEZAN_API_URL: `http://127.0.0.1:${API_PORT}` },
    },
  ],
});
