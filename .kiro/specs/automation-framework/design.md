# Design Document

## Overview

This spec builds the Day 4 Playwright + TypeScript automation framework for the Swag Labs store and automates the subset of TST-004's test cases whose "Automation" field reads "Planned for Day 4". The framework is real project code (not a documentation deliverable): a Playwright Test project with page objects, fixtures, a data module, custom outcome handling for known defects, and a GitHub Actions CI pipeline.

**Scope count, resolved mechanically from TST-004 v0.1 (Draft):**

TST-004 currently contains:
- **82** story-level test cases (level-4 headings `#### TC-nnn-nn`), of which:
  - **77** have an Automation field reading "Planned for Day 4" (with or without a parenthetical qualifier, e.g. "expected to fail", "one cookie edit, no loops").
  - **5** have an Automation field reading "Manual" (TC-002-06, blocked on OI-07; TC-027-01, needs human visual judgement; TC-035-02, TC-035-03, TC-035-04, each needs a 30-minute idle/active period).
- **63** data-driven cart rows (`TC-027-C01` to `TC-027-C63`) in the §3 cart-combination table. None of these carries its own per-row Automation field; the surrounding §3 text states the whole table "is written... so a test run shows which carts produce the error when they are actually run on Day 4," so all 63 are in scope for Day 4.

**Total in scope for Day 4 ("Planned for Day 4"): 77 + 63 = 140 Automated_Tests.**

This is higher than the "134" figure asserted in this spec's own requirements.md introduction. That figure was a description of the test basis, not a value re-derived from TST-004 in this design, and requirements.md is approved and is not being edited. The actual, mechanically-counted scope per Requirement 5.1 ("one Automated_Test for each In_Scope_Test_Case whose TST-004 'Automation' field reads 'Planned for Day 4'") is **140**, and that is the number the Framework's tasks will build against. This discrepancy is flagged for the Human_Owner per Requirement 5.4 (gap/ambiguity in an existing TST-004-derived figure) rather than silently resolved by changing either document. The design, tasks, and the traceability check in this document all use 140 as the authoritative, re-derivable scope count.

End-to-end journeys (TC-E2E-nn) do not exist in TST-004 yet (confirmed: zero `TC-E2E-` headings in the file) and so are correctly excluded, matching the open question already recorded in requirements.md.

## Architecture

```mermaid
graph TD
    subgraph "tests/ (Playwright project root)"
        CFG[playwright.config.ts]
        ENV[.env.example]
        subgraph pages["pages/ (Page Objects)"]
            P1[LoginPage]
            P2[ProductsPage]
            P3[ProductDetailPage]
            P4[CartPage]
            P5[CheckoutStepOnePage]
            P6[CheckoutStepTwoPage]
            P7[CheckoutCompletePage]
        end
        subgraph fixtures["fixtures/"]
            F1[auth.fixture.ts]
            F2[cart.fixture.ts]
            F3[env.fixture.ts / env.ts]
        end
        subgraph data["data/"]
            D1[reference-catalogue.ts]
            D2[cart-combinations.ts]
        end
        subgraph lib["lib/"]
            L1[expectedToFail.ts]
            L2[money.ts]
        end
        subgraph specs["specs/ (one file per US story)"]
            S1[login.spec.ts]
            S2[...]
            S3[cart-totals.spec.ts]
        end
    end
    ENV -.->|documents shape of| F3
    F3 -->|validated before| CFG
    F1 --> specs
    F2 --> specs
    D1 --> L2
    D2 --> S3
    L2 --> S3
    L1 --> specs
    specs -->|produces| REPORT[Test_Report: JSON + HTML]
    CFG -->|reporters| REPORT
```

### Repository layout

The repo root already holds non-code deliverables (`docs/`, `.kiro/`, `interview-notes/`, `PROGRESS.md`). The Playwright project lives in a dedicated **`tests/`** subfolder at the repo root, not scattered at the root alongside those folders.

