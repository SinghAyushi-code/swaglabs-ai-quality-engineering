import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

/**
 * specs/access-control.spec.ts — US-005 "Protect store pages from
 * unauthenticated access" (TC-005-01 to TC-005-06).
 *
 * Each test visits one store page's URL directly with page.goto(), with
 * no prior login, and asserts:
 *   1. The login page is shown (US-005 AC1) — checked by waiting for the
 *      URL to redirect back to '/', the login page's own route.
 *   2. The exact named-page "Epic sadface" error message is shown
 *      (US-005 AC2), via LoginPage.errorMessage, transcribed verbatim
 *      from TST-004.
 *
 * These tests deliberately do not use any auth fixture (fixtures/auth.fixture.ts)
 * and never call LoginPage.login() — they test the *absence* of
 * authentication, so page.goto() is used directly against the base
 * Playwright `test`, not the auth-fixture-extended one. TST-004 lists
 * "Test user: standard_user" for all 6 cases, but no login ever happens
 * in any of them; no username or password is read or needed here.
 *
 * Every Automated_Test starts in a fresh browser context by Playwright's
 * default (Requirement 3), so "no cookies/storage carried over from any
 * earlier test case" (TST-004's Given step) already holds without extra
 * setup in this file.
 */

test('TC-005-01 Products page redirects to login when not authenticated', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/inventory.html');

  await page.waitForURL('**/');
  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: You can only access '/inventory.html' when you are logged in.",
  );
});

test('TC-005-02 Product detail page redirects to login when not authenticated', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/inventory-item.html?id=4');

  await page.waitForURL('**/');
  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: You can only access '/inventory-item.html' when you are logged in.",
  );
});

test('TC-005-03 Cart page redirects to login when not authenticated', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/cart.html');

  await page.waitForURL('**/');
  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: You can only access '/cart.html' when you are logged in.",
  );
});

test('TC-005-04 Checkout information page redirects to login when not authenticated', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/checkout-step-one.html');

  await page.waitForURL('**/');
  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: You can only access '/checkout-step-one.html' when you are logged in.",
  );
});

test('TC-005-05 Checkout overview page redirects to login when not authenticated', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/checkout-step-two.html');

  await page.waitForURL('**/');
  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: You can only access '/checkout-step-two.html' when you are logged in.",
  );
});

test('TC-005-06 Checkout complete page redirects to login when not authenticated', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await page.goto('/checkout-complete.html');

  await page.waitForURL('**/');
  await expect(loginPage.errorMessage).toHaveText(
    "Epic sadface: You can only access '/checkout-complete.html' when you are logged in.",
  );
});
