import { expect } from '@playwright/test';
import { test } from '../fixtures/auth.fixture';
import { preloadCart } from '../fixtures/cart.fixture';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutStepOnePage } from '../pages/CheckoutStepOnePage';
import { CheckoutStepTwoPage } from '../pages/CheckoutStepTwoPage';
import { CART_COMBINATIONS } from '../data/cart-combinations';
import { expectUnlessFixed } from '../lib/expectedToFail';

/**
 * specs/cart-totals.data.spec.ts — the 63 US-027 cart-combination rows
 * (TC-027-C01 to TC-027-C63), iterating CART_COMBINATIONS (task 15.2).
 *
 * Every row preloads its cart via preloadCart(), goes through checkout to
 * the overview page, and asserts the item total/tax/total in cents
 * against the row's expected values transcribed verbatim from TST-004 §3
 * (Requirement 5.4: no new expected results, no recomputation here).
 *
 * Only TC-027-C62 is wrapped in expectUnlessFixed (DEF-008); all other 62
 * rows run the plain assertion, matching CART_COMBINATIONS's own doc
 * comment that only C62 carries an expectedToFail field.
 *
 * Page labels are parsed from "Item total: $17.98" / "Tax: $1.44" /
 * "Total: $19.42" strings into integer cents before comparing, so the
 * comparison itself never introduces a floating-point step (Requirement
 * 6.3/5.4: comparing cents to cents, not dollars to dollars).
 *
 * KNOWN DISCREPANCY (found 2026-11-24, Ayushi decided: leave failing, do
 * not edit TST-004 or this file's data to match): running all 63 rows
 * against the live site shows DEF-008 (floating-point item-total display,
 * e.g. "$119.94999999999999") on 5 rows that TST-004/CART_COMBINATIONS do
 * NOT mark as expectedToFail — TC-027-C23, C29, C55, C59, C61 (only C62
 * is marked). These 5 tests are therefore expected to fail honestly,
 * documenting that TST-004's own cart-combination table undercounts
 * DEF-008's real scope. Per the testing-standards steering rule, this
 * spec is not edited to mask the mismatch; TST-004 itself is not edited
 * either (Requirement 10.2–10.3) since it hasn't had its real review
 * pass yet. See PROGRESS.md and AI-Usage-Log.md for the full record.
 */

/** Parses a "$17.98" (or "Item total: $17.98") style label into integer
 * cents. Splits on the decimal point and treats each side as whole
 * integers, rather than parsing as a float and multiplying by 100, so the
 * conversion itself cannot introduce a floating-point rounding error
 * (the same class of bug as DEF-008, just avoided in the test code). */
function parseDollarLabelToCents(label: string): number {
  const match = label.match(/\$(\d+)\.(\d{2})/);
  if (!match) {
    throw new Error(`Could not parse a dollar amount from label: "${label}"`);
  }
  const [, dollars, cents] = match;
  return Number(dollars) * 100 + Number(cents);
}

for (const row of CART_COMBINATIONS) {
  test(`${row.id} cart total for [${row.products.join(', ')}]`, async ({
    standardUserPage,
  }, testInfo) => {
    testInfo.annotations.push({ type: 'special-test-user', description: 'standard_user' });

    await preloadCart(standardUserPage, row.products);

    const productsPage = new ProductsPage(standardUserPage);
    await productsPage.openCart();
    const cartPage = new CartPage(standardUserPage);
    await cartPage.checkout();

    const stepOne = new CheckoutStepOnePage(standardUserPage);
    await stepOne.fillDetails('Ayushi', 'Singh', '12345');
    await stepOne.continue_();

    await standardUserPage.waitForURL('**/checkout-step-two.html');
    const stepTwo = new CheckoutStepTwoPage(standardUserPage);

    const assertion = async () => {
      const itemTotalCents = parseDollarLabelToCents(await stepTwo.itemTotal());
      const taxCents = parseDollarLabelToCents(await stepTwo.tax());
      const totalCents = parseDollarLabelToCents(await stepTwo.total());

      expect(itemTotalCents).toBe(row.expectedItemTotalCents);
      expect(taxCents).toBe(row.expectedTaxCents);
      expect(totalCents).toBe(row.expectedTotalCents);
    };

    if (row.expectedToFail) {
      await expectUnlessFixed(
        testInfo,
        row.expectedToFail,
        assertion,
        async () => {
          const itemTotalLabel = await stepTwo.itemTotal().catch(() => '');
          return `item total label: "${itemTotalLabel}"`;
        },
      );
    } else {
      await assertion();
    }
  });
}
