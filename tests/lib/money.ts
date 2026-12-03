/**
 * lib/money.ts — cart total/tax/total arithmetic (Requirement 6.3, 5.1).
 *
 * All inputs and outputs are integer cents, never floats. DEF-008 is a
 * floating-point rounding defect in the site under test; this calculator
 * must not repeat that mistake, so every amount here stays an integer
 * number of cents throughout, including the intermediate tax calculation.
 *
 * Computed from REFERENCE_CATALOGUE-shaped data only — this module never
 * reads a page under test (Requirement 6.3's "not from reading the page").
 */

export interface CartTotals {
  itemTotalCents: number;
  taxCents: number;
  totalCents: number;
}

const TAX_RATE = 0.08;

/**
 * computeCartTotals: itemTotalCents is the exact integer sum of the given
 * products' priceCents. taxCents is 8% of itemTotalCents, rounded to the
 * nearest cent. totalCents is itemTotalCents + taxCents.
 */
export function computeCartTotals(products: { priceCents: number }[]): CartTotals {
  const itemTotalCents = products.reduce((sum, product) => sum + product.priceCents, 0);
  const taxCents = Math.round(itemTotalCents * TAX_RATE);
  const totalCents = itemTotalCents + taxCents;

  return { itemTotalCents, taxCents, totalCents };
}

/**
 * formatCents: formats an integer number of cents as a dollar string with
 * exactly 2 decimal places and a leading "$", e.g. 863 -> "$8.63".
 */
export function formatCents(cents: number): string {
  const dollars = cents / 100;
  return `$${dollars.toFixed(2)}`;
}
