import type { TestInfo } from '@playwright/test';

/**
 * lib/expectedToFail.ts — 5-category outcome wrapper for known defects
 * (Requirement 7.1-7.5), per design.md's "Expected-to-fail representation"
 * section.
 *
 * Playwright natively only has pass/fail/skip/timedOut/interrupted.
 * expectUnlessFixed() layers 5 reportable categories on top using
 * testInfo.annotations, read later by lib/tst004-reporter.ts:
 *   1. Ordinary pass        - no known-defect annotation, assertion passes
 *   2. Regression           - no known-defect annotation, assertion throws
 *   3. expected-failure-confirmed      - known-defect annotation, assertion
 *      throws, evidence matches defect.observedBehaviour
 *   4. expected-failure-not-reproduced - known-defect annotation, assertion
 *      does not throw
 *   5. possible-new-defect  - known-defect annotation, assertion throws,
 *      evidence does NOT match defect.observedBehaviour
 */

export interface KnownDefectInfo {
  /** e.g. 'DEF-008' */
  defId: string;
  /** Copied from TST-004's "Observed behaviour" field for this defect. */
  observedBehaviour: string;
}

/**
 * evidenceMatches: a substring/keyword heuristic, not exact-string
 * equality, since captured page/error text may differ from TST-004's prose
 * in minor formatting ways. Case-insensitive. A match is found if a
 * meaningful fragment of `observedBehaviour` appears in `evidence`, or vice
 * versa (whichever string is shorter is checked as the "needle" first,
 * since the shorter string is more likely to be the one meaningfully
 * contained in the other).
 *
 * "Meaningful fragment" is approximated by stripping common stopwords/short
 * tokens (e.g. "a", "the", "is", "such", "as") before comparing, so that
 * matches are driven by distinctive words (numbers, product names, error
 * keywords like "floating-point") rather than incidental ones.
 *
 * This is deliberately a heuristic with a documented limitation, per
 * design.md: ambiguous or partial matches are NOT treated as a match here
 * — the caller (expectUnlessFixed) applies the fail-safe default by
 * classifying anything this function does not confidently confirm as
 * possible-new-defect.
 */
export function evidenceMatches(evidence: string, observedBehaviour: string): boolean {
  const normalize = (text: string): string[] =>
    text
      .toLowerCase()
      .split(/[^a-z0-9.$%-]+/)
      .filter((token) => token.length > 2);

  // Narrative/connector words that describe HOW a defect manifests in
  // prose ("The login page shows...", "...is marked neither...nor...")
  // but are never themselves the matchable content — evidence is raw
  // captured data (page text, a URL, a cookie-flag dump), not a sentence,
  // so words like "shows", "marked", "neither" can never appear there even
  // when the defect is genuinely confirmed. Provenance dates are stripped
  // for the same reason: metadata, not matchable content.
  const STOPWORDS = new Set([
    'the', 'and', 'for', 'are', 'was', 'were', 'but', 'not', 'with',
    'such', 'this', 'that', 'instead', 'shown', 'value', 'behaviour',
    'behavior', 'session', 'is', 'has', 'been', 'all', 'nor',
  ]);
  const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

  const significantTokens = (text: string): string[] =>
    normalize(text).filter((token) => !STOPWORDS.has(token) && !DATE_PATTERN.test(token));

  const evidenceTokens = new Set(significantTokens(evidence));
  const observedTokens = significantTokens(observedBehaviour);

  // An observedBehaviour with no significant tokens (empty, whitespace,
  // punctuation, stopwords-only, or only short tokens of length <= 2) has
  // no real content to confirm against, regardless of what evidence says
  // — including the raw-substring check below, which would otherwise
  // trivially "match" via JS's `''.includes('')` or a short token like
  // "a" matching by case-insensitive coincidence. No significant tokens
  // means no match, full stop (fail-safe default).
  if (observedTokens.length === 0) {
    return false;
  }

  const directSubstringMatch =
    evidence.toLowerCase().includes(observedBehaviour.toLowerCase()) ||
    observedBehaviour.toLowerCase().includes(evidence.toLowerCase());

  if (directSubstringMatch) {
    return true;
  }

  // Stripping stopwords can leave very few distinctive content words for
  // short observed-behaviour phrases (e.g. "shared password" -> just
  // "shared", "password"). A strict majority-overlap ratio is too strict
  // here: missing one of only two words fails a 60% bar even though the
  // remaining word ("password") is the actual distinctive signal. Instead,
  // require EVERY remaining content word to appear in evidence — still
  // conservative (no match is accepted on partial/ambiguous overlap, per
  // the fail-safe default), but not penalised for having few words to
  // begin with.
  return observedTokens.every((token) => evidenceTokens.has(token));
}

/**
 * expectUnlessFixed: runs `assertion()`. If it throws, captures evidence
 * via `evidenceOnFailure()` and compares it to `defect.observedBehaviour`
 * using evidenceMatches() to classify the outcome.
 *
 * - Assertion passes: annotates 'expected-failure-not-reproduced'.
 * - Assertion throws, evidence matches: annotates
 *   'expected-failure-confirmed' and swallows the error (Playwright reports
 *   this test as passed).
 * - Assertion throws, evidence does NOT match (including ambiguous/partial
 *   matches — the fail-safe default): annotates 'possible-new-defect' and
 *   re-throws the original error (Playwright reports this test as failed).
 */
export async function expectUnlessFixed(
  testInfo: TestInfo,
  defect: KnownDefectInfo,
  assertion: () => Promise<void>,
  evidenceOnFailure: () => Promise<string>,
): Promise<void> {
  testInfo.annotations.push({ type: 'known-defect', description: defect.defId });

  try {
    await assertion();
    testInfo.annotations.push({ type: 'outcome', description: 'expected-failure-not-reproduced' });
  } catch (err) {
    const evidence = await evidenceOnFailure();

    if (evidenceMatches(evidence, defect.observedBehaviour)) {
      testInfo.annotations.push({ type: 'outcome', description: 'expected-failure-confirmed' });
      return;
    }

    testInfo.annotations.push({ type: 'outcome', description: 'possible-new-defect' });
    throw err;
  }
}
