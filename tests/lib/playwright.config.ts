import { defineConfig } from '@playwright/test';

/**
 * lib/playwright.config.ts — minimal Playwright Test config for pure-logic
 * property/unit tests under tests/lib/ (e.g. money.property.spec.ts,
 * env.property.spec.ts, expectedToFail.property.spec.ts).
 *
 * These tests exercise plain TypeScript modules (no browser, no
 * Special_Test_User credentials), so this config intentionally does NOT
 * import fixtures/env.ts or require any SAUCE_* environment variable —
 * unlike the root tests/playwright.config.ts, which fails fast on missing
 * credentials because it drives real browser logins. Run with:
 *   npx playwright test --config lib/playwright.config.ts
 * (see package.json's "test:property" script).
 */
export default defineConfig({
  testDir: '.',
  testMatch: /.*\.property\.spec\.ts/,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [['list']],
});
