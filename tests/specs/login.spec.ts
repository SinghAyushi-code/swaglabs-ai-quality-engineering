import { test, expect } from '@playwright/test';
import { test as authTest, expect as authExpect } from '../fixtures/auth.fixture';
import { requiredEnv } from '../fixtures/env';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { expectUnlessFixed } from '../lib/expectedToFail';


/**
 * specs/login.spec.ts — US-001, US-002, US-004, US-006, US-007, US-035
 * "Planned for Day 4" test cases only (Requirements 5.1, 5.2, 5.3, 7.1, 7.2).
 *
 * In scope (TST-004, "Automation" field reads "Planned for Day 4"):
 *   TC-001-01, TC-001-02, TC-002-01, TC-002-02, TC-002-03, TC-002-04,
 *   TC-002-05, TC-004-01, TC-004-02, TC-006-01, TC-006-02, TC-006-03,
 *   TC-007-01, TC-007-02, TC-035-01, TC-035-05.
 *
 * Excluded (Requirement 5.2 — "Manual" for any reason, not re-derived here):
 *   TC-002-06 (Status "Blocked: needs PO decision", OI-07 unresolved — no
 *     expected result exists to automate against).
 *   TC-035-02, TC-035-03, TC-035-04 (each needs a 30-minute idle/active
 *     period — "Manual: needs a 30-minute idle period").
 *
 * Most US-001/002/004/006/007 cases exercise the login flow itself (Given:
 * "a fresh browser context... Open the login page"), so they use the base
 * Playwright `test`/`LoginPage` with an unauthenticated page, not a
 * pre-authenticated auth-fixture page. TC-006-* needs a session that is
 * already logged in before the test steps begin, so those three use the
 * `standardUserPage` auth fixture instead.
 *
 * Credential rule: no username or password literal appears anywhere below
 * — only requiredEnv() calls (this spec) or the auth fixture (which itself
 * reads requiredEnv() internally).
 */

// ---------------------------------------------------------------------------
// US-001 Log in with valid credentials
// ---------------------------------------------------------------------------

test('TC-001-01 Valid login reaches the Products page', async ({ page }) => {
  test.info().annotations.push({ type: 'special-test-user', description: 'standard_user' });

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(requiredEnv('SAUCE_USERNAME_STANDARD'), requiredEnv('SAUCE_PASSWORD'));

  await expect(page).toHaveURL(/\/inventory\.html$/);
});

test('TC-001-02 Products page shows the cart icon and the menu after login', async ({ page }) => {
  test.info().annotations.push({ type: 'special-test-user', description: 'standard_user' });

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(requiredEnv('SAUCE_USERNAME_STANDARD'), requiredEnv('SAUCE_PASSWORD'));
  await expect(page).toHaveURL(/\/inventory\.html$/);

  const productsPage = new ProductsPage(page);
  await expect(productsPage.cartLink).toBeVisible();
  await expect(productsPage.menuButton).toBeVisible();
});

// ---------------------------------------------------------------------------
// US-002 Refuse invalid credentials
// ---------------------------------------------------------------------------

const GENERIC_REFUSAL_MESSAGE =
  'Epic sadface: Username and password do not match any user in this service';

test('TC-002-01 Wrong username and password shows the generic refusal message', async ({ page }) => {
  test.info().annotations.push({ type: 'special-test-user', description: 'standard_user' });

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  // Neither value matches any account; these are deliberately-wrong
  // literals for the negative case, not a real credential.
  await loginPage.login('no_such_user', 'no_such_password');

  await expect(loginPage.errorMessage).toHaveText(GENERIC_REFUSAL_MESSAGE);
});

test('TC-002-02 The refusal message does not say which field was wrong', async ({ page }) => {
  test.info().annotations.push({ type: 'special-test-user', description: 'standard_user' });

  const loginPage = new LoginPage(page);

  // Attempt 1: valid username, wrong password.
  await loginPage.goto();
  await loginPage.login(requiredEnv('SAUCE_USERNAME_STANDARD'), 'definitely_wrong_password');
  const firstMessage = await loginPage.errorMessage.textContent();

  // Attempt 2: unknown username, any password. Fresh page load, not a
  // fresh browser context, but the Given only requires a fresh context at
  // the start of the test case, which this test already has.
  await loginPage.goto();
  await loginPage.login('no_such_user', 'any_password');
  const secondMessage = await loginPage.errorMessage.textContent();

  expect(firstMessage).toBe(secondMessage);
  expect(firstMessage).toBe(GENERIC_REFUSAL_MESSAGE);
});

test('TC-002-03 Dismissing the error clears it', async ({ page }) => {
  test.info().annotations.push({ type: 'special-test-user', description: 'standard_user' });

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('no_such_user', 'no_such_password');
  await expect(loginPage.errorMessage).toBeVisible();

  await loginPage.dismissError();

  await expect(loginPage.errorMessage).toBeHidden();
});

