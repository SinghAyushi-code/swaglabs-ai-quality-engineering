import type { Page, Locator } from '@playwright/test';

/**
 * CheckoutCompletePage — the "Checkout: Complete!" page
 * ('/checkout-complete.html').
 *
 * Selector strategy (Requirement 1.6-1.8): data-test attribute first via
 * getByTestId(), then role/label, then CSS/XPath only as a last resort
 * with an explanatory comment immediately above it.
 *
 * Takes a Playwright Page in its constructor only; does not create its own
 * Page or BrowserContext (Requirement 3.2).
 */
export class CheckoutCompletePage {
  private readonly page: Page;

  readonly completeHeader: Locator;
  readonly completeText: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // data-test="complete-header" — confirmed on the live site (the
    // "Thank you for your order!" heading).
    this.completeHeader = page.getByTestId('complete-header');
    // data-test="complete-text" — confirmed on the live site (the dispatch
    // message paragraph).
    this.completeText = page.getByTestId('complete-text');
    // data-test="back-to-products" — confirmed; the same attribute name as
    // ProductDetailPage's back button is reused here for "Back Home".
    this.backHomeButton = page.getByTestId('back-to-products');
  }

  async thankYouMessage(): Promise<string> {
    return (await this.completeHeader.textContent()) ?? '';
  }

  async dispatchMessage(): Promise<string> {
    return (await this.completeText.textContent()) ?? '';
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
