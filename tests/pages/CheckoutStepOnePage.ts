import type { Page, Locator } from '@playwright/test';

/**
 * CheckoutStepOnePage — the "Checkout: Your Information" page
 * ('/checkout-step-one.html').
 *
 * Selector strategy (Requirement 1.6-1.8): data-test attribute first via
 * getByTestId(), then role/label, then CSS/XPath only as a last resort
 * with an explanatory comment immediately above it.
 *
 * Takes a Playwright Page in its constructor only; does not create its own
 * Page or BrowserContext (Requirement 3.2).
 */
export class CheckoutStepOnePage {
  private readonly page: Page;

  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    // data-test="firstName" — confirmed on the live SauceDemo checkout form.
    this.firstNameInput = page.getByTestId('firstName');
    // data-test="lastName" — confirmed on the live SauceDemo checkout form.
    this.lastNameInput = page.getByTestId('lastName');
    // data-test="postalCode" — confirmed on the live SauceDemo checkout form.
    this.postalCodeInput = page.getByTestId('postalCode');
    // data-test="continue" — confirmed on the live site.
    this.continueButton = page.getByTestId('continue');
    // data-test="cancel" — confirmed on the live site.
    this.cancelButton = page.getByTestId('cancel');
    // data-test="error" — confirmed; same error-banner attribute as the
    // login page uses for field-validation messages here.
    this.errorMessage = page.getByTestId('error');
  }

  async fillDetails(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continue_(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  async fieldErrorMessage(): Promise<string> {
    return (await this.errorMessage.textContent()) ?? '';
  }
}
