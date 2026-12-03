import type { Page } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

/**
 * cart.fixture.ts — cart-preload helper for the 63 TC-027-Cnn data-driven
 * cart-combination cases (Requirement 6.4).
 *
 * A plain async helper rather than a Playwright fixture object, since it
 * needs a per-row parameter (which products to add) that a zero-argument
 * fixture can't express, per design.md's rationale.
 */

/**
 * Given a page already authenticated and on the Products page, adds each
 * named product to the cart in sequence via ProductsPage.addToCart().
 */
export async function preloadCart(page: Page, productNames: string[]): Promise<void> {
  const productsPage = new ProductsPage(page);
  for (const productName of productNames) {
    await productsPage.addToCart(productName);
  }
}
