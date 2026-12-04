import { defineConfig, devices } from '@playwright/test';
import { requiredEnv, REQUIRED_ENV_VARS } from './fixtures/env';

// Requirement 2.3: fail fast if a required credential environment variable
// is missing, before any browser is launched. This module-level call runs
// when Playwright loads this config file, which happens before any worker
// process or browser is started.
REQUIRED_ENV_VARS.forEach(requiredEnv);

export default defineConfig({
  testDir: './specs',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  // Requirement 8.1 / 8.2: machine-readable (JSON) and human-readable (HTML)
  // reports for every Test_Run, both namespaced by RUN_ID (CI sets this to
  // the GitHub Actions run_id; local runs default to a timestamp) so no
  // run's report overwrites another's on disk (Requirement 8.5).
  //
  // A third, custom reporter (./lib/tst004-reporter.ts) classifies each
  // Automated_Test into the 5 outcome categories required by Requirement
  // 8.4 (pass / regression / expected-failure-confirmed /
  // expected-failure-not-reproduced / possible-new-defect) and writes
  // test-results/tst004-outcomes-<runId>.json plus a short HTML summary,
  // reading the same RUN_ID fallback pattern used below.
  reporter: [
    // 'list' prints each test's name and pass/fail status to the console
    // as it runs, plus the final "X passed, Y failed" summary line. Added
    // after discovering that CI's raw log showed almost no readable
    // output without it — the other 3 reporters write to files, not the
    // console, so a failing CI run gave no quick way to see what broke
    // without downloading the artifact first.
    ['list'],
    ['json', { outputFile: `test-results/run-${process.env.RUN_ID ?? Date.now()}.json` }],
    ['html', { outputFolder: `playwright-report/${process.env.RUN_ID ?? Date.now()}`, open: 'never' }],
    ['./lib/tst004-reporter.ts'],
  ],

  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'on-first-retry',
    // SauceDemo identifies elements with a `data-test` attribute (not
    // Playwright's default `data-testid`), so getByTestId() resolves
    // against that attribute (Requirement 1.6).
    testIdAttribute: 'data-test',
  },

  // Requirement 3: every Automated_Test must start in a fresh browser
  // context. Playwright Test already does this by default for every test
  // (and again on every retry) as long as two settings are left absent:
  //   - no global `storageState` here, which would pre-seed every context
  //     with shared cookies/local storage across tests;
  //   - no `testIsolation: false`, the one setting that turns per-test
  //     context isolation off.
  // Both are intentionally NOT set below. Do not add storageState or
  // testIsolation: false to this config — Requirement 3 (and the Day 1
  // AI-011 incident it exists to prevent) depends on Playwright's default
  // per-test context isolation staying in effect.

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 720 },
      },
    },
  ],
});
