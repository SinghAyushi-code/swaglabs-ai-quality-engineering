import { test, expect } from '../fixtures/auth.fixture';
import { CartPage } from '../pages/CartPage';
import { CheckoutStepOnePage } from '../pages/CheckoutStepOnePage';
import { CheckoutStepTwoPage } from '../pages/CheckoutStepTwoPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { ProductsPage } from '../pages/ProductsPage';
import { expectUnlessFixed } from '../lib/expectedToFail';

/**
 * specs/checkout.spec.ts — US-022, US-023, US-026, US-028, US-034
 * "Planned for Day 4" cases only, per design.md's spec-file grouping.
 *
 * US-022 AC3 ("the details I entered are not changed or lost when I
 * continue") has no test case in TST-004 at all (DEC-013: not testable in
 * MVP 1, no page shows the entered details again, CON-02). It is listed in
 * TST-004 §6 as a Not_Testable_AC, outside this spec's scope, so there is
 * deliberately no Automated_Test for it here.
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
 */

test.describe('US-022 Enter my checkout details', () => {
  test('TC-022-01 The Checkout information page asks for first name, last name and postal code', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');

    const cartPage = new CartPage(standardUserPage);
    await productsPage.openCart();
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await expect(stepOne.firstNameInput).toBeVisible();
    await expect(stepOne.lastNameInput).toBeVisible();
    await expect(stepOne.postalCodeInput).toBeVisible();
  });

  test('TC-022-02 Completing all 3 fields and selecting Continue opens the Checkout overview page', async ({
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
    await expect(stepTwo.finishButton).toBeVisible();
  });

  test('TC-022-03 The first name field accepts only the text typed into it', async ({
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

    await expect(stepOne.firstNameInput).toHaveValue('Ayushi');
  });

  test('TC-022-04 The last name field accepts only the text typed into it', async ({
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

    await expect(stepOne.lastNameInput).toHaveValue('Singh');
  });

  test('TC-022-05 The postal code field accepts only the text typed into it', async ({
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

    await expect(stepOne.postalCodeInput).toHaveValue('12345');
  });

  test('TC-022-06 A spaces-only field is treated as empty, showing the US-023 message', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');

    const cartPage = new CartPage(standardUserPage);
    await productsPage.openCart();
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('   ', 'Singh', '12345');
    await stepOne.continue_();

    await expectUnlessFixed(
      testInfo,
      {
        defId: 'DEF-002',
        observedBehaviour:
          'A spaces-only field is accepted and the customer proceeds to the Checkout overview page',
      },
      async () => {
        await expect(stepOne.firstNameInput).toBeVisible();
        await expect(stepOne.errorMessage).toHaveText('Error: First Name is required');
      },
      // Phrased to match DEF-002's observed-behaviour wording rather than
      // a raw URL, which shares no significant tokens with that narrative
      // text.
      async () => (/checkout-step-two\.html$/.test(standardUserPage.url())
        ? 'the spaces-only field is accepted and the customer proceeds to the Checkout overview page'
        : `the spaces-only field was rejected (landed on ${standardUserPage.url()})`),
    );
  });

  test('TC-022-07 problem_user: a last name typed into the first name field blocks Continue', async ({
    problemUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'problem_user' });

    const productsPage = new ProductsPage(problemUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');

    const cartPage = new CartPage(problemUserPage);
    await productsPage.openCart();
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(problemUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '12345');
    await stepOne.continue_();

    await expectUnlessFixed(
      testInfo,
      {
        defId: 'DEF-013',
        observedBehaviour:
          'The text typed into the last name field appears in the first name field instead, so the last name field is left empty and Continue is blocked with "Error: Last Name is required"',
      },
      async () => {
        await expect(stepOne.firstNameInput).toHaveValue('Ayushi');
        await expect(stepOne.lastNameInput).toHaveValue('Singh');
        await problemUserPage.waitForURL('**/checkout-step-two.html');
      },
      // Phrased to match DEF-013's observed-behaviour wording rather than
      // a raw "firstValue | lastValue | errorText" dump, which shares
      // almost no significant tokens with that narrative text.
      async () => {
        const firstNameValue = await stepOne.firstNameInput.inputValue();
        const lastNameValue = await stepOne.lastNameInput.inputValue();
        const errorText = await stepOne.fieldErrorMessage().catch(() => '');
        return lastNameValue === ''
          ? `the text typed into the last name field (${firstNameValue}) appears in the first name field instead, so the last name field is left empty and Continue is blocked with "${errorText}"`
          : `first name field: ${firstNameValue}; last name field: ${lastNameValue}`;
      },
    );
  });
});

test.describe('US-023 Be told which checkout field is missing', () => {
  test('TC-023-01 An empty first name shows the first name message', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');

    const cartPage = new CartPage(standardUserPage);
    await productsPage.openCart();
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('', 'Singh', '12345');
    await stepOne.continue_();

    await expect(stepOne.firstNameInput).toBeVisible();
    await expect(stepOne.errorMessage).toHaveText('Error: First Name is required');
  });

  test('TC-023-02 An empty last name, with first name complete, shows the last name message', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');

    const cartPage = new CartPage(standardUserPage);
    await productsPage.openCart();
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', '', '12345');
    await stepOne.continue_();

    await expect(stepOne.lastNameInput).toBeVisible();
    await expect(stepOne.errorMessage).toHaveText('Error: Last Name is required');
  });

  test('TC-023-03 An empty postal code, with first and last name complete, shows the postal code message', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');

    const cartPage = new CartPage(standardUserPage);
    await productsPage.openCart();
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '');
    await stepOne.continue_();

    await expect(stepOne.postalCodeInput).toBeVisible();
    await expect(stepOne.errorMessage).toHaveText('Error: Postal Code is required');
  });

  test('TC-023-04 Text already entered in other fields is kept when a message is shown', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');

    const cartPage = new CartPage(standardUserPage);
    await productsPage.openCart();
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '');
    await stepOne.continue_();

    await expect(stepOne.errorMessage).toHaveText('Error: Postal Code is required');
    await expect(stepOne.firstNameInput).toHaveValue('Ayushi');
    await expect(stepOne.lastNameInput).toHaveValue('Singh');
  });

  test('TC-023-05 error_user: Continue proceeds without a last name', async ({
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

    await expectUnlessFixed(
      testInfo,
      {
        defId: 'DEF-014',
        observedBehaviour:
          'The last name field cannot be typed into, but Continue is accepted and the Checkout overview page opens without a last name having been entered',
      },
      async () => {
        await expect(stepOne.errorMessage).toHaveText('Error: Last Name is required');
      },
      // Phrased to match DEF-014's observed-behaviour wording rather than
      // a raw URL, which shares no significant tokens with that narrative
      // text.
      async () => (/checkout-step-two\.html$/.test(errorUserPage.url())
        ? 'Continue is accepted and the Checkout overview page opens without a last name having been entered'
        : `Continue was not accepted (landed on ${errorUserPage.url()})`),
    );
  });
});

