import type { Page, Locator } from '@playwright/test';

/**
 * ProductsPage — the inventory/product list page ('/inventory.html').
 *
 * Selector strategy (Requirement 1.6-1.8): data-test attribute first via
 * getByTestId(), then role/label, then CSS/XPath only as a last resort
 * with an explanatory comment immediately above it.
 *
 * Takes a Playwright Page in its constructor only; does not create its own
 * Page or BrowserContext (Requirement 3.2).
 */
export class ProductsPage {
  private readonly page: Page;

  readonly inventoryItems: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;
  readonly closeMenuButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // data-test="inventory-item" — confirmed; one element per product card.
    this.inventoryItems = page.getByTestId('inventory-item');
    // data-test="shopping-cart-link" — confirmed on the live site.
    this.cartLink = page.getByTestId('shopping-cart-link');
    // data-test="shopping-cart-badge" — confirmed; only present when the
    // cart is non-empty.
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    // data-test="open-menu" is on the <img> icon INSIDE the real button
    // (id="react-burger-menu-btn"), not on the button itself. Clicking the
    // img directly fails ("button intercepts pointer events") because the
    // surrounding button sits on top of it in the hit-test order. Locate
    // via the accessible role/name instead (Requirement 1.7 — role/label
    // tier), confirmed directly against the live site on 2026-11-24.
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });
    // data-test="logout-sidebar-link" — confirmed, inside the slide-out menu.
    this.logoutLink = page.getByTestId('logout-sidebar-link');
    // Same data-test-is-on-the-inner-img issue as open-menu above:
    // data-test="close-menu" is on the <img>, the real button is
    // id="react-burger-menu-btn" with accessible name "Close Menu" once
    // the panel is open. Only used to detect the panel has finished
    // opening (see openMenu() below), so role/name lookup is fine here.
    this.closeMenuButton = page.getByRole('button', { name: 'Close Menu' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/inventory.html');
  }

  /** Slugifies a product name the way SauceDemo's add-to-cart/remove
   * data-test values do: lowercase, spaces to hyphens. Verified directly
   * against the live site on 2026-11-17 (not guessed): periods and
   * parentheses are KEPT, only lowercased — e.g. "Test.allTheThings()
   * T-Shirt (Red)" -> "test.allthethings()-t-shirt-(red)", confirmed by
   * reading the real `data-test="add-to-cart-test.allthethings()-t-shirt-
   * (red)"` attribute in the rendered page. An earlier version of this
   * function stripped periods and parentheses, which was wrong and would
   * have silently broken every test touching this one product. */
  private slugify(productName: string): string {
    return productName
      .toLowerCase()
      .replace(/\s+/g, '-');
  }

  async addToCart(productName: string): Promise<void> {
    // data-test="add-to-cart-<slugified-product-name>" — verified against
    // the live site for all 6 catalogue products, including
    // "Test.allTheThings() T-Shirt (Red)" (see slugify() comment above).
    await this.page.getByTestId(`add-to-cart-${this.slugify(productName)}`).click();
  }

  async removeFromCart(productName: string): Promise<void> {
    // data-test="remove-<slugified-product-name>" — verified against the
    // live site (e.g. "remove-sauce-labs-backpack"), same slug rule as
    // addToCart() above.
    await this.page.getByTestId(`remove-${this.slugify(productName)}`).click();
  }

  /** Returns the cart badge count, or 0 if the badge is not present
   * (empty cart). */
  async cartBadgeCount(): Promise<number> {
    if (await this.cartBadge.count() === 0) {
      return 0;
    }
    const text = await this.cartBadge.textContent();
    return Number(text ?? '0');
  }

  private itemContainer(productName: string): Locator {
    // No single data-test or accessible role identifies "the inventory
    // item card for product X" directly — data-test="inventory-item" marks
    // every card alike. Falls back to filtering by the item's name text
    // within the data-test-identified card. (Requirement 1.8)
    return this.inventoryItems.filter({ hasText: productName });
  }

  async productPrice(productName: string): Promise<string> {
    // data-test="inventory-item-price" — confirmed, scoped to the matched
    // item container above.
    const priceLocator = this.itemContainer(productName).getByTestId('inventory-item-price');
    return (await priceLocator.textContent()) ?? '';
  }

  async productImageSrc(productName: string): Promise<string | null> {
    // No data-test attribute identifies the product image itself; falls
    // back to a CSS/role lookup for the <img> inside the matched item
    // container. (Requirement 1.8)
    const img = this.itemContainer(productName).locator('img');
    return img.getAttribute('src');
  }

  async openProduct(productName: string): Promise<void> {
    // data-test="inventory-item-name" — confirmed, the clickable product
    // title link within the item container.
    await this.itemContainer(productName).getByTestId('inventory-item-name').click();
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async openMenu(): Promise<void> {
    await this.menuButton.click();
    // The slide-out menu animates open; logoutLink is not reliably
    // clickable until the panel has finished opening. Waiting for the
    // close button (inside the same panel) to be visible confirms the
    // panel is open, avoiding a hang when logout() clicks logoutLink
    // immediately after this call returns.
    await this.closeMenuButton.waitFor({ state: 'visible' });
  }

  async logout(): Promise<void> {
    await this.logoutLink.click();
  }
}
