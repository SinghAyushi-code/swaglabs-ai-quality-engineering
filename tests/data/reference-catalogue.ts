/**
 * Reference_Catalogue (US-008): the 6 products and their prices, as decided
 * by the Product Owner. Prices are stored as integer cents, never floats,
 * so arithmetic in lib/money.ts cannot repeat DEF-008's floating-point
 * rounding defect.
 *
 * Transcribed verbatim from TST-004 (docs/03-test-design/Test-Case-Set.md),
 * TC-008-05: Sauce Labs Backpack $29.99, Sauce Labs Bike Light $9.99,
 * Sauce Labs Bolt T-Shirt $15.99, Sauce Labs Fleece Jacket $49.99,
 * Sauce Labs Onesie $7.99, Test.allTheThings() T-Shirt (Red) $15.99.
 */
export const REFERENCE_CATALOGUE = [
  { name: 'Sauce Labs Backpack', priceCents: 2999 },
  { name: 'Sauce Labs Bike Light', priceCents: 999 },
  { name: 'Sauce Labs Bolt T-Shirt', priceCents: 1599 },
  { name: 'Sauce Labs Fleece Jacket', priceCents: 4999 },
  { name: 'Sauce Labs Onesie', priceCents: 799 },
  { name: 'Test.allTheThings() T-Shirt (Red)', priceCents: 1599 },
] as const;
