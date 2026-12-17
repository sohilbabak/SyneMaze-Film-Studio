import { defineConfig, devices } from "@playwright/test";

const PORT = process.env.PORT ?? "3000";
// E2E_PROD=1 runs against the production server (`pnpm build` first): no on-demand compiling,
// so the suite is not at the mercy of WebKit hydration waits on a busy machine.
const PROD = process.env.E2E_PROD === "1";

export default defineConfig({
  testDir: "./apps/web/e2e",
  fullyParallel: false,
  // One worker: the dev server compiles on demand and WebKit hydration waits time out under parallel load.
  workers: 1,
  // The dev server compiles a route on its first hit, which can outlast the 5 s default.
  expect: { timeout: 15_000 },
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  webServer: {
    command: PROD
      ? "pnpm --filter @synemaze/web start"
      : "pnpm --filter @synemaze/web dev",
    // next dev and next start both listen on PORT.
    env: { PORT },
    url: `http://localhost:${PORT}`,
    // A production run always starts its own server, so it can never test a dev server.
    reuseExistingServer: !PROD,
    timeout: 120_000,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["iPhone 13"] } },
  ],
});
