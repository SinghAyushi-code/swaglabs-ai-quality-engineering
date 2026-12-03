import { expect } from '@playwright/test';
import { test } from '../fixtures/auth.fixture';
import { preloadCart } from '../fixtures/cart.fixture';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutStepOnePage } from '../pages/CheckoutStepOnePage';
import { CheckoutStepTwoPage } from '../pages/CheckoutStepTwoPage';
import { REFERENCE_CATALOGUE } from '../data/reference-catalogue';
import { computeCartTotals, formatCents } from '../lib/money';

/**
 * specs/cart-totals.spec.ts — US-027 structural cases TC-027-02 to
 * TC-027-05 (task 15.1). TC-027-01 is excluded: TST-004 marks it
 * "Manual" (see design.md's 5-Manual list).
 *
 * All 4 cases share the same Given: standard_user with Sauce Labs Bike
 * Light ($9.99) and Sauce Labs Onesie ($7.99) in the cart. Expected
 * values are computed from REFERENCE_CATALOGUE via lib/money.ts
 * (Requirement 6.3: never by reading the page under test, never a
 * recomputed literal), not the dollar figures written in TST-004's prose
 * (which are themselves derived from the same catalogue, so this is the
 * same values, computed rather than copied as a literal).
 *
 * Every test() title starts with its exact TST-004 ID, copied verbatim
 * from the TST-004 heading, per design.md's traceability convention.
 *
 * No hardcoded credentials: login goes through the standardUserPage auth
 * fixture, which reads the username/password via requiredEnv().
 */

const BIKE_LIGHT = REFERENCE_CATALOGUE.find((p) => p.name === 'Sauce Labs Bike Light')!;
const ONESIE = REFERENCE_CATALOGUE.find((p) => p.name === 'Sauce Labs Onesie')!;
const EXPECTED = computeCartTotals([BIKE_LIGHT, ONESIE]);

test.describe('US-027 See an accurate order total', () => {
  test('TC-027-02 Item total equals the sum of the shown item prices', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    await preloadCart(standardUserPage, ['Sauce Labs Bike Light', 'Sauce Labs Onesie']);

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.openCart();
    const cartPage = new CartPage(standardUserPage);
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '12345');
    await stepOne.continue_();

    await standardUserPage.waitForURL('**/checkout-step-two.html');
    const stepTwo = new CheckoutStepTwoPage(standardUserPage);

    expect(await stepTwo.itemTotal()).toBe(`Item total: ${formatCents(EXPECTED.itemTotalCents)}`);
  });

  test('TC-027-03 Tax equals 8% of the item total, rounded to 2 decimal places', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    await preloadCart(standardUserPage, ['Sauce Labs Bike Light', 'Sauce Labs Onesie']);

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.openCart();
    const cartPage = new CartPage(standardUserPage);
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '12345');
    await stepOne.continue_();

    await standardUserPage.waitForURL('**/checkout-step-two.html');
    const stepTwo = new CheckoutStepTwoPage(standardUserPage);

    expect(await stepTwo.tax()).toBe(`Tax: ${formatCents(EXPECTED.taxCents)}`);
  });

  test('TC-027-04 Total equals item total plus tax', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    await preloadCart(standardUserPage, ['Sauce Labs Bike Light', 'Sauce Labs Onesie']);

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.openCart();
    const cartPage = new CartPage(standardUserPage);
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '12345');
    await stepOne.continue_();

    await standardUserPage.waitForURL('**/checkout-step-two.html');
    const stepTwo = new CheckoutStepTwoPage(standardUserPage);

    expect(await stepTwo.total()).toBe(`Total: ${formatCents(EXPECTED.totalCents)}`);
  });

  test('TC-027-05 Item total, tax and total are each shown with exactly 2 decimal places', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    await preloadCart(standardUserPage, ['Sauce Labs Bike Light', 'Sauce Labs Onesie']);

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.openCart();
    const cartPage = new CartPage(standardUserPage);
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '12345');
    await stepOne.continue_();

    await standardUserPage.waitForURL('**/checkout-step-two.html');
    const stepTwo = new CheckoutStepTwoPage(standardUserPage);

    const twoDecimalPlaces = /\$\d+\.\d{2}$/;
    expect(await stepTwo.itemTotal()).toMatch(twoDecimalPlaces);
    expect(await stepTwo.tax()).toMatch(twoDecimalPlaces);
    expect(await stepTwo.total()).toMatch(twoDecimalPlaces);
  });
});
