/**
 * lib/expectedToFail.property.spec.ts — property test for
 * lib/expectedToFail.ts (Task 7.2, Property 3).
 *
 * **Property 3: Expected-to-fail outcome classification is total and matches Requirement 7's mapping**
 * **Validates: Requirements 7.1, 7.3, 7.4, 7.5**
 *
 * This verifies lib/expectedToFail.ts's expectUnlessFixed() and
 * evidenceMatches(), pure logic with no browser dependency, so — like
 * money.property.spec.ts and env.property.spec.ts — it lives under
 * tests/lib/ and runs via lib/playwright.config.ts. No credential
 * environment variables need to be set to run this file.
 *
 * No Special_Test_User username or SAUCE_PASSWORD literal is used anywhere
 * in this file.
 */

import { test, expect } from '@playwright/test';
import type { TestInfo } from '@playwright/test';
import fc from 'fast-check';
import { evidenceMatches, expectUnlessFixed, type KnownDefectInfo } from './expectedToFail';

/**
 * Minimal fake for Playwright's TestInfo. expectUnlessFixed only touches
 * `.annotations.push(...)`, so that is all this stub implements, rather
 * than pulling in a real Playwright test context.
 */
function createFakeTestInfo(): TestInfo {
  const annotations: { type: string; description?: string }[] = [];
  return { annotations } as unknown as TestInfo;
}

function annotationValue(testInfo: TestInfo, type: string): string | undefined {
  return testInfo.annotations.find((a) => a.type === type)?.description;
}

// Arbitrary short strings for defect ids/evidence/observed-behaviour text.
// Never a real credential or TST-004 defect id — just generated content
// standing in for "some reported text".
const arbitraryText = fc.string({ minLength: 0, maxLength: 40 });
const nonEmptyText = fc.string({ minLength: 1, maxLength: 40 });

// A string guaranteed to produce at least one "significant token" under
// evidenceMatches's own tokenizer (letters/digits run of length > 2, not a
// stopword). evidenceMatches defines observedBehaviour strings with zero
// significant tokens (e.g. "", whitespace-only, punctuation-only, or
// stopwords-only like "the and for") as a non-match by design (see its
// doc comment), so reflexive/substring match properties only hold once
// that precondition is met.
const significantText = fc
  .string({ minLength: 4, maxLength: 20 })
  .filter((s) => /^[a-zA-Z]{4,}$/.test(s))
  .filter((s) => !['such', 'this', 'that', 'instead', 'shown', 'value', 'behaviour', 'behavior'].includes(s.toLowerCase()));

const defectArb: fc.Arbitrary<KnownDefectInfo> = fc.record({
  defId: nonEmptyText,
  observedBehaviour: arbitraryText,
});