test.describe('US-026 Review my order before buying', () => {
  test('TC-026-01 The Checkout overview lists every cart item with quantity, name, description and price', async ({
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
    const items = await stepTwo.items();

    const backpack = items.find((item) => item.name === 'Sauce Labs Backpack');
    const bikeLight = items.find((item) => item.name === 'Sauce Labs Bike Light');

    expect(backpack).toBeDefined();
    expect(backpack?.quantity).toBe(1);
    expect(backpack?.description.length).toBeGreaterThan(0);
    expect(backpack?.price).toBe('$29.99');

    expect(bikeLight).toBeDefined();
    expect(bikeLight?.quantity).toBe(1);
    expect(bikeLight?.description.length).toBeGreaterThan(0);
    expect(bikeLight?.price).toBe('$9.99');
  });

  test('TC-026-02 The items and prices on the Checkout overview match the Cart page exactly', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');
    await productsPage.addToCart('Sauce Labs Bike Light');

    const cartPage = new CartPage(standardUserPage);
    await productsPage.openCart();
    const cartItems = await cartPage.items();

    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '12345');
    await stepOne.continue_();

    await standardUserPage.waitForURL('**/checkout-step-two.html');
    const stepTwo = new CheckoutStepTwoPage(standardUserPage);
    const overviewItems = await stepTwo.items();

    const sortByName = <T extends { name: string }>(items: T[]) =>
      [...items].sort((a, b) => a.name.localeCompare(b.name));

    expect(sortByName(overviewItems)).toEqual(sortByName(cartItems));
  });
});