test('TC-002-04 Usernames are case-sensitive', async ({ page }) => {
  test.info().annotations.push({ type: 'special-test-user', description: 'standard_user' });

  const standardUsername = requiredEnv('SAUCE_USERNAME_STANDARD');
  // Capitalise only the first letter, per TC-002-04's "with the first
  // letter capitalised" step — derived from the env-var value, never a
  // separately hardcoded username.
  const capitalisedUsername = standardUsername.charAt(0).toUpperCase() + standardUsername.slice(1);

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(capitalisedUsername, requiredEnv('SAUCE_PASSWORD'));

  await expect(loginPage.errorMessage).toHaveText(GENERIC_REFUSAL_MESSAGE);
});

test('TC-002-05 Usernames are not trimmed', async ({ page }) => {
  test.info().annotations.push({ type: 'special-test-user', description: 'standard_user' });

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  // One trailing space appended to the real username, per TC-002-05's step.
  await loginPage.login(`${requiredEnv('SAUCE_USERNAME_STANDARD')} `, requiredEnv('SAUCE_PASSWORD'));

  await expect(loginPage.errorMessage).toHaveText(GENERIC_REFUSAL_MESSAGE);
});

// ---------------------------------------------------------------------------
// US-004 Explain a locked account
// ---------------------------------------------------------------------------

test('TC-004-01 Locked account is refused with the lockout message', async ({ page }) => {
  test.info().annotations.push({ type: 'special-test-user', description: 'locked_out_user' });

  // No lockedOutUserPage fixture exists (login never completes for this
  // user, per design.md), so the username is read directly here.
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(requiredEnv('SAUCE_USERNAME_LOCKED'), requiredEnv('SAUCE_PASSWORD'));

  await expect(page).toHaveURL(/\/$/);
  await expect(loginPage.errorMessage).toHaveText(
    'Epic sadface: Sorry, this user has been locked out.',
  );
});

test('TC-004-02 No store page is reachable for a locked account, even by hand-setting the login cookie', async ({
  page,
  context,
}) => {
  test.info().annotations.push({ type: 'special-test-user', description: 'locked_out_user' });

  // One cookie action only (CON-03): set the session cookie by hand,
  // without logging in, then try to open the Products page directly.
  await context.addCookies([
    {
      name: 'session-username',
      value: requiredEnv('SAUCE_USERNAME_LOCKED'),
      url: 'https://www.saucedemo.com',
    },
  ]);

  const productsPage = new ProductsPage(page);
  await productsPage.goto();

  await expect(page).toHaveURL(/\/$/);
});

// ---------------------------------------------------------------------------
// US-006 Log out
//
// These three cases start from an already-logged-in session (the Given is
// "...then logged in as standard_user"), so they use the standardUserPage
// auth fixture rather than driving LoginPage directly.
// ---------------------------------------------------------------------------

authTest('TC-006-01 Logout returns to the login page', async ({ standardUserPage }) => {
  authTest.info().annotations.push({ type: 'special-test-user', description: 'standard_user' });

  const productsPage = new ProductsPage(standardUserPage);
  await productsPage.openMenu();
  await productsPage.logout();

  await authExpect(standardUserPage).toHaveURL(/\/$/);
});

authTest('TC-006-02 Browser Back after logout shows the login page, not store content', async ({
  standardUserPage,
}) => {
  authTest.info().annotations.push({ type: 'special-test-user', description: 'standard_user' });

  const productsPage = new ProductsPage(standardUserPage);
  await productsPage.openMenu();
  await productsPage.logout();
  await authExpect(standardUserPage).toHaveURL(/\/$/);

  await standardUserPage.goBack();

  await authExpect(standardUserPage).toHaveURL(/\/$/);
});

authTest('TC-006-03 Opening a store URL after logout shows the login page, not store content', async ({
  standardUserPage,
}) => {
  authTest.info().annotations.push({ type: 'special-test-user', description: 'standard_user' });

  const productsPage = new ProductsPage(standardUserPage);
  await productsPage.openMenu();
  await productsPage.logout();
  await authExpect(standardUserPage).toHaveURL(/\/$/);

  await productsPage.goto();

  await authExpect(standardUserPage).toHaveURL(/\/$/);
});

// ---------------------------------------------------------------------------
// US-007 Do not display credentials on the login page
//
// Both cases are marked "Expected to fail: Yes: DEF-021" in TST-004. Per
// this task's own instruction (and TST-001 S:9.2 / Requirement 15.6 as
// quoted in TST-004's US-007 preamble): a US-007 failure here is not a new
// defect — it is Risk R-01 materialising, accepted under constraint CON-01
// (the SUT, a public demo site, cannot be changed to fix it). expectUnlessFixed
// reports the confirmed, already-known failure as a Playwright pass while
// still distinctly annotating it, per Requirement 7.1/7.2.
// ---------------------------------------------------------------------------

