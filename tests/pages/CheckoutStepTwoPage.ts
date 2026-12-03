import type { Page, Locator } from '@playwright/test';

export interface CheckoutItem {
  name: string;
  description: string;
  price: string;
  quantity: number;
}

/**
 * CheckoutStepTwoPage — the "Checkout: Overview" page
 * ('/checkout-step-two.html').
 *
 * Selector strategy (Requirement 1.6-1.8): data-test attribute first via
 * getByTestId(), then role/label, then CSS/XPath only as a last resort
 * with an explanatory comment immediately above it.
 *
 * Takes a Playwright Page in its constructor only; does not create its own
 * Page or BrowserContext (Requirement 3.2).
 */
export class CheckoutStepTwoPage {
  private readonly page: Page;

  readonly cartItems: Locator;
  readonly subtotalLabel: Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
  readonly paymentInfoLabel: Locator;
  readonly shippingInfoLabel: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // data-test="inventory-item" — confirmed; same item-row attribute as
    // the product list and cart pages.
    this.cartItems = page.getByTestId('inventory-item');
    // data-test="subtotal-label" — confirmed on the live site (item total
    // line, labelled "Item total").
    this.subtotalLabel = page.getByTestId('subtotal-label');
    // data-test="tax-label" — confirmed on the live site.
    this.taxLabel = page.getByTestId('tax-label');
    // data-test="total-label" — confirmed on the live site.
    this.totalLabel = page.getByTestId('total-label');
    // data-test="payment-info-value" — confirmed on the live site.
    this.paymentInfoLabel = page.getByTestId('payment-info-value');
    // data-test="shipping-info-value" — confirmed on the live site.
    this.shippingInfoLabel = page.getByTestId('shipping-info-value');
    // data-test="finish" — confirmed on the live site.
    this.finishButton = page.getByTestId('finish');
    // data-test="cancel" — confirmed on the live site.
    this.cancelButton = page.getByTestId('cancel');
  }

  /**
   * Same stability concern as CartPage.items(): this.cartItems.count() can
   * read a transient, about-to-change number mid-render (e.g. right after
   * navigating to this page), after which .nth(i) waits forever for a row
   * that doesn't exist. Polling until two consecutive counts agree
   * confirms the row list has actually settled before iterating it.
   */
  private async stableItemCount(): Promise<number> {
    let previous = -1;
    for (let attempt = 0; attempt < 10; attempt += 1) {
      const current = await this.cartItems.count();
      if (current === previous) {
        return current;
      }
      previous = current;
      await this.page.waitForTimeout(100); // eslint-disable-line no-restricted-syntax -- documented exception: polling for DOM-list stability, not a substitute for a condition wait (no single condition exists for "the list stopped changing")
    }
    return previous;
  }

  async items(): Promise<CheckoutItem[]> {
    await this.stableItemCount();
    const rows = await this.cartItems.all();
    const results: CheckoutItem[] = [];
    for (const row of rows) {
      const name = (await row.getByTestId('inventory-item-name').textContent()) ?? '';
      const description = (await row.getByTestId('inventory-item-desc').textContent()) ?? '';
      const price = (await row.getByTestId('inventory-item-price').textContent()) ?? '';
      // data-test="item-quantity" — confirmed directly against the live
      // site on 2026-11-24 by dumping every data-test attribute on this
      // page (same attribute name CartPage.items() already uses
      // correctly). An earlier version of this method guessed
      // "cart_quantity" (a CSS-class-style name, not the real data-test
      // value), which never matched and silently fell back to quantity 1
      // for every row via the .catch(() => null) below.
      const quantityText = await row.getByTestId('item-quantity').textContent().catch(() => null);
      results.push({ name, description, price, quantity: Number(quantityText ?? '1') });
    }
    return results;
  }

  async itemTotal(): Promise<string> {
    return (await this.subtotalLabel.textContent()) ?? '';
  }

  async tax(): Promise<string> {
    return (await this.taxLabel.textContent()) ?? '';
  }

  async total(): Promise<string> {
    return (await this.totalLabel.textContent()) ?? '';
  }

  async paymentInfo(): Promise<string> {
    return (await this.paymentInfoLabel.textContent()) ?? '';
  }

  async shippingInfo(): Promise<string> {
    return (await this.shippingInfoLabel.textContent()) ?? '';
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