test.describe('US-028 See how I will pay and how my order will be delivered', () => {
  test('TC-028-01 The Checkout overview shows payment information and shipping information before Finish', async ({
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
    const paymentInfo = await stepTwo.paymentInfo();
    const shippingInfo = await stepTwo.shippingInfo();

    expect(paymentInfo.length).toBeGreaterThan(0);
    expect(shippingInfo.length).toBeGreaterThan(0);
  });
});

test.describe('US-034 Checkout steps happen in order', () => {
  test('TC-034-01 Opening the Checkout overview address directly, before valid details are submitted, sends the customer to the Checkout information page', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');

    // Direct URL navigation to the Checkout overview address, bypassing
    // the Cart/Checkout-information steps entirely. This is testing the
    // store's own routing/guard behaviour on direct address entry, not an
    // action any page object exposes, so a plain page.goto() is used
    // rather than inventing a page-object method for "visit someone
    // else's address directly".
    //
    // DEF-022 (logged 2026-11-24, severity Critical per DEC-024): the live
    // site does not redirect here — confirmed both by this test and
    // independently by hand-driving a real browser to the same URL.
    // Related to DEF-004 (same family: a checkout step reachable out of
    // order) but a different page, so not already covered by it. Per the
    // testing-standards steering rule, the test is not weakened to match
    // the site; it stays wrapped so the known gap is visibly recorded
    // rather than silently passing or silently failing.
    await expectUnlessFixed(
      testInfo,
      {
        defId: 'DEF-022',
        observedBehaviour:
          'The Checkout overview page opens directly with no redirect back to the Checkout information page',
      },
      async () => {
        await standardUserPage.goto('/checkout-step-two.html');
        await expect(standardUserPage).toHaveURL(/checkout-step-one\.html$/);
        const stepOne = new CheckoutStepOnePage(standardUserPage);
        await expect(stepOne.firstNameInput).toBeVisible();
      },
      async () => (/checkout-step-two\.html$/.test(standardUserPage.url())
        ? 'the Checkout overview page opens directly with no redirect back to the Checkout information page'
        : `redirected to ${standardUserPage.url()}`),
    );
  });

  test('TC-034-02 Opening the Checkout complete address directly, before Finish is selected, shows no confirmation and leaves the cart unchanged', async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.addToCart('Sauce Labs Backpack');
    await productsPage.addToCart('Sauce Labs Bike Light');

    const cartPage = new CartPage(standardUserPage);
    await productsPage.openCart();
    const cartItemsBefore = await cartPage.items();
    const badgeCountBefore = cartItemsBefore.length;

    await expectUnlessFixed(
      testInfo,
      {
        defId: 'DEF-004',
        observedBehaviour:
          'The Checkout complete page shows "Thank you for your order!" and the cart items stay in the cart',
      },
      async () => {
        // Direct URL navigation to the Checkout complete address, before
        // Finish has ever been selected — again, this exercises the
        // store's routing guard directly rather than a page-object action.
        await standardUserPage.goto('/checkout-complete.html');

        const completePage = new CheckoutCompletePage(standardUserPage);
        await expect(completePage.completeHeader).not.toBeVisible();

        await productsPage.openCart();
        const cartItemsAfter = await cartPage.items();
        expect(cartItemsAfter.length).toBe(badgeCountBefore);
      },
      async () => {
        const completePage = new CheckoutCompletePage(standardUserPage);
        const message = await completePage.thankYouMessage().catch(() => '');
        const cartItemsNow = await cartPage.items().catch(() => []);
        const cartUnchanged = cartItemsNow.length === badgeCountBefore;
        // Phrased to match DEF-004's observed-behaviour wording (both the
        // confirmation message AND the cart-preserved fact) rather than a
        // raw url+message dump, which was missing the cart-preservation
        // signal entirely and under-matching on the message alone.
        return message.includes('Thank you for your order')
          ? `the Checkout complete page shows "${message}" and the cart items stay in the cart (${cartUnchanged})`
          : `no confirmation shown (message="${message}")`;
      },
    );
  });

  test('TC-034-03 The order confirmation message appears only after Finish is selected on the overview', async ({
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

    await expect(completePage.completeHeader).not.toBeVisible();

    await stepTwo.finish();

    await standardUserPage.waitForURL('**/checkout-complete.html');
    await expect(completePage.completeHeader).toBeVisible();
    await expect(completePage.completeHeader).toHaveText('Thank you for your order!');
  });
});