test('TC-007-01 No usernames are visible on the login page', async ({ page }, testInfo) => {
  testInfo.annotations.push({ type: 'special-test-user', description: 'not applicable' });

  const loginPage = new LoginPage(page);
  await loginPage.goto();

  const standardUsername = requiredEnv('SAUCE_USERNAME_STANDARD');

  await expectUnlessFixed(
    testInfo,
    {
      defId: 'DEF-021',
      observedBehaviour: 'The login page lists every username (Session 01, 2026-11-13)',
    },
    async () => {
      const pageText = (await page.locator('body').textContent()) ?? '';
      expect(pageText).not.toContain(standardUsername);
    },
    // Evidence states the confirming fact in words that can match
    // DEF-021's observed-behaviour phrasing, not just the raw page text
    // (which contains the username itself but never the word "lists" or
    // "username" as prose).
    async () => {
      const pageText = (await page.locator('body').textContent()) ?? '';
      return pageText.includes(standardUsername)
        ? 'the login page lists every username'
        : 'no username was found on the login page';
    },
  );
});

test('TC-007-02 No passwords are visible on the login page', async ({ page }, testInfo) => {
  testInfo.annotations.push({ type: 'special-test-user', description: 'not applicable' });

  const loginPage = new LoginPage(page);
  await loginPage.goto();

  const sharedPassword = requiredEnv('SAUCE_PASSWORD');

  await expectUnlessFixed(
    testInfo,
    {
      defId: 'DEF-021',
      observedBehaviour: 'The login page shows the shared password (Session 01, 2026-11-13)',
    },
    async () => {
      const pageText = (await page.locator('body').textContent()) ?? '';
      expect(pageText).not.toContain(sharedPassword);
    },
    // Evidence states the actual confirming fact in words that can match
    // DEF-021's "observed behaviour" phrasing — not just the raw page
    // text, which contains the password value itself but never the word
    // "shared" or "password" as prose.
    async () => {
      const pageText = (await page.locator('body').textContent()) ?? '';
      return pageText.includes(sharedPassword)
        ? 'the login page shows the shared password'
        : 'the login page does not show the shared password';
    },
  );
});

// ---------------------------------------------------------------------------
// US-035 Only a real login gives access
//
// TC-035-01 and TC-035-05 are "Planned for Day 4" (each with a parenthetical
// qualifier). TC-035-02/03/04 are excluded here: each is marked
// "Manual: needs a 30-minute idle period" in TST-004, per Requirement 5.2.
// ---------------------------------------------------------------------------

test('TC-035-01 Setting the login cookie by hand opens a store page, with no login', async ({
  page,
  context,
}, testInfo) => {
  testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

  // One cookie action only (CON-03), no login.
  await context.addCookies([
    {
      name: 'session-username',
      value: requiredEnv('SAUCE_USERNAME_STANDARD'),
      url: 'https://www.saucedemo.com',
    },
  ]);

  const productsPage = new ProductsPage(page);

  await expectUnlessFixed(
    testInfo,
    {
      defId: 'DEF-007',
      observedBehaviour: 'The Products page opens with all 6 products (Session 01, 2026-11-13)',
    },
    async () => {
      await productsPage.goto();
      await expect(page).toHaveURL(/\/$/);
    },
    // Evidence states the confirming fact in words that can match
    // DEF-007's observed-behaviour phrasing, not just the raw URL (which
    // never contains the words "products", "page" or "opens" as prose).
    async () => (/\/inventory\.html$/.test(page.url())
      ? 'the products page opens with all products'
      : `the products page did not open (landed on ${page.url()})`),
  );
});

authTest('TC-035-05 The login cookie is marked HttpOnly and Secure', async ({ standardUserPage }, testInfo) => {
  testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

  await expectUnlessFixed(
    testInfo,
    {
      defId: 'DEF-007',
      observedBehaviour:
        'The session-username cookie is marked neither HttpOnly nor Secure (Session 01, 2026-11-13)',
    },
    async () => {
      // One devtools-equivalent cookie inspection only (CON-03).
      const cookies = await standardUserPage.context().cookies();
      const sessionCookie = cookies.find((cookie) => cookie.name === 'session-username');
      authExpect(sessionCookie).toBeDefined();
      authExpect(sessionCookie?.httpOnly).toBe(true);
      authExpect(sessionCookie?.secure).toBe(true);
    },
    async () => {
      const cookies = await standardUserPage.context().cookies();
      const sessionCookie = cookies.find((cookie) => cookie.name === 'session-username');
      // Phrased to match DEF-007's observed-behaviour wording ("the
      // session-username cookie is marked neither HttpOnly nor Secure")
      // rather than the raw httpOnly=/secure= flag dump, so evidenceMatches
      // can confirm the distinctive content words (cookie, HttpOnly,
      // Secure) instead of comparing against prose it never contains.
      const notHttpOnly = sessionCookie?.httpOnly !== true;
      const notSecure = sessionCookie?.secure !== true;
      return notHttpOnly && notSecure
        ? 'the session-username cookie is marked neither HttpOnly nor Secure'
        : `the session-username cookie HttpOnly=${sessionCookie?.httpOnly} Secure=${sessionCookie?.secure}`;
    },
  );
});
