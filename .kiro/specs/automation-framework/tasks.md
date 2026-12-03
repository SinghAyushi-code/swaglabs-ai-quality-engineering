# Implementation Plan: Automation Framework (Day 4)

## Overview

Build the Playwright + TypeScript automation project in a new `tests/` subfolder, automating the 140 In_Scope_Test_Cases that TST-004 marks "Planned for Day 4" (77 story-level test cases + 63 `TC-027-Cnn` cart-combination rows), plus the GitHub Actions CI pipeline, per `design.md`. Language is TypeScript (fixed by design.md and Requirement 1.1 — no language choice question needed). TST-004 and TST-005 are not edited by any task below (Requirement 10.2–10.3).

**Credential rule for every task below:** no Special_Test_User username and no password is ever written as a literal string in any file created by these tasks — not in page objects, fixtures, specs, data modules, or the CI workflow. All credentials come from environment variables (`SAUCE_USERNAME_*`, `SAUCE_PASSWORD`) read through `fixtures/env.ts`, or from `secrets.*` in the GitHub Actions workflow (Requirement 2; security steering rule on hardcoded credentials).

## Tasks

- [x] 1. Scaffold the `tests/` Playwright project
  - Create `tests/package.json` (Playwright Test, TypeScript, `fast-check` as dev dependencies; pinned versions, lockfile committed) and `tests/tsconfig.json`
  - Create `tests/playwright.config.ts`: Chromium desktop project at 1280x720 (Requirement 1.2), `testIdAttribute: 'data-test'`, the three reporters (`json`, `html`, custom `tst004-reporter.ts` path reference), no global `storageState`, no `testIsolation: false`, with the code comment from design.md explaining why those two settings are absent (Requirement 3.2)
  - Wire `fixtures/env.ts`'s `REQUIRED_ENV_VARS.forEach(requiredEnv)` call at the top of `playwright.config.ts`, before `defineConfig()` (Requirement 2.3) — stub `fixtures/env.ts` minimally here if task 4 hasn't run yet, so the config file is valid; task 4 fills in the real implementation
  - Create `tests/.env.example` with placeholder values (`YOUR_USERNAME_HERE`, etc.) for all 6 `SAUCE_USERNAME_*` variables and `SAUCE_PASSWORD` (Requirement 2.5)
  - Update the repo root `.gitignore` to ignore `tests/.env` and `tests/node_modules` (Requirement 2.4)
  - _Requirements: 1.1, 1.2, 2.3, 2.4, 2.5, 3.2_

- [x] 2. Build the data modules
  - [x] 2.1 Create `tests/data/reference-catalogue.ts`
    - The 6-product `REFERENCE_CATALOGUE` array with name and `priceCents` (integer cents, not floats) for each product, matching US-008's reference catalogue exactly
    - _Requirements: 6.2, 6.3_

  - [x] 2.2 Create `tests/data/cart-combinations.ts` with all 63 `TC-027-Cnn` rows, transcribed verbatim
    - Transcribe each of the 63 rows from TST-004 §3 (product list, `expectedItemTotalCents`, `expectedTaxCents`, `expectedTotalCents`) — no recomputation, copy the table's own figures as integer cents (Requirement 5.4: no new expected results)
    - Set `expectedToFail: { defId: 'DEF-008', observedBehaviour: ... }` on `TC-027-C62` only; leave it absent on all other 62 rows
    - Verification step (do this before marking the task complete): cross-check `TC-027-C04` against TST-004's anchor value ($7.99 / $0.64 / $8.63 → 799/64/863 cents), `TC-027-C63` against its anchor ($129.94 / $10.40 / $140.34 → 12994/1040/14034 cents), and `TC-027-C62` against its DEF-008 row ($119.95 / $9.60 / $129.55 → 11995/960/12955 cents); confirm no row other than C62 has an `expectedToFail` field
    - _Requirements: 5.1, 5.4, 6.4_

- [ ] 3. Checkpoint — data review
  - Ensure all tests pass, ask the user if questions arise.

- [x] 4. Implement the 7 page objects
  - Create `tests/pages/LoginPage.ts`, `ProductsPage.ts`, `ProductDetailPage.ts`, `CartPage.ts`, `CheckoutStepOnePage.ts`, `CheckoutStepTwoPage.ts`, `CheckoutCompletePage.ts` per design.md's method/locator table
  - Apply the 3-tier selector strategy on every locator: `data-test` first, then role/label, then CSS/XPath only with an explanatory comment immediately above it (Requirement 1.6–1.8)
  - Each page object takes a Playwright `Page` in its constructor only; no page object creates its own `Page` or `BrowserContext` (Requirement 3.2)
  - _Requirements: 1.4, 1.6, 1.7, 1.8, 3.2_

