import type { Page, Locator } from '@playwright/test';

export interface CartItem {
  name: string;
  description: string;
  price: string;
  quantity: number;
}

/**
 * CartPage — the shopping cart page ('/cart.html').
 *
 * Selector strategy (Requirement 1.6-1.8): data-test attribute first via
 * getByTestId(), then role/label, then CSS/XPath only as a last resort
 * with an explanatory comment immediately above it.
 *
 * Takes a Playwright Page in its constructor only; does not create its own
 * Page or BrowserContext (Requirement 3.2).
 */
export class CartPage {
  private readonly page: Page;

  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // data-test="inventory-item" — confirmed; the cart page reuses the same
    // item-row data-test value as the product list.
    this.cartItems = page.getByTestId('inventory-item');
    // data-test="checkout" — confirmed on the live site.
    this.checkoutButton = page.getByTestId('checkout');
    // data-test="continue-shopping" — confirmed on the live site.
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  /**
   * Waits until this.cartItems reports the same count on two reads a
   * short moment apart. Both this.cartItems.count() and .all() resolve
   * against whatever matches the DOM at that instant; if the row list is
   * mid-transition (e.g. right after navigating to the cart page, or
   * right after an add/remove triggers a React re-render), the count read
   * can be a transient, about-to-change number. Reading .all() or .nth(i)
   * off that transient count then waits forever for a row that never
   * settles into existing. Polling until two consecutive reads agree
   * confirms the list has actually settled.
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

  async items(): Promise<CartItem[]> {
    await this.stableItemCount();
    const rows = await this.cartItems.all();
    const results: CartItem[] = [];
    for (const row of rows) {
      // data-test="inventory-item-name" — confirmed.
      const name = (await row.getByTestId('inventory-item-name').textContent()) ?? '';
      // data-test="inventory-item-desc" — confirmed.
      const description = (await row.getByTestId('inventory-item-desc').textContent()) ?? '';
      // data-test="inventory-item-price" — confirmed.
      const price = (await row.getByTestId('inventory-item-price').textContent()) ?? '';
      // data-test="item-quantity" — verified directly against the live
      // site on 2026-11-17 by inspecting a real cart row's HTML. An
      // earlier version of this code guessed "cart_quantity" (the CSS
      // class name, not the data-test value), which was wrong.
      const quantityText = await row.getByTestId('item-quantity').textContent().catch(() => null);
      results.push({ name, description, price, quantity: Number(quantityText ?? '1') });
    }
    return results;
  }

  async removeItem(productName: string): Promise<void> {
    // No single data-test or accessible role identifies "the remove button
    // for product X" directly, since the row's own data-test is only
    // "inventory-item". Falls back to filtering the row by its visible
    // name text, then using the confirmed remove-<slug> pattern via a CSS
    // attribute-prefix fallback scoped to that row. (Requirement 1.8)
    const row = this.cartItems.filter({ hasText: productName });
    await row.locator('[data-test^="remove-"]').click(); // CSS fallback, see comment above
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }
}
