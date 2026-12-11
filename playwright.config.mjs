// The demo's own tests: a real browser, real taps. `pnpm test:demo` builds the demo and runs them.
import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const port = Number(process.env.HITOTSU_TEST_PORT ?? 8551);
if (!Number.isInteger(port) || port < 8550 || port > 8574) {
  throw new Error("HITOTSU_TEST_PORT must be a port from 8550 to 8574");
}

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.demo.mjs",
  fullyParallel: true,
  forbidOnly: true,
  reporter: "list",
  use: {
    baseURL: `http://hitotsu.test:${port}`,
    reducedMotion: "reduce",
    locale: "en-US",
  },
  projects: [
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], ...phone } },
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    { name: "webkit-phone", use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true } },
  ],
});