- [x] 5. Implement fixtures
  - [x] 5.1 Create `tests/fixtures/env.ts`
    - `requiredEnv(name): string` that throws a descriptive error naming the missing variable if `process.env[name]` is unset or empty; export `REQUIRED_ENV_VARS` (all 6 `SAUCE_USERNAME_*` plus `SAUCE_PASSWORD`)
    - Replace the task-1 stub reference in `playwright.config.ts` with the real import if needed
    - _Requirements: 2.1, 2.2, 2.3_

  - [x]* 5.2 Write property test for fail-fast credential validation
    - **Property 1: Fail-fast credential validation rejects every incomplete environment**
    - **Validates: Requirements 2.3**

  - [x] 5.3 Create `tests/fixtures/auth.fixture.ts`
    - One shared `loginAs(username, { page }, use)` factory; `test.extend()` exposing the 5 named fixtures (`standardUserPage`, `problemUserPage`, `performanceGlitchUserPage`, `errorUserPage`, `visualUserPage`), each reading its username via `requiredEnv()` and the password via `requiredEnv('SAUCE_PASSWORD')`
    - No `lockedOutUserPage` fixture; `locked_out_user`'s username is still read through `requiredEnv('SAUCE_USERNAME_LOCKED')` wherever a test needs it directly (Requirement 6.5)
    - _Requirements: 6.1, 6.5, 2.1, 2.2_

  - [x] 5.4 Create `tests/fixtures/cart.fixture.ts`
    - `preloadCart(page, productNames: string[])` helper that calls `ProductsPage.addToCart()` for each named product in sequence, for use by the 63 data-driven cart tests
    - _Requirements: 6.4_

- [x] 6. Implement `lib/money.ts` and its property test
  - [x] 6.1 Create `tests/lib/money.ts`
    - `computeCartTotals(products)`: item total in cents = exact integer sum of subset prices; tax in cents = 8% of item total rounded to nearest cent; total = item total + tax; plus a cents-to-dollar-string formatter that always shows exactly 2 decimal places
    - Computed from `REFERENCE_CATALOGUE` data only, never by reading the page under test (Requirement 6.3)
    - _Requirements: 6.3, 5.1_

  - [x]* 6.2 Write property test for cart arithmetic
    - **Property 2: Cart total/tax/total arithmetic is correct for every Reference_Catalogue combination**
    - **Validates: Requirements 6.3, 5.1**

- [x] 7. Implement `lib/expectedToFail.ts` and its property test
  - [x] 7.1 Create `tests/lib/expectedToFail.ts`
    - `expectUnlessFixed(testInfo, defect, assertion, evidenceOnFailure)` per design.md: pushes a `known-defect` annotation, runs the assertion, and on throw compares captured evidence to `defect.observedBehaviour` via `evidenceMatches()` (substring/keyword heuristic) to classify and annotate one of the 5 outcome categories, swallowing the confirmed case and re-throwing the unmatched case
    - Ambiguous/partial `evidenceMatches()` results classify as `possible-new-defect` (fail-safe default)
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5_

  - [x]* 7.2 Write property test for outcome classification
    - **Property 3: Expected-to-fail outcome classification is total and matches Requirement 7's mapping**
    - **Validates: Requirements 7.1, 7.3, 7.4, 7.5**

- [x] 8. Implement `lib/tst004-reporter.ts`
  - Custom Playwright `Reporter` that, on `onTestEnd`, reads each test's `known-defect`/`outcome` annotations (defaulting unmarked tests to `pass`/`regression` from `result.status`) and writes `test-results/tst004-outcomes-<runId>.json` with one entry per test (`tst004Id`, `specialTestUser`, `outcome`, `durationMs`, `knownDefectId?`), namespaced by `RUN_ID` so runs don't overwrite each other
  - Generate the short custom HTML summary table grouping by the 5 outcome categories from the same JSON
  - _Requirements: 7.1, 7.3, 7.4, 7.5, 8.1, 8.3, 8.4, 8.5_

- [ ] 9. Checkpoint — core libraries and fixtures
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Write the context-isolation smoke spec
  - Create `tests/specs/_context-isolation.smoke.spec.ts`: one test sets a distinctive cookie and `localStorage` value; a second, independent test in the same file asserts neither is present
  - Every `test()` title in this file still follows the ID convention where a TST-004 ID exists for the behaviour under test; this spec itself verifies framework behaviour, not a TST-004 case, so title it descriptively (e.g. `context isolation: no cookie or localStorage leaks between tests`) without a `TC-` prefix
  - _Requirements: 3.1, 3.2, 3.3_

