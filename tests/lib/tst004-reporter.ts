import type { Reporter, TestCase, TestResult, FullResult } from '@playwright/test/reporter';
import { mkdirSync, writeFileSync } from 'fs';
import { dirname, join } from 'path';

/**
 * lib/tst004-reporter.ts — custom Playwright Reporter for the 5-category
 * outcome breakdown (Requirement 7.1, 7.3, 7.4, 7.5, 8.1, 8.3, 8.4, 8.5),
 * per design.md's "Reporting (Requirement 8)" section.
 *
 * Playwright's built-in json/html reporters only ever show pass/fail/skip.
 * This reporter reads the annotations lib/expectedToFail.ts's
 * expectUnlessFixed() pushes onto testInfo.annotations (`known-defect`,
 * `outcome`) and, for tests that never call expectUnlessFixed, derives the
 * outcome from Playwright's own result.status instead:
 *   - result.status === 'passed'  -> 'pass'
 *   - anything else (failed/timedOut/interrupted) -> 'regression'
 * (per expectedToFail.ts's own doc comment and Requirement 7.5: an
 * unmarked failure is always a Regression, never silently folded into one
 * of the 3 known-defect categories.)
 *
 * tst004Id: every test() title begins with its exact TST-004 ID, copied
 * verbatim from TST-004 (design.md's "Test file organization and naming"
 * section: "Every test() title starts with the exact TST-004 ID ... This
 * makes traceability mechanically checkable... regardless of which file a
 * test lives in"). This reporter extracts that leading ID token directly
 * from the title rather than relying on a separate annotation, matching
 * that decision exactly. The ID grammar covers both plain story-level IDs
 * (TC-001-01) and the cart-combination row IDs (TC-027-C01); a test whose
 * title doesn't start with a TC-... token (e.g. the context-isolation
 * smoke spec, which deliberately has no TST-004 ID per task 10) is
 * recorded with tst004Id set to the literal string 'UNTRACED' rather than
 * being dropped, so the output JSON always has exactly one entry per
 * Playwright test.
 *
 * specialTestUser: design.md's Tst004ReportEntry comment says this comes
 * "from test title or an annotation" but does not pick one mechanism.
 * This reporter uses a dedicated annotation, `special-test-user`, pushed
 * by a test or fixture that knows which Special_Test_User it ran as (the
 * same testInfo.annotations.push() pattern expectedToFail.ts already
 * uses for `known-defect`/`outcome`). This keeps the reporter's parsing
 * logic uniform (read annotations, don't regex-parse free-text titles for
 * anything other than the ID) and matches the existing annotation-based
 * convention in this codebase. Tests that don't need a Special_Test_User
 * (e.g. "Test user: Not applicable" cases, Requirement 1.3) simply don't
 * push this annotation; specialTestUser is reported as undefined for
 * those, which is also a legitimate value.
 *
 * Credential rule: this file never hardcodes a Special_Test_User username
 * or password. It only ever reads back whatever string a test itself
 * annotated (which is already sourced from an env var further upstream).
 */

export type Tst004Outcome =
  | 'pass'
  | 'regression'
  | 'expected-failure-confirmed'
  | 'expected-failure-not-reproduced'
  | 'possible-new-defect';

export interface Tst004ReportEntry {
  tst004Id: string;
  specialTestUser?: string;
  outcome: Tst004Outcome;
  durationMs: number;
  knownDefectId?: string;
}

/** Leading TST-004 ID token: TC-001-01, TC-027-C01, TC-E2E-01, etc. */
const TST004_ID_PATTERN = /^(TC-\S+)/;

const UNTRACED_ID = 'UNTRACED';

function extractTst004Id(title: string): string {
  const match = TST004_ID_PATTERN.exec(title.trim());
  return match ? match[1] : UNTRACED_ID;
}

function annotationValue(test: TestCase, type: string): string | undefined {
  return test.annotations.find((a) => a.type === type)?.description;
}

/**
 * classifyOutcome: reads the `outcome` annotation expectUnlessFixed() sets
 * for a known-defect test; for an unmarked test (no `outcome` annotation)
 * derives pass/regression from Playwright's own result.status.
 */
function classifyOutcome(test: TestCase, result: TestResult): Tst004Outcome {
  const annotatedOutcome = annotationValue(test, 'outcome');
  if (
    annotatedOutcome === 'expected-failure-confirmed' ||
    annotatedOutcome === 'expected-failure-not-reproduced' ||
    annotatedOutcome === 'possible-new-defect'
  ) {
    return annotatedOutcome;
  }

  // Unmarked test: default from Playwright's native status (Requirement 7.5).
  return result.status === 'passed' ? 'pass' : 'regression';
}

function renderHtmlSummary(entries: Tst004ReportEntry[], runId: string): string {
  const categories: Tst004Outcome[] = [
    'pass',
    'regression',
    'expected-failure-confirmed',
    'expected-failure-not-reproduced',
    'possible-new-defect',
  ];

  const rows = categories
    .map((category) => {
      const matching = entries.filter((e) => e.outcome === category);
      const ids = matching.map((e) => escapeHtml(e.tst004Id)).join(', ') || '&mdash;';
      return `<tr><td>${escapeHtml(category)}</td><td>${matching.length}</td><td>${ids}</td></tr>`;
    })
    .join('\n      ');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>TST-004 outcome summary — run ${escapeHtml(runId)}</title>
  <style>
    body { font-family: sans-serif; margin: 2rem; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ccc; padding: 0.5rem; text-align: left; vertical-align: top; }
    th { background: #f0f0f0; }
  </style>
</head>
<body>
  <h1>TST-004 outcome summary &mdash; run ${escapeHtml(runId)}</h1>
  <p>Total Automated_Tests: ${entries.length}</p>
  <table>
    <thead>
      <tr><th>Outcome category</th><th>Count</th><th>TST-004 IDs</th></tr>
    </thead>
    <tbody>
      ${rows}
    </tbody>
  </table>
</body>
</html>
`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Tst004Reporter: collects one Tst004ReportEntry per Playwright test in
 * onTestEnd, then writes the namespaced JSON + HTML summary once in onEnd.
 *
 * RUN_ID (Requirement 8.5): read once per reporter instance, falling back
 * to Date.now(), the same `process.env.RUN_ID ?? Date.now()` pattern
 * playwright.config.ts already uses for the json/html reporters, so every
 * output file from the same run shares one run identifier and no run's
 * report overwrites another's on disk.
 */
export default class Tst004Reporter implements Reporter {
  private readonly runId: string;
  private readonly entries: Tst004ReportEntry[] = [];
  private readonly outputDir: string;

  constructor(options: { outputDir?: string } = {}) {
    this.runId = String(process.env.RUN_ID ?? Date.now());
    this.outputDir = options.outputDir ?? 'test-results';
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    const entry: Tst004ReportEntry = {
      tst004Id: extractTst004Id(test.title),
      specialTestUser: annotationValue(test, 'special-test-user'),
      outcome: classifyOutcome(test, result),
      durationMs: result.duration,
      knownDefectId: annotationValue(test, 'known-defect'),
    };
    this.entries.push(entry);
  }

  onEnd(_result: FullResult): void {
    const jsonPath = join(this.outputDir, `tst004-outcomes-${this.runId}.json`);
    const htmlPath = join(this.outputDir, `tst004-outcomes-${this.runId}.html`);

    mkdirSync(dirname(jsonPath), { recursive: true });
    writeFileSync(jsonPath, JSON.stringify(this.entries, null, 2), 'utf-8');
    writeFileSync(htmlPath, renderHtmlSummary(this.entries, this.runId), 'utf-8');
  }
}