**Decision: `tests/` subfolder, not root.** Reasons:
- The repo root is already a documentation workspace (business analysis, test design docs, AI governance log). Dropping `node_modules/`, `playwright.config.ts`, `package.json`, and a TypeScript toolchain at the root would mix a code project into a docs project and make root-level tooling (gitignore, editor config) harder to reason about.
- A single subfolder gives the Playwright project its own `package.json`, so CI steps (`npm ci`, `npx playwright install`) run scoped to `tests/` without affecting anything else in the repo.
- `tests/` (plural, matching Playwright's own default `tests/` convention and `testDir` config) is clearer than `automation/` or `e2e/` for a repo that otherwise has no other code.

```
AI_SauceDemo/
├── docs/                      (unchanged)
├── .kiro/                     (unchanged)
├── interview-notes/           (unchanged, private)
├── PROGRESS.md                (unchanged, private)
└── tests/                     (NEW — this spec)
    ├── package.json
    ├── tsconfig.json
    ├── playwright.config.ts
    ├── .env.example           (committed, placeholder values)
    ├── .env                   (gitignored, real values — never committed)
    ├── pages/
    │   ├── LoginPage.ts
    │   ├── ProductsPage.ts
    │   ├── ProductDetailPage.ts
    │   ├── CartPage.ts
    │   ├── CheckoutStepOnePage.ts
    │   ├── CheckoutStepTwoPage.ts
    │   └── CheckoutCompletePage.ts
    ├── fixtures/
    │   ├── env.ts              (fail-fast env var loader/validator)
    │   ├── auth.fixture.ts     (per-Special_Test_User login fixtures)
    │   └── cart.fixture.ts     (cart-preload helper for TC-027-Cnn)
    ├── data/
    │   ├── reference-catalogue.ts
    │   └── cart-combinations.ts (the 63-row table as data)
    ├── lib/
    │   ├── money.ts            (item total / tax / total calculator)
    │   ├── expectedToFail.ts   (5-category outcome wrapper)
    │   └── tst004-reporter.ts  (custom Playwright reporter)
    └── specs/
        ├── login.spec.ts              (US-001, US-002, US-004, US-006, US-007, US-035)
        ├── access-control.spec.ts     (US-005)
        ├── products.spec.ts           (US-008, US-012)
        ├── cart.spec.ts               (US-014, US-015, US-016, US-017, US-019, US-021)
        ├── checkout.spec.ts           (US-022, US-023, US-026, US-028, US-034)
        ├── cart-totals.spec.ts        (US-027: TC-027-01 excluded as Manual; TC-027-02..05)
        ├── cart-totals.data.spec.ts   (the 63 TC-027-Cnn data-driven cases)
        └── order-complete.spec.ts     (US-030, US-031)
```

The `.env.example` lives inside `tests/` (next to the `package.json` that defines the project it configures), not at the repo root, since the Playwright project is the only thing that reads it.

## Components and Interfaces

### Page Objects

One class per store page, matching Requirement 1.4. Each exposes locators as private/readonly fields and actions as public methods; no test file reaches into another page's internals.

**Selector strategy (Requirement 1.6–1.8), applied uniformly:**
1. `data-test` attribute first: `page.locator('[data-test="..."]')` or Playwright's `getByTestId()` (after configuring `testIdAttribute: 'data-test'` in `playwright.config.ts`, since SauceDemo's attribute is `data-test`, not Playwright's default `data-testid`).
2. Role/label second: `page.getByRole('button', { name: 'Login' })`.
3. CSS/XPath last resort, **always paired with a comment**:
   ```ts
   // No data-test or accessible role identifies the per-row "Remove" button
   // uniquely when two products share a name (problem_user degraded state);
   // falls back to a CSS selector scoped to the row container. (Requirement 1.8)
   private removeButtonInRow(row: Locator) {
     return row.locator('.cart_button'); // CSS fallback, see comment above
   }
   ```
   This pattern (comment immediately above the locator, citing *why* steps 1–2 didn't apply) makes every fallback auditable by grep: `grep -B2 "CSS fallback\|XPath fallback"` surfaces every exception in the codebase for review.

| Page Object | Key methods / locators |
|---|---|
| `LoginPage` | `goto()`, `login(username, password)`, `errorMessage` locator, `dismissError()` |
| `ProductsPage` | `addToCart(productName)`, `removeFromCart(productName)`, `cartBadgeCount()`, `productPrice(productName)`, `productImageSrc(productName)`, `openProduct(productName)`, `openCart()`, `openMenu()`, `logout()` |
| `ProductDetailPage` | `addToCart()`, `removeFromCart()`, `price()`, `backToProducts()` |
| `CartPage` | `items()` (returns `{name, description, price, quantity}[]`), `removeItem(productName)`, `checkout()`, `continueShopping()` |
| `CheckoutStepOnePage` | `fillDetails(firstName, lastName, postalCode)`, `continue_()`, `fieldErrorMessage()` |
| `CheckoutStepTwoPage` | `items()`, `itemTotal()`, `tax()`, `total()`, `paymentInfo()`, `shippingInfo()`, `finish()` |
| `CheckoutCompletePage` | `thankYouMessage()`, `dispatchMessage()`, `backHome()` |

Each page object receives a Playwright `Page` in its constructor (standard Playwright Test page-object pattern); none of them create their own `Page` or `BrowserContext`, so Requirement 3.2 (no opt-out of fresh context) holds structurally — a page object physically cannot start a new context.

### Fixtures

**Login fixture: one parameterized fixture, not six separate ones.** Requirement 6.1 asks for a login fixture "for each" of the 5 loginable Special_Test_Users. Rather than writing five near-identical fixture functions, the design uses **one fixture factory parameterized by username**, exposed as five named fixtures through Playwright's `test.extend()`:

```ts
// fixtures/auth.fixture.ts
type AuthFixtures = {
  standardUserPage: Page;
  problemUserPage: Page;
  performanceGlitchUserPage: Page;
  errorUserPage: Page;
  visualUserPage: Page;
};

async function loginAs(username: string, { page }: { page: Page }, use: (p: Page) => Promise<void>) {
  const password = requiredEnv('SAUCE_PASSWORD');
  await page.goto('/');
  await new LoginPage(page).login(username, password);
  await use(page);
}

export const test = base.extend<AuthFixtures>({
  standardUserPage: async ({ page }, use) => loginAs(requiredEnv('SAUCE_USERNAME_STANDARD'), { page }, use),
  problemUserPage: async ({ page }, use) => loginAs(requiredEnv('SAUCE_USERNAME_PROBLEM'), { page }, use),
  performanceGlitchUserPage: async ({ page }, use) => loginAs(requiredEnv('SAUCE_USERNAME_PERF_GLITCH'), { page }, use),
  errorUserPage: async ({ page }, use) => loginAs(requiredEnv('SAUCE_USERNAME_ERROR'), { page }, use),
  visualUserPage: async ({ page }, use) => loginAs(requiredEnv('SAUCE_USERNAME_VISUAL'), { page }, use),
});
```

**Justification:** a single generic `loginAs(username)` helper would let a test file pass an arbitrary string, defeating the point of named, discoverable fixtures and making it easy to typo a username inline (reintroducing the literal-credential problem Requirement 2.1 forbids). Five named fixtures built from one shared factory function give both: no duplicated login logic, and a closed, typo-proof set of options at the call site (`test('...', async ({ problemUserPage }) => ...)`).

`locked_out_user` (Requirement 6.5) gets a credentials entry in the same env-var/data pattern (`SAUCE_USERNAME_LOCKED`) but **no** `lockedOutUserPage` fixture, since login never completes for this user (TC-004-01 asserts the login page stays shown); tests for it call `LoginPage.login()` directly and assert on the login page itself.

**Reference_Catalogue data module** (`data/reference-catalogue.ts`): a plain array of the 6 products with name, description, and price in cents (not floating-point dollars — see Correctness Properties, DEF-008 is a floating-point rounding defect, so the calculator must not repeat it):

```ts
export const REFERENCE_CATALOGUE = [
  { name: 'Sauce Labs Backpack', priceCents: 2999 },
  { name: 'Sauce Labs Bike Light', priceCents: 999 },
  { name: 'Sauce Labs Bolt T-Shirt', priceCents: 1599 },
  { name: 'Sauce Labs Fleece Jacket', priceCents: 4999 },
  { name: 'Sauce Labs Onesie', priceCents: 799 },
  { name: 'Test.allTheThings() T-Shirt (Red)', priceCents: 1599 },
] as const;
```

**Cart-preload fixture/helper** (`fixtures/cart.fixture.ts`) for the 63 `TC-027-Cnn` cases: a function `preloadCart(page, productNames: string[])` that, given an authenticated page on the Products page, adds each named product via `ProductsPage.addToCart()` in sequence. It is a plain async helper (not a Playwright fixture object) because it needs a parameter (which products) that varies per data row — Playwright fixtures are better suited to zero-argument, test-wide setup, while a helper function composes naturally with the data-driven `for (const row of CART_COMBINATIONS)` loop.

**Environment-variable loading and fail-fast validation (Requirement 2.3):** a single module, `fixtures/env.ts`, exports `requiredEnv(name: string): string`, which throws a descriptive error (`Missing required environment variable: SAUCE_USERNAME_STANDARD`) if `process.env[name]` is unset or empty. Critically, this module is imported and called **at the top of `playwright.config.ts`** (which Playwright loads and evaluates before launching any browser or worker process), not lazily inside a fixture:

```ts
// playwright.config.ts
import { requiredEnv, REQUIRED_ENV_VARS } from './fixtures/env';

REQUIRED_ENV_VARS.forEach(requiredEnv); // throws synchronously if any are missing
export default defineConfig({ /* ... */ });
```

This guarantees the check runs, and can fail, before Playwright's test runner reaches the point of launching Chromium — satisfying "before any browser is launched" literally, not just "early in the first test."

### Fresh context enforcement (Requirement 3)

Playwright Test already creates a new, isolated `BrowserContext` (hence fresh cookies/local storage/session storage) for every `test()` by default, and a fresh context again on every retry. The design relies on this default rather than re-implementing it, but makes that reliance explicit and verified rather than assumed:

- `playwright.config.ts` does **not** set `storageState` globally (which would pre-seed every context with shared cookies) and does **not** set `testIsolation: false` (the one setting that would turn this default off). A code comment at that point in the config states: *"Do not set storageState or testIsolation: false here — Requirement 3 depends on Playwright's default per-test context isolation."*
- No fixture or page object calls `context.storageState()` to persist state between tests, and no test file calls `test.use({ storageState: ... })` with a shared file.
- A small smoke spec, `specs/_context-isolation.smoke.spec.ts`, directly verifies the property rather than trusting the absence of config: one test sets a distinctive `localStorage` value and cookie; a second, independent test (same file, run in the same worker) asserts neither is present. This is the one deliberate exception to "don't write a redundant test for a framework default" — it exists because AI-011 (Day 1 incident, leftover state breaking logins) is the whole reason Requirement 3 exists, so the enforcement is checked, not assumed.

### Expected-to-fail representation (Requirement 7)

Playwright natively only has pass / fail / skip / timedOut / interrupted. Requirement 7 needs 5 reportable categories:

1. Ordinary pass
2. Regression (ordinary, unmarked failure)
3. expected-failure-confirmed (marked expected-to-fail, and it did fail, matching recorded behaviour)
4. expected-failure-not-reproduced (marked expected-to-fail, but it passed — site may be fixed)
5. possible-new-defect (marked expected-to-fail, it failed, but the evidence doesn't match the recorded "Observed behaviour")

**Mechanism: a custom assertion wrapper, not `test.fail()`.** Playwright's built-in `test.fail()` only distinguishes "fail" from "expected fail" as a single boolean — it cannot separately report categories 4 and 5 above, and an "expected failure" that Playwright itself swallows would be invisible to the custom reporter needed for Requirement 8.4. Instead:

```ts
// lib/expectedToFail.ts
export interface KnownDefectInfo {
  defId: string;             // e.g. 'DEF-008'
  observedBehaviour: string; // copied from TST-004's "Observed behaviour" field
}

export async function expectUnlessFixed(
  testInfo: TestInfo,
  defect: KnownDefectInfo,
  assertion: () => Promise<void>,
  evidenceOnFailure: () => Promise<string>,
) {
  testInfo.annotations.push({ type: 'known-defect', description: defect.defId });
  try {
    await assertion(); // the normal, Acceptance_Criterion-based assertion
    // Assertion PASSED even though marked expected-to-fail:
    testInfo.annotations.push({ type: 'outcome', description: 'expected-failure-not-reproduced' });
  } catch (err) {
    const evidence = await evidenceOnFailure();
    if (evidenceMatches(evidence, defect.observedBehaviour)) {
      testInfo.annotations.push({ type: 'outcome', description: 'expected-failure-confirmed' });
      return; // swallow: Playwright reports this test as PASSED (Requirement 7.1)
    } else {
      testInfo.annotations.push({ type: 'outcome', description: 'possible-new-defect' });
      throw err; // re-throw: Playwright reports this test as FAILED, distinctly annotated
    }
  }
}
```

How this maps onto Playwright's primitives, explicitly:

| Requirement 7 category | What `expectUnlessFixed` does | Playwright's native outcome | How it's distinguished in the report |
|---|---|---|---|
| Ordinary pass | n/a — test doesn't use this wrapper | `passed` | No `known-defect` annotation present |
| Regression | n/a — test doesn't use this wrapper, assertion throws | `failed` | No `known-defect` annotation present (Requirement 7.5) |
| expected-failure-confirmed | catches the throw, evidence matches, swallows it | `passed` | `known-defect` annotation **present** + `outcome=expected-failure-confirmed` annotation |
| expected-failure-not-reproduced | assertion did not throw | `passed` | `known-defect` annotation present + `outcome=expected-failure-not-reproduced` |
| possible-new-defect | catches the throw, evidence does not match, re-throws | `failed` | `known-defect` annotation present + `outcome=possible-new-defect` |

Playwright's own pass/fail is therefore only ever a 2-way signal; the 5-way classification lives entirely in `testInfo.annotations`, which both the built-in JSON/HTML reporters and the custom reporter (below) can read and surface. This keeps CI's go/no-go signal (Requirement 9.6) binary and correct — a `possible-new-defect` is a real Playwright `failed`, so it fails the build; an `expected-failure-confirmed` is a real Playwright `passed`, so it doesn't — while still being distinguishable after the fact.

`evidenceMatches()` starts as a simple substring/keyword check (e.g. does the actual error text or captured page text contain the key phrase from "Observed behaviour") with a documented limitation that it is a heuristic, not exact-string equality, since actual page text may include minor formatting differences from the TST-004 prose description.

## Data Models

```ts
// data/cart-combinations.ts
export interface CartCombinationCase {
  id: string;              // 'TC-027-C01' .. 'TC-027-C63'
  products: string[];       // names, matching REFERENCE_CATALOGUE entries
  expectedItemTotalCents: number;
  expectedTaxCents: number;
  expectedTotalCents: number;
  expectedToFail?: { defId: string; observedBehaviour: string }; // only C62
}

export const CART_COMBINATIONS: CartCombinationCase[] = [
  { id: 'TC-027-C01', products: ['Sauce Labs Bike Light'], expectedItemTotalCents: 999, expectedTaxCents: 80, expectedTotalCents: 1079 },
  // ... C02 - C61 generated the same way, transcribed directly from TST-004 §3 ...
  {
    id: 'TC-027-C62',
    products: ['Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'],
    expectedItemTotalCents: 11995, expectedTaxCents: 960, expectedTotalCents: 12955,
    expectedToFail: { defId: 'DEF-008', observedBehaviour: 'Item total shown as a floating-point value such as "$119.94999999999999" instead of $119.95' },
  },
  { id: 'TC-027-C63', products: ['Sauce Labs Bike Light', 'Sauce Labs Bolt T-Shirt', 'Sauce Labs Onesie', 'Test.allTheThings() T-Shirt (Red)', 'Sauce Labs Backpack', 'Sauce Labs Fleece Jacket'], expectedItemTotalCents: 12994, expectedTaxCents: 1040, expectedTotalCents: 14034 },
];
```

All 63 rows are **transcribed verbatim from the TST-004 §3 table** (same product lists, same dollar figures converted to integer cents), not recomputed or re-derived — Requirement 5.4 forbids silently writing new expected results, so this data module is a direct, checkable copy of the existing table, not a new calculation. The anchor values TST-004 §3 calls out (C04: $7.99/$0.64/$8.63; C63: $129.94/$10.40/$140.34) and the DEF-008 row (C62 only) are the first manual cross-check when this file is authored.

**Test data model for the custom reporter** (consumed from `testInfo.annotations` at report-generation time):

```ts
interface Tst004ReportEntry {
  tst004Id: string;          // from a required 'tst004-id' annotation on every test
  specialTestUser: string;   // from test title or an annotation
  outcome: 'pass' | 'regression' | 'expected-failure-confirmed'
         | 'expected-failure-not-reproduced' | 'possible-new-defect';
  durationMs: number;
  knownDefectId?: string;
}
```

## Test file organization and naming

**Decision: group by story area into a handful of spec files, not strictly one file per story, but every `test()` title still carries its TST-004 ID literally.** A rigid one-file-per-US-story mapping (23 files, several with only 1–2 tests) adds navigation overhead for little benefit; grouping closely related stories that share setup (e.g. all of US-014/015/016/017/019/021 operate on the cart) reduces duplicated `beforeEach` setup. Traceability (Requirement 8.3) is preserved **not** by the filename but by a strict naming convention on the test title itself:

```ts
test('TC-001-01 Valid login reaches the Products page', async ({ page }) => { ... });
test('TC-012-04 Add to cart fails for 3 products (problem_user)', async ({ problemUserPage }) => { ... });
```

Every `test()` title starts with the exact TST-004 ID (`TC-nnn-nn`, or `TC-027-Cnn` for the data-driven cases), copied verbatim from TST-004's heading. This makes traceability mechanically checkable (a script can regex-extract `/^TC-[\w-]+/` from every title and diff it against the IDs extracted from TST-004) regardless of which file a test lives in, which is the property Requirement 8.3 actually asks for ("a reference back to its TST-004 test case ID... so results can be traced... without re-deriving the mapping").

| Spec file | TST-004 stories covered |
|---|---|
| `specs/login.spec.ts` | US-001, US-002, US-004, US-006, US-007, US-035 |
| `specs/access-control.spec.ts` | US-005 |
| `specs/products.spec.ts` | US-008, US-012 |
| `specs/cart.spec.ts` | US-014, US-015, US-016, US-017, US-019, US-021 |
| `specs/checkout.spec.ts` | US-022, US-023, US-026, US-028, US-034 |
| `specs/cart-totals.spec.ts` | US-027 structural cases TC-027-02 to TC-027-05 (TC-027-01 excluded: Manual) |
| `specs/cart-totals.data.spec.ts` | US-027 data-driven: the 63 `TC-027-Cnn` rows |
| `specs/order-complete.spec.ts` | US-030, US-031 |

## The 63-cart data-driven tests (TC-027-Cnn)

`data/cart-combinations.ts` (above) holds the 63 rows as a typed array. `specs/cart-totals.data.spec.ts` iterates it with a single parameterized test body:

```ts
for (const row of CART_COMBINATIONS) {
  test(`${row.id} cart total for [${row.products.join(', ')}]`, async ({ standardUserPage }) => {
    await preloadCart(standardUserPage, row.products);
    const checkoutTwo = await goToCheckoutOverview(standardUserPage);

    const run = async () => {
      expect(toCents(await checkoutTwo.itemTotal())).toBe(row.expectedItemTotalCents);
      expect(toCents(await checkoutTwo.tax())).toBe(row.expectedTaxCents);
      expect(toCents(await checkoutTwo.total())).toBe(row.expectedTotalCents);
    };

    if (row.expectedToFail) {
      await expectUnlessFixed(testInfo, row.expectedToFail, run, async () => checkoutTwo.itemTotal());
    } else {
      await run();
    }
  });
}
```

This produces exactly 63 Playwright tests (one `test()` call per loop iteration, Playwright enumerates them individually in the report), each titled with its own `TC-027-Cnn` ID. Only `TC-027-C62`'s row carries `expectedToFail`, so it is the only one of the 63 wrapped in `expectUnlessFixed`; the other 62 run the plain assertion and are reported as an ordinary pass or, if the arithmetic is ever wrong for a different reason, a Regression — exactly matching TST-004 §3's note that "the other 62 rows have unknown status for this defect and are not marked Expected to fail."

## Reporting (Requirement 8)

**Reporters configured in `playwright.config.ts`:**

```ts
reporter: [
  ['json', { outputFile: `test-results/run-${process.env.RUN_ID ?? Date.now()}.json` }],
  ['html', { outputFolder: `playwright-report/${process.env.RUN_ID ?? Date.now()}`, open: 'never' }],
  ['./lib/tst004-reporter.ts'], // custom reporter, below
],
```

- **Machine-readable (Requirement 8.1):** Playwright's built-in `json` reporter, which already includes each test's title (containing the TST-004 ID), the project/annotations (Special_Test_User, outcome category, duration).
- **Human-readable (Requirement 8.2):** Playwright's built-in `html` reporter, generated for the same run.
- **TST-004 traceability (Requirement 8.3):** satisfied by the title convention above; no separate ID-mapping file is needed because the ID is already the first token of every test title in both built-in reports.
- **5-category labeling (Requirement 8.4):** the built-in reporters alone only show pass/fail/skipped. `lib/tst004-reporter.ts` is a small **custom reporter** (implementing Playwright's `Reporter` interface) that runs alongside the built-in ones; on `onTestEnd`, it reads `test.annotations` for the `outcome` annotation (set by `expectUnlessFixed`, or defaulted to `pass`/`regression` for unmarked tests based on `result.status`) and writes a flat `test-results/tst004-outcomes-<runId>.json`:
  ```json
  [{ "tst004Id": "TC-027-C62", "outcome": "expected-failure-confirmed", "knownDefectId": "DEF-008", "durationMs": 842 }]
  ```
  This file is the authoritative source for the 5-category breakdown; the HTML report remains useful for human skimming (a Playwright `passed` row is still visibly green even when it's an `expected-failure-confirmed`), and a short custom HTML summary table (grouping by the 5 categories) is generated from the same JSON for convenience, satisfying "human-readable" for this specific requirement without replacing Playwright's own HTML report.
- **Artifact retention (Requirement 8.5):** every reporter output path above is namespaced by `RUN_ID` (CI sets this to the GitHub Actions `run_id`; local runs default to a timestamp), so no run's report overwrites another's on disk.

## CI pipeline (Requirement 9)

`.github/workflows/playwright.yml`:

```yaml
name: Playwright Tests
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: tests
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
          cache-dependency-path: tests/package-lock.json
      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - name: Run Playwright tests
        env:
          SAUCE_USERNAME_STANDARD: ${{ secrets.SAUCE_USERNAME_STANDARD }}
          SAUCE_USERNAME_LOCKED: ${{ secrets.SAUCE_USERNAME_LOCKED }}
          SAUCE_USERNAME_PROBLEM: ${{ secrets.SAUCE_USERNAME_PROBLEM }}
          SAUCE_USERNAME_PERF_GLITCH: ${{ secrets.SAUCE_USERNAME_PERF_GLITCH }}
          SAUCE_USERNAME_ERROR: ${{ secrets.SAUCE_USERNAME_ERROR }}
          SAUCE_USERNAME_VISUAL: ${{ secrets.SAUCE_USERNAME_VISUAL }}
          SAUCE_PASSWORD: ${{ secrets.SAUCE_PASSWORD }}
          RUN_ID: ${{ github.run_id }}
        run: npx playwright test
      - name: Upload Test_Report artifact
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: test-report-${{ github.run_id }}
          path: |
            tests/playwright-report/
            tests/test-results/
          retention-days: 30
```

- **Triggers (9.1):** push to `main`, pull request targeting `main`.
- **Steps (9.2):** checkout, Node setup with npm cache, `npm ci` (clean, reproducible install from the lockfile per the security steering rule on pinned dependencies), Playwright browser install, test run, artifact upload.
- **Secrets (9.3):** every `SAUCE_USERNAME_*` and `SAUCE_PASSWORD` value comes from `secrets.*`, i.e. GitHub's encrypted repository secrets store, injected only as job-step environment variables — never written into the YAML as plain text, matching Requirement 2 and the global security steering rule against hardcoded credentials. `.env` itself is never used in CI; only in local development.
- **Artifact publishing (9.4):** `actions/upload-artifact`, `if: always()` so a failing run still uploads its report (a Regression is exactly when the report is most needed).
- **Workflow status (9.5, 9.6):** `npx playwright test` exits non-zero if any Playwright test is `failed` or `timedOut`. Because `expectUnlessFixed` swallows a confirmed known-defect failure into a Playwright `passed`, an `expected-failure-confirmed` outcome does **not** make `playwright test` exit non-zero, so it does not fail the job — while a `possible-new-defect` (re-thrown) or an ordinary `Regression` does. The job's own pass/fail, which GitHub surfaces directly on the PR, is therefore already correct with no extra step needed: it's a direct consequence of the Requirement 7 design, not a separate CI-level rule.

## Scope resolution

Resolved above in Overview: **140** Automated_Tests are in scope for "Planned for Day 4" (77 story-level + 63 cart rows), against TST-004 v0.1 as it stands today. This number, not requirements.md's descriptive "134", is what the tasks phase should use as its target count, and the discrepancy is noted there as a flag for the Human_Owner rather than a silent correction to either document.

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Most of this framework is Playwright project wiring (page objects, fixtures, CI YAML) that is better verified by smoke checks and the reconciliation check described in Testing Strategy than by property-based testing — there's no "for all inputs" to state about a `playwright.config.ts` file. Three pieces of this framework, however, are pure functions with real input spaces where property-based testing (PBT) adds genuine value over a handful of examples, identified in the prework analysis above:

### Property 1: Fail-fast credential validation rejects every incomplete environment

*For any* non-empty subset of the required credential environment variable names that is absent from the environment (with the rest present and non-empty), validating the environment SHALL throw an error before returning, and that error's message SHALL name at least one of the actually-missing variables.

**Validates: Requirements 2.3**

### Property 2: Cart total/tax/total arithmetic is correct for every Reference_Catalogue combination

*For any* non-empty subset of the 6 Reference_Catalogue products, computing the item total, tax, and order total from that subset SHALL satisfy: item total (in cents) equals the exact integer sum of the subset's prices; tax (in cents) equals 8% of the item total rounded to the nearest cent; total (in cents) equals item total plus tax; and formatting any of the three as dollars SHALL always show exactly 2 decimal places, for every one of the 63 possible non-empty subsets (not just the 63 rows transcribed from TST-004 §3, but the general rule those 63 rows are instances of).

**Validates: Requirements 6.3, 5.1**

### Property 3: Expected-to-fail outcome classification is total and matches Requirement 7's mapping

*For any* combination of (test is marked expected-to-fail: yes/no) × (the wrapped assertion passes/throws) × (when it throws, whether the captured evidence matches the recorded "Observed behaviour" text: yes/no), classifying the outcome SHALL return exactly one of the 5 Requirement 7 categories (ordinary pass, Regression, expected-failure-confirmed, expected-failure-not-reproduced, possible-new-defect), and SHALL return the specific category the acceptance criteria name for that combination (e.g. unmarked + throws → Regression; marked + passes → expected-failure-not-reproduced; marked + throws + evidence matches → expected-failure-confirmed; marked + throws + evidence doesn't match → possible-new-defect; unmarked + passes → ordinary pass).

**Validates: Requirements 7.1, 7.3, 7.4, 7.5**

These three properties are independent pure functions (environment validation, money arithmetic, outcome classification) with disjoint input spaces and failure modes; no consolidation opportunity exists between them (confirmed in the property reflection step above).

## Error Handling

| Situation | Handling |
|---|---|
| Required env var missing at startup | `requiredEnv()` throws synchronously from `playwright.config.ts`, before any worker or browser process starts (Requirement 2.3). The error message names the missing variable. |
| `data-test` / role selector not found for a new element a future contributor adds | Code review convention (not runtime): PR review checks every new locator for the 3-tier selector priority and a comment on any CSS/XPath fallback (Requirement 1.6–1.8). Not an automated gate in this spec (lint-rule authoring for custom selector patterns is out of scope for Day 4; flagged as a Day-5+ improvement). |
| Fixed-delay wait (`page.waitForTimeout`) added outside the one documented exception | Requirement 4.2 asks for this to be *flagged*, not necessarily auto-blocked. Implemented as an ESLint rule (`no-restricted-syntax` targeting `waitForTimeout` calls) with an inline `eslint-disable-next-line` + comment required for the one documented TC-035-03/04 exception; CI runs `npm run lint` as an additional step before tests. |
| `evidenceMatches()` heuristic is ambiguous (partial match) | Classified as `possible-new-defect` (fail-safe default: an uncertain match is treated as needing human review, never silently folded into `expected-failure-confirmed`). |
| A TST-004 test case the tasks phase encounters is ambiguous or seems wrong while writing its Automated_Test | Per Requirement 5.4, the implementer does not invent or silently change an expected result; the task is flagged in its own PR/commit description for the Human_Owner, and the test is still written against TST-004's literal text as currently approved. |
| A credential secret is ever accidentally logged (e.g. in an assertion failure message) | Playwright's own failure output (screenshots, traces) is reviewed before being attached to a public CI artifact; `.env` stays gitignored; CI secrets are referenced only via `secrets.*`, never echoed in a workflow step. |

## Testing Strategy

**Unit/property tests (pure logic, no browser, run with the project's test runner in-process — e.g. Playwright Test's own `test()` against the plain TS modules, or a lightweight runner like `vitest`, run outside the browser-automation suite):**

- Property 1, 2, 3 above, each implemented as a **single property-based test** using **fast-check** (the standard TypeScript PBT library), configured for a minimum of 100 runs per property:
  ```ts
  import fc from 'fast-check';
  // Feature: automation-framework, Property 2: Cart total/tax/total arithmetic is correct
  // for every Reference_Catalogue combination
  test('money calculator matches arithmetic for any non-empty product subset', () => {
    fc.assert(
      fc.property(fc.subarray([...REFERENCE_CATALOGUE], { minLength: 1 }), (subset) => {
        const { itemTotalCents, taxCents, totalCents } = computeCartTotals(subset);
        expect(itemTotalCents).toBe(subset.reduce((s, p) => s + p.priceCents, 0));
        expect(taxCents).toBe(Math.round(itemTotalCents * 0.08));
        expect(totalCents).toBe(itemTotalCents + taxCents);
      }),
      { numRuns: 100 },
    );
  });
  ```
- Unit/example tests for the 5 "Manual" exclusions, the `locked_out_user` special case, and each of the 63 `CART_COMBINATIONS` rows cross-checked once against TST-004's own transcribed numbers (an example-based fixture check, run once at suite-load time, not a property).

**End-to-end/browser tests (Playwright Test, the bulk of this spec's deliverable):**

- The 77 story-level Automated_Tests and the 63 `TC-027-Cnn` data-driven Automated_Tests described above, organized per the "Test file organization and naming" section.
- A traceability reconciliation check (INTEGRATION-classified in the prework, not PBT): a small Node script (`scripts/check-traceability.ts`, run as a CI step or a `npm run verify:traceability` command) that parses TST-004's "Planned for Day 4" IDs (77 headings + 63 cart rows = 140) and the Playwright test titles' leading `TC-\S+` token, then asserts set equality in both directions — every planned ID has exactly one Automated_Test, and no Automated_Test exists for an ID that isn't planned (Requirement 5.1–5.3, 8.3).
- The context-isolation smoke spec (`_context-isolation.smoke.spec.ts`, Requirement 3) and a one-time config inspection check that `testIsolation` is not disabled and no global `storageState` is set.
- One deliberate-failure-injection check performed manually once during this spec's acceptance (not a permanent automated test): temporarily force one ordinary assertion to fail and confirm the workflow run goes red, confirming Requirement 9.6's "Regression fails the build" claim is real, not just a design-time assertion.

**Dual testing balance:** property tests cover the 3 pure functions' full input space cheaply (100+ runs each, no browser); the 140 browser-driven tests are necessarily example-based (one Playwright test per TST-004 case, as Requirement 5.1 requires one-to-one), so no additional PBT is layered on top of them — property-based testing is reserved for the framework's own internal logic (env validation, arithmetic, classification), not for the browser-driven acceptance tests themselves, which must stay one-to-one with TST-004 by requirement.
