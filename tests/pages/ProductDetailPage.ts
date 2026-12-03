import type { Page, Locator } from '@playwright/test';

/**
 * ProductDetailPage — the single-product detail page
 * ('/inventory-item.html?id=...').
 *
 * Selector strategy (Requirement 1.6-1.8): data-test attribute first via
 * getByTestId(), then role/label, then CSS/XPath only as a last resort
 * with an explanatory comment immediately above it.
 *
 * Takes a Playwright Page in its constructor only; does not create its own
 * Page or BrowserContext (Requirement 3.2).
 */
export class ProductDetailPage {
  private readonly page: Page;

  readonly priceLocator: Locator;
  readonly backToProductsButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // data-test="inventory-item-price" — confirmed, same attribute name as
    // on the product list card.
    this.priceLocator = page.getByTestId('inventory-item-price');
    // data-test="back-to-products" — confirmed on the live site.
    this.backToProductsButton = page.getByTestId('back-to-products');
  }

  /** Returns the add-to-cart / remove button for whichever product is
   * currently displayed. Unlike the product-list page (where the
   * data-test value includes the product's slug, e.g.
   * "add-to-cart-sauce-labs-backpack"), the detail page's button uses the
   * plain, unslugged data-test values "add-to-cart" / "remove" — confirmed
   * directly against the live site on 2026-11-24 by dumping every
   * data-test attribute on the page before and after clicking. An earlier
   * version of this method assumed the same slugged pattern as the list
   * page and used a `[data-test^="add-to-cart-"]` / `[data-test^="remove-"]`
   * prefix selector, which never matched anything here and caused every
   * caller to hang waiting for an element that doesn't exist. */
  private async addToCartButton(): Promise<Locator> {
    return this.page.getByTestId('add-to-cart');
  }

  private async removeButton(): Promise<Locator> {
    return this.page.getByTestId('remove');
  }

  async addToCart(): Promise<void> {
    await (await this.addToCartButton()).click();
  }

  async removeFromCart(): Promise<void> {
    await (await this.removeButton()).click();
  }

  async price(): Promise<string> {
    return (await this.priceLocator.textContent()) ?? '';
  }

  async backToProducts(): Promise<void> {
    await this.backToProductsButton.click();
  }
}
