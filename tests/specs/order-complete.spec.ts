import { expect } from '@playwright/test';
import { test } from '../fixtures/auth.fixture';
import { CartPage } from '../pages/CartPage';
import { CheckoutStepOnePage } from '../pages/CheckoutStepOnePage';
import { CheckoutStepTwoPage } from '../pages/CheckoutStepTwoPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { ProductsPage } from '../pages/ProductsPage';
import { expectUnlessFixed } from '../lib/expectedToFail';

/**
 * specs/order-complete.spec.ts — US-030, US-031 "Planned for Day 4" cases
 * only (task 13.2).
 *
 * Every test() title starts with its exact TST-004 ID, copied verbatim
 * from the TST-004 heading, per design.md's traceability convention.
 *
 * Each test pushes a 'special-test-user' annotation naming the TC's
 * "Test user" field, read by lib/tst004-reporter.ts.
 *
 * No hardcoded credentials: all logins go through the named auth fixtures
 * (fixtures/auth.fixture.ts), which read usernames/password via
 * requiredEnv(). Tests are independent of each other and of run order:
 * each starts from its own fresh fixture-provided context and adds only
 * the cart items it needs.
 *
 * TC-030-01's own TST-004 text is explicit that it covers only the
 * visible part of US-030 AC4 (Finish opens the complete page and empties
 * the cart) — whether exactly one order record is placed is untested,
 * since no order record is visible in the UI (CON-02). This spec makes
 * the same claim, no more.
 */

test.describe('US-030 Place my order and see confirmation', () => {
  test('TC-030-01 Finish opens the Checkout complete page with both confirmation messages', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');

    const cartPage = new CartPage(standardUserPage);
    await productsPage.openCart();
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '12345');
    await stepOne.continue_();

    await standardUserPage.waitForURL('**/checkout-step-two.html');
    const stepTwo = new CheckoutStepTwoPage(standardUserPage);
    const completePage = new CheckoutCompletePage(standardUserPage);

    // Then 4: the confirmation message was not shown before Finish was
    // selected on the overview.
    await expect(completePage.completeHeader).not.toBeVisible();

    await stepTwo.finish();

    // Then 1, 2, 3: the complete page opens with both messages.
    await standardUserPage.waitForURL('**/checkout-complete.html');
    await expect(completePage.completeHeader).toHaveText('Thank you for your order!');
    await expect(completePage.completeText).toHaveText(
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
    );

    // Then 5 (US-031 AC1): no cart badge, and the Cart page is empty.
    expect(await productsPage.cartBadgeCount()).toBe(0);
    await productsPage.openCart();
    const cartItems = await cartPage.items();
    expect(cartItems).toHaveLength(0);
  });

  test('TC-030-02 Finish does nothing for error_user, so no order can be placed', async ({
    errorUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'error_user' });

    const productsPage = new ProductsPage(errorUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');

    const cartPage = new CartPage(errorUserPage);
    await productsPage.openCart();
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(errorUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '12345');
    await stepOne.continue_();

    await errorUserPage.waitForURL('**/checkout-step-two.html');
    const stepTwo = new CheckoutStepTwoPage(errorUserPage);

    await expectUnlessFixed(
      testInfo,
      {
        defId: 'DEF-015',
        observedBehaviour: 'Finish does nothing',
      },
      async () => {
        await stepTwo.finish();
        await errorUserPage.waitForURL('**/checkout-complete.html', { timeout: 5000 });
      },
      // Phrased to match DEF-015's observed-behaviour wording rather than
      // a raw URL, which shares no significant tokens with that narrative
      // text.
      async () => (/checkout-step-two\.html$/.test(errorUserPage.url())
        ? 'Finish does nothing'
        : `Finish navigated to ${errorUserPage.url()}`),
    );
  });
});

test.describe('US-031 Empty my cart after ordering', () => {
  test('TC-031-01 Every product shows Add to cart after the order is confirmed', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');
    await productsPage.addToCart('Sauce Labs Bike Light');

    const cartPage = new CartPage(standardUserPage);
    await productsPage.openCart();
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '12345');
    await stepOne.continue_();

    await standardUserPage.waitForURL('**/checkout-step-two.html');
    const stepTwo = new CheckoutStepTwoPage(standardUserPage);
    await stepTwo.finish();
    await standardUserPage.waitForURL('**/checkout-complete.html');

    await productsPage.goto();

    // Every product on the Products page shows Add to cart (none still
    // say Remove), confirmed via the same data-test-prefix pattern
    // addToCart()/removeFromCart() already use on this page.
    const removeButtons = standardUserPage.locator('[data-test^="remove-"]');
    await expect(removeButtons).toHaveCount(0);
    const addToCartButtons = standardUserPage.locator('[data-test^="add-to-cart-"]');
    await expect(addToCartButtons).toHaveCount(6);
  });
});