test.describe('Property 3: expected-to-fail outcome classification is total and matches Requirement 7', () => {
  test('assertion resolving always yields expected-failure-not-reproduced and never throws', async () => {
    await fc.assert(
      fc.asyncProperty(defectArb, async (defect) => {
        const testInfo = createFakeTestInfo();

        await expectUnlessFixed(
          testInfo,
          defect,
          async () => {
            // resolves without throwing
          },
          async () => '',
        );

        expect(annotationValue(testInfo, 'known-defect')).toBe(defect.defId);
        expect(annotationValue(testInfo, 'outcome')).toBe('expected-failure-not-reproduced');
      }),
      { numRuns: 100 },
    );
  });

  test('assertion throwing with matching evidence yields expected-failure-confirmed and does not re-throw', async () => {
    await fc.assert(
      fc.asyncProperty(defectArb, significantText, async (defect, sharedWord) => {
        // Build an observedBehaviour/evidence pair guaranteed to match via
        // the direct-substring branch of evidenceMatches: the evidence is
        // exactly the observed behaviour text (trivially a substring of
        // itself), driven by a defect whose observedBehaviour is the
        // generated word.
        const observedBehaviour = sharedWord;
        const matchingDefect: KnownDefectInfo = { ...defect, observedBehaviour };
        const evidence = observedBehaviour;
        const testInfo = createFakeTestInfo();

        await expect(
          expectUnlessFixed(
            testInfo,
            matchingDefect,
            async () => {
              throw new Error('simulated failure');
            },
            async () => evidence,
          ),
        ).resolves.toBeUndefined();

        expect(annotationValue(testInfo, 'known-defect')).toBe(matchingDefect.defId);
        expect(annotationValue(testInfo, 'outcome')).toBe('expected-failure-confirmed');
      }),
      { numRuns: 100 },
    );
  });

  test('assertion throwing with non-matching evidence yields possible-new-defect and re-throws the original error', async () => {
    await fc.assert(
      fc.asyncProperty(
        defectArb,
        fc.string({ minLength: 1, maxLength: 20 }).filter((s) => /^[a-zA-Z]+$/.test(s)),
        async (defect, word) => {
          // Construct an observedBehaviour/evidence pair that evidenceMatches
          // confidently rejects: completely disjoint alphabets (letters vs
          // digits) so there is no substring relationship and no token
          // overlap at all.
          const observedBehaviour = `the ${word} value`;
          const nonMatchingDefect: KnownDefectInfo = { ...defect, observedBehaviour };
          const evidence = '0123456789';
          const testInfo = createFakeTestInfo();
          const thrown = new Error('simulated failure: unmatched');

          await expect(
            expectUnlessFixed(
              testInfo,
              nonMatchingDefect,
              async () => {
                throw thrown;
              },
              async () => evidence,
            ),
          ).rejects.toBe(thrown);

          expect(annotationValue(testInfo, 'known-defect')).toBe(nonMatchingDefect.defId);
          expect(annotationValue(testInfo, 'outcome')).toBe('possible-new-defect');
        },
      ),
      { numRuns: 100 },
    );
  });

  test('expectUnlessFixed classification is total: exactly one of the 3 wrapper outcomes is always annotated', async () => {
    await fc.assert(
      fc.asyncProperty(
        defectArb,
        arbitraryText,
        fc.boolean(),
        async (defect, evidence, assertionThrows) => {
          const testInfo = createFakeTestInfo();
          const thrown = new Error('simulated failure');

          const run = expectUnlessFixed(
            testInfo,
            defect,
            async () => {
              if (assertionThrows) {
                throw thrown;
              }
            },
            async () => evidence,
          );

          if (!assertionThrows) {
            await expect(run).resolves.toBeUndefined();
          } else if (evidenceMatches(evidence, defect.observedBehaviour)) {
            await expect(run).resolves.toBeUndefined();
          } else {
            await expect(run).rejects.toBe(thrown);
          }

          const outcome = annotationValue(testInfo, 'outcome');
          expect(['expected-failure-not-reproduced', 'expected-failure-confirmed', 'possible-new-defect']).toContain(
            outcome,
          );
          // Exactly one outcome annotation total (classification is total,
          // not ambiguous/duplicated).
          expect(testInfo.annotations.filter((a) => a.type === 'outcome')).toHaveLength(1);
          // known-defect annotation is always present first (Requirement 7.1).
          expect(annotationValue(testInfo, 'known-defect')).toBe(defect.defId);
        },
      ),
      { numRuns: 200 },
    );
  });
});

test.describe('evidenceMatches heuristic', () => {
  test('returns false whenever observedBehaviour has no significant tokens (empty or stopwords/short-tokens only)', async () => {
    await fc.assert(
      fc.property(arbitraryText, fc.constantFrom('', 'a', 'is', 'the and for', 'as is a'), (evidence, observedBehaviour) => {
        expect(evidenceMatches(evidence, observedBehaviour)).toBe(false);
      }),
      { numRuns: 50 },
    );
  });

  test('identical strings with at least one significant token always match (reflexive via direct substring)', async () => {
    await fc.assert(
      fc.property(significantText, (text) => {
        expect(evidenceMatches(text, text)).toBe(true);
      }),
      { numRuns: 100 },
    );
  });

  test('a string containing the other as a substring always matches, in either direction', async () => {
    await fc.assert(
      fc.property(significantText, significantText, (inner, outerSuffix) => {
        const outer = `${inner}${outerSuffix}`;
        expect(evidenceMatches(outer, inner)).toBe(true);
        expect(evidenceMatches(inner, outer)).toBe(true);
      }),
      { numRuns: 100 },
    );
  });

  test('completely disjoint strings (letters vs digits, no shared tokens) never match', async () => {
    await fc.assert(
      fc.property(
        fc.string({ minLength: 4, maxLength: 20 }).filter((s) => /^[a-zA-Z]+$/.test(s) && s.length > 2),
        (letters) => {
          const digits = '13579';
          expect(evidenceMatches(digits, `the ${letters} value`)).toBe(false);
        },
      ),
      { numRuns: 50 },
    );
  });

  test('is deterministic: calling it twice with the same inputs gives the same result', async () => {
    await fc.assert(
      fc.property(arbitraryText, arbitraryText, (evidence, observedBehaviour) => {
        const first = evidenceMatches(evidence, observedBehaviour);
        const second = evidenceMatches(evidence, observedBehaviour);
        expect(second).toBe(first);
      }),
      { numRuns: 100 },
    );
  });
});
