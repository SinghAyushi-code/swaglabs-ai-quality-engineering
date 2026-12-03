/**
 * tests/lib/money.property.spec.ts — property-based test for lib/money.ts
 * (Property 2, design.md "Correctness Properties").
 *
 * This is a pure-logic test (no browser, no Special_Test_User credentials)
 * so it is NOT under tests/specs/ (playwright.config.ts's testDir) and is
 * run directly with Playwright Test's own test() runner via its own
 * minimal config override (see package.json's "test:property"
 * script), per design.md's Testing Strategy: "Playwright Test's own
 * test() against the plain TS modules... run outside the
 * browser-automation suite."
 *
 * Feature: automation-framework
 * Property 2: Cart total/tax/total arithmetic is correct for every
 * Reference_Catalogue combination
 * Validates: Requirements 6.3, 5.1
 */

import { test, expect } from '@playwright/test';
import fc from 'fast-check';
import { computeCartTotals, formatCents } from './money';
import { REFERENCE_CATALOGUE } from '../data/reference-catalogue';
import { CART_COMBINATIONS } from '../data/cart-combinations';

const TAX_RATE = 0.08;

test.describe('Property 2: cart arithmetic is correct for every Reference_Catalogue combination', () => {
  test('item total / tax / total / formatting hold for any non-empty subset of REFERENCE_CATALOGUE', () => {
    fc.assert(
      fc.property(
        fc.subarray([...REFERENCE_CATALOGUE], { minLength: 1 }),
        (subset) => {
          const { itemTotalCents, taxCents, totalCents } = computeCartTotals(subset);

          // item total (in cents) equals the exact integer sum of the
          // subset's prices — no floating-point drift (DEF-008).
          const expectedItemTotalCents = subset.reduce((sum, p) => sum + p.priceCents, 0);
          expect(itemTotalCents).toBe(expectedItemTotalCents);
          expect(Number.isInteger(itemTotalCents)).toBe(true);

          // tax (in cents) equals 8% of the item total, rounded to the
          // nearest cent, and is always a non-negative integer.
          expect(taxCents).toBe(Math.round(itemTotalCents * TAX_RATE));
          expect(Number.isInteger(taxCents)).toBe(true);
          expect(taxCents).toBeGreaterThanOrEqual(0);

          // total (in cents) equals item total plus tax.
          expect(totalCents).toBe(itemTotalCents + taxCents);

          // formatting any of the three as dollars always shows exactly
          // 2 decimal places and matches cents/100 to the cent.
          for (const cents of [itemTotalCents, taxCents, totalCents]) {
            const formatted = formatCents(cents);
            expect(formatted).toMatch(/^\$\d+\.\d{2}$/);
            expect(formatted).toBe(`$${(cents / 100).toFixed(2)}`);
          }
        },
      ),
      { numRuns: 100 },
    );
  });

  // Also covers the empty-cart edge case (0 products): not one of the 63
  // non-empty combinations, but computeCartTotals() must still behave per
  // the same arithmetic (item total 0, tax 0, total 0).
  test('empty product list produces zero item total, tax, and total', () => {
    const { itemTotalCents, taxCents, totalCents } = computeCartTotals([]);
    expect(itemTotalCents).toBe(0);
    expect(taxCents).toBe(0);
    expect(totalCents).toBe(0);
    expect(formatCents(itemTotalCents)).toBe('$0.00');
  });

  // Fixed example-based cross-check against known-good transcribed rows
  // from tests/data/cart-combinations.ts, anchoring the property test
  // against real TST-004 figures (same anchors task 2.2 verified:
  // TC-027-C04 and TC-027-C63). TC-027-C62 is deliberately excluded here
  // since it is the one row the site under test is expected to fail
  // (DEF-008); this calculator itself is not expected to reproduce that
  // bug, so its correct arithmetic is still a valid, matching cross-check.
  for (const anchorId of ['TC-027-C04', 'TC-027-C63', 'TC-027-C62']) {
    const row = CART_COMBINATIONS.find((r) => r.id === anchorId);
    if (!row) {
      throw new Error(`Expected anchor row ${anchorId} to exist in CART_COMBINATIONS`);
    }

    test(`cross-check against ${row.id}'s transcribed TST-004 figures`, () => {
      const products = row.products.map((name) => {
        const catalogueEntry = REFERENCE_CATALOGUE.find((p) => p.name === name);
        if (!catalogueEntry) {
          throw new Error(`Product "${name}" not found in REFERENCE_CATALOGUE`);
        }
        return catalogueEntry;
      });

      const { itemTotalCents, taxCents, totalCents } = computeCartTotals(products);

      expect(itemTotalCents).toBe(row.expectedItemTotalCents);
      expect(taxCents).toBe(row.expectedTaxCents);
      expect(totalCents).toBe(row.expectedTotalCents);
    });
  }
});
