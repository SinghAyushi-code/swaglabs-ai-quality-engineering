import { test, expect } from '@playwright/test';

/**
 * _context-isolation.smoke.spec.ts
 *
 * Verifies Requirement 3 (fresh browser context per Automated_Test):
 * Playwright Test creates a new, isolated BrowserContext for every test(),
 * so no cookies, localStorage, or sessionStorage carry over between tests.
 * This is the one deliberate exception to "don't write a redundant test
 * for a framework default" (see design.md, "Fresh context enforcement") —
 * it exists because AI-011 (Day 1 incident: leftover state broke logins)
 * is the whole reason Requirement 3 exists, so the property is checked,
 * not assumed.
 *
 * This file verifies framework behaviour, not a single TST-004 test case,
 * so test titles are descriptive and do not carry a TC- prefix (per this
 * task's own guidance).
 *
 * The two tests below are intentionally independent (no shared state, no
 * test.describe.serial, no assumption about execution order). Each test
 * navigates and checks its own starting condition from scratch, so the
 * isolation property holds regardless of which test runs first, or
 * whether they run in parallel workers (Requirement 3.1, 3.3).
 */

const MARKER_COOKIE_NAME = '__isolation_test_marker_cookie';
const MARKER_COOKIE_VALUE = 'leaked-if-you-see-this';
const MARKER_STORAGE_KEY = '__isolation_test_marker_storage';
const MARKER_STORAGE_VALUE = 'leaked-if-you-see-this';

test('context isolation: a cookie and localStorage value set in one test do not leak into another', async ({
  page,
  context,
}) => {
  await page.goto('/');

  // Every fresh context should start with no leftover marker from a
  // previous test. If this ever fails, state is carrying over into new
  // contexts and the isolation property is already broken before this
  // test adds anything.
  const storageValueBeforeSet = await page.evaluate(
    // The project's tsconfig has no "dom" lib (test code targets Node),
    // so browser globals like `localStorage` are reached via `globalThis`
    // with a loose cast rather than widening the shared tsconfig for one
    // spec file. This callback itself executes in the browser context.
    (key) => (globalThis as any).localStorage.getItem(key),
    MARKER_STORAGE_KEY,
  );
  expect(storageValueBeforeSet).toBeNull();

  await context.addCookies([
    {
      name: MARKER_COOKIE_NAME,
      value: MARKER_COOKIE_VALUE,
      url: 'https://www.saucedemo.com',
    },
  ]);
  await page.evaluate(
    ({ key, value }) => (globalThis as any).localStorage.setItem(key, value),
    { key: MARKER_STORAGE_KEY, value: MARKER_STORAGE_VALUE },
  );

  const cookies = await context.cookies();
  const marker = cookies.find((cookie) => cookie.name === MARKER_COOKIE_NAME);
  expect(marker?.value).toBe(MARKER_COOKIE_VALUE);

  const storageValueAfterSet = await page.evaluate(
    (key) => (globalThis as any).localStorage.getItem(key),
    MARKER_STORAGE_KEY,
  );
  expect(storageValueAfterSet).toBe(MARKER_STORAGE_VALUE);
});

test('context isolation: no cookie or localStorage leaks between tests', async ({ page, context }) => {
  await page.goto('/');

  const cookies = await context.cookies();
  const leakedCookie = cookies.find((cookie) => cookie.name === MARKER_COOKIE_NAME);
  expect(leakedCookie).toBeUndefined();

  const leakedStorageValue = await page.evaluate(
    (key) => (globalThis as any).localStorage.getItem(key),
    MARKER_STORAGE_KEY,
  );
  expect(leakedStorageValue).toBeNull();
});