- [ ] 11. Implement login and access-control specs
  - [x] 11.1 Create `tests/specs/login.spec.ts` (US-001, US-002, US-004, US-006, US-007, US-035 "Planned for Day 4" cases only)
    - One `test()` per in-scope TC-001-*, TC-002-* (excluding TC-002-06, "Manual"), TC-004-*, TC-006-*, TC-007-*, TC-035-* ("Planned for Day 4" ones only; exclude TC-035-02/03/04 if they are the "Manual" 30-minute-wait cases per design.md's 5-Manual list)
    - Every `test()` title starts with its exact TST-004 ID, copied verbatim from the TST-004 heading
    - TC-007-* tests use `expectUnlessFixed` (DEF-021), citing R-01 and CON-01 in a comment since a US-007 failure is not a new defect
    - _Requirements: 5.1, 5.2, 5.3, 7.1, 7.2_

  - [ ] 11.2 Create `tests/specs/access-control.spec.ts` (US-005)
    - One `test()` per in-scope TC-005-* (all 6 page-redirect cases), title starting with its exact TST-004 ID
    - _Requirements: 5.1, 5.2, 5.3_

  - [ ]* 11.3 Write unit tests for login/access-control edge cases
    - Cover case-sensitivity, untrimmed-username and locked-account edge cases already specified in TC-002-04/05 and TC-004-02
    - _Requirements: 5.1_

- [ ] 12. Implement products and cart specs
  - [x] 12.1 Create `tests/specs/products.spec.ts` (US-008, US-012 "Planned for Day 4" cases only)
    - One `test()` per in-scope TC-008-* and TC-012-*, title starting with its exact TST-004 ID; prices/catalogue assertions compare against `REFERENCE_CATALOGUE`, never a recomputed literal
    - _Requirements: 5.1, 5.2, 5.3, 6.3_

  - [x] 12.2 Create `tests/specs/cart.spec.ts` (US-014, US-015, US-016, US-017, US-019, US-021 "Planned for Day 4" cases only)
    - One `test()` per in-scope TC-01[4-9]-*/TC-021-*, title starting with its exact TST-004 ID
    - _Requirements: 5.1, 5.2, 5.3_

  - [ ]* 12.3 Write unit tests for cart badge-count and remove-item edge cases
    - Cover the US-012 AC2/AC... badge-count-delta style checks with isolated example data
    - _Requirements: 5.1_

- [ ] 13. Implement checkout and order-complete specs
  - [x] 13.1 Create `tests/specs/checkout.spec.ts` (US-022, US-023, US-026, US-028, US-034 "Planned for Day 4" cases only)
    - One `test()` per in-scope TC-022-*, TC-023-*, TC-026-*, TC-028-*, TC-034-*, title starting with its exact TST-004 ID
    - _Requirements: 5.1, 5.2, 5.3_

  - [x] 13.2 Create `tests/specs/order-complete.spec.ts` (US-030, US-031 "Planned for Day 4" cases only)
    - One `test()` per in-scope TC-030-*, TC-031-*, title starting with its exact TST-004 ID
    - Apply the PROGRESS.md implementation note for US-029/related destination checks if a relevant assertion appears in these stories' existing TST-004 text (assert the documented destination exactly as TST-004 states it; do not infer or change it)
    - _Requirements: 5.1, 5.2, 5.3_

  - [ ]* 13.3 Write unit tests for checkout field-validation edge cases
    - Cover empty first name/last name/postal code error-message cases already specified in TST-004
    - _Requirements: 5.1_

- [ ] 14. Checkpoint — story-area specs
  - Ensure all tests pass, ask the user if questions arise.

- [x] 15. Implement the cart-totals specs (structural + 63-row data-driven)
  - [x] 15.1 Create `tests/specs/cart-totals.spec.ts` (US-027 structural cases TC-027-02 to TC-027-05; TC-027-01 excluded as Manual)
    - One `test()` per in-scope structural TC-027-* case, title starting with its exact TST-004 ID
    - _Requirements: 5.1, 5.2, 5.3_

  - [x] 15.2 Create `tests/specs/cart-totals.data.spec.ts` iterating `CART_COMBINATIONS`
    - One `test()` per row (63 total), title `${row.id} cart total for [...]`; uses `preloadCart`, navigates to the checkout overview, and asserts item total/tax/total in cents against the row's expected values
    - Wrap only `TC-027-C62` in `expectUnlessFixed`; all other 62 rows run the plain assertion
    - _Requirements: 5.1, 5.4, 6.4, 7.1, 7.2_

  - [ ]* 15.3 Write unit/example tests cross-checking all 63 `CART_COMBINATIONS` rows against TST-004's transcribed figures
    - One-time fixture-level check (not a property test) that every row's three totals match TST-004 §3 verbatim, run at suite-load time
    - _Requirements: 5.4_

- [ ] 16. Checkpoint — cart-totals specs
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 17. Implement the traceability reconciliation script
  - Create `tests/scripts/check-traceability.ts`: parses TST-004's "Planned for Day 4" IDs (77 story-level headings + 63 `TC-027-Cnn` rows = 140) from the docs file, extracts every Playwright test title's leading `TC-\S+` token from the specs, and asserts set equality in both directions (every planned ID has exactly one Automated_Test; no Automated_Test exists for an ID that isn't planned)
  - Add an `npm run verify:traceability` script in `tests/package.json` that runs it
  - This script only reads TST-004 and the spec files; it does not modify TST-004 or TST-005 (Requirement 10.2, 10.3)
  - _Requirements: 5.1, 5.2, 5.3, 8.3_

- [ ] 18. Implement the GitHub Actions CI workflow
  - Create `.github/workflows/playwright.yml` per design.md: triggers on push/PR to `main`; `working-directory: tests`; checkout, Node 20 setup with npm cache, `npm ci`, `npx playwright install --with-deps chromium`, run tests with all 6 `SAUCE_USERNAME_*` and `SAUCE_PASSWORD` sourced from `secrets.*` only (never plain text) and `RUN_ID` set to `github.run_id`, then `actions/upload-artifact` for `tests/playwright-report/` and `tests/test-results/` with `if: always()`
  - No deployment, release, or publishing steps (Requirement 10.4)
  - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 10.4_

- [ ] 19. Checkpoint — CI and traceability
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 20. Final verification
  - Run the full Playwright suite once locally and confirm it executes without configuration errors
  - Run `npm run verify:traceability` and confirm zero missing and zero extra IDs against TST-004's 140 "Planned for Day 4" entries (77 story-level + 63 cart rows)
  - Confirm `.github/workflows/playwright.yml` is syntactically valid YAML and matches design.md's structure
  - Count the Automated_Tests produced (story-level specs + 63 data-driven cart rows) and confirm the total is exactly 140
  - Present the run results, the traceability check output, and the confirmed count of 140 to Ayushi Singh before Day 4 is considered done
  - _Requirements: 5.1, 5.2, 5.3, 8.3, 9.5, 9.6_

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP; core implementation tasks (unmarked) are never skipped.
- Every `test()` title begins with its exact TST-004 ID, copied verbatim from TST-004's heading or §3 row ID, so traceability does not depend on filename or story grouping.
- No task adds, edits, or removes a TST-004 or TST-005 test case, field, or section (Requirement 10.2, 10.3) — tasks 17 and 20 only read TST-004 to check it, never write to it.
- No task hardcodes a Special_Test_User username or the shared password anywhere; every credential is read from an environment variable via `fixtures/env.ts`, or from `secrets.*` in the CI workflow (Requirement 2; security steering rule).
- The authoritative Day 4 scope count is 140 Automated_Tests (77 story-level "Planned for Day 4" cases + 63 `TC-027-Cnn` rows), per design.md's mechanical recount — not the "134" figure in requirements.md's introduction, which described the test basis rather than this count.
- Jira/defect-tracker integration, TST-004 §4/6/7/8/9, and TST-005 stay out of scope (Requirement 10.1, 10.2), as do any load/performance/penetration tests (security/testing steering rules).

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1"] },
    { "id": 1, "tasks": ["2.1", "2.2"] },
    { "id": 2, "tasks": ["4", "5.1"] },
    { "id": 3, "tasks": ["5.2", "5.3", "5.4", "6.1", "7.1"] },
    { "id": 4, "tasks": ["6.2", "7.2", "8", "10"] },
    { "id": 5, "tasks": ["11.1", "11.2", "12.1", "12.2", "13.1", "13.2", "15.1", "15.2"] },
    { "id": 6, "tasks": ["11.3", "12.3", "13.3", "15.3", "17"] },
    { "id": 7, "tasks": ["18"] },
    { "id": 8, "tasks": ["20"] }
  ]
}
```
