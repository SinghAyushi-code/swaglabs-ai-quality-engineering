import type { Page, Locator } from '@playwright/test';

/**
 * LoginPage — the SauceDemo login page ('/').
 *
 * Selector strategy (Requirement 1.6-1.8): data-test attribute first via
 * getByTestId() (testIdAttribute is configured as 'data-test' in
 * playwright.config.ts), then role/label, then CSS/XPath only as a last
 * resort with an explanatory comment immediately above it.
 *
 * Takes a Playwright Page in its constructor only; does not create its own
 * Page or BrowserContext (Requirement 3.2).
 */
export class LoginPage {
  private readonly page: Page;

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly errorDismissButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // data-test="username" — confirmed on the live SauceDemo login form.
    this.usernameInput = page.getByTestId('username');
    // data-test="password" — confirmed on the live SauceDemo login form.
    this.passwordInput = page.getByTestId('password');
    // data-test="login-button" — confirmed on the live SauceDemo login form.
    this.loginButton = page.getByTestId('login-button');
    // data-test="error" — confirmed; wraps the "Epic sadface:" message element.
    this.errorMessage = page.getByTestId('error');
    // data-test="error-button" — the small "X" dismiss control on the
    // error banner. Verified directly against the live site on
    // 2026-11-17 by triggering a real login error and inspecting the
    // rendered HTML; the original guess was correct.
    this.errorDismissButton = page.getByTestId('error-button');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async dismissError(): Promise<void> {
    await this.errorDismissButton.click();
  }
}
