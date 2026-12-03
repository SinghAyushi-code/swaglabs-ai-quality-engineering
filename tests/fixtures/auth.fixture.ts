import { test as base, type Page } from '@playwright/test';
import { requiredEnv } from './env';
import { LoginPage } from '../pages/LoginPage';

/**
 * auth.fixture.ts — per-Special_Test_User login fixtures (Requirement 6.1,
 * 6.5, 2.1, 2.2).
 *
 * One shared `loginAs()` factory, parameterized by username, exposed as 5
 * named fixtures via `test.extend()`. This avoids 5 near-duplicate fixture
 * bodies while still giving test files a closed, typo-proof set of named
 * fixtures to request (rather than a generic helper that would accept any
 * string and risk a hardcoded/typo'd username at the call site).
 *
 * `locked_out_user` deliberately has NO fixture here: login never completes
 * for that user (TC-004-01 asserts the login page stays shown), so there is
 * no "logged-in page" to hand back. Tests that need it call
 * `requiredEnv('SAUCE_USERNAME_LOCKED')` and `LoginPage.login()` directly.
 *
 * No credential value is ever written here — only env var *names*, read
 * through requiredEnv() from fixtures/env.ts.
 */

type AuthFixtures = {
  standardUserPage: Page;
  problemUserPage: Page;
  performanceGlitchUserPage: Page;
  errorUserPage: Page;
  visualUserPage: Page;
};

/**
 * Shared login factory: logs the given username in via LoginPage and lands
 * on the Products/inventory page, then hands the authenticated page to the
 * test via `use()`.
 */
async function loginAs(
  username: string,
  { page }: { page: Page },
  use: (p: Page) => Promise<void>,
): Promise<void> {
  const password = requiredEnv('SAUCE_PASSWORD');
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);
  // A successful login navigates to '/inventory.html'. Waiting on the URL
  // (not a fixed delay) follows the project's "wait for a condition" rule.
  await page.waitForURL('**/inventory.html');
  await use(page);
}

export const test = base.extend<AuthFixtures>({
  standardUserPage: async ({ page }, use) => {
    await loginAs(requiredEnv('SAUCE_USERNAME_STANDARD'), { page }, use);
  },
  problemUserPage: async ({ page }, use) => {
    await loginAs(requiredEnv('SAUCE_USERNAME_PROBLEM'), { page }, use);
  },
  performanceGlitchUserPage: async ({ page }, use) => {
    await loginAs(requiredEnv('SAUCE_USERNAME_PERF_GLITCH'), { page }, use);
  },
  errorUserPage: async ({ page }, use) => {
    await loginAs(requiredEnv('SAUCE_USERNAME_ERROR'), { page }, use);
  },
  visualUserPage: async ({ page }, use) => {
    await loginAs(requiredEnv('SAUCE_USERNAME_VISUAL'), { page }, use);
  },
});

export { expect } from '@playwright/test';
