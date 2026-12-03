# Requirements Document

## Introduction

This spec covers Day 4 of the project: building a Playwright + TypeScript automation framework for the Swag Labs store (SauceDemo) and turning the 134 test cases already written in `Test-Case-Set.md` (TST-004 v0.1, Draft) into automated tests. TST-004's 134 test cases cover every testable acceptance criterion of all 23 High-priority stories, including the full 63-cart order-total data table (TC-027-C01 to TC-027-C63) with independently verified arithmetic.

This spec does not write new test cases and does not change TST-004 or TST-005 (Traceability_Matrix). Finishing TST-004 §4/6/7/8/9 and writing TST-005 were deliberately deferred at the end of Day 3 (see `PROGRESS.md`); that gap is accepted and out of scope here. This spec builds the framework and the automated tests for the 134 test cases that already exist, following the tooling choices already decided in Test_Strategy TST-001 §6.4-§6.7 and the rules in `testing-standards.md`.

**Scope change from the original 7-day plan (decided 2026-11-16):** a continuous integration (CI) pipeline that runs the Framework's Automated_Tests on every push and pull request is now included in this spec, moved earlier from its original Day 6 slot. This was a deliberate replan, not scope creep: CI only depends on the Framework and its Automated_Tests existing, which this spec already builds, so building it now costs little extra time and gives a stronger, earlier demonstration (a pull request triggering real browser tests). Jira (or any other defect-tracker) integration stays on Day 6 as originally planned, because it depends on real, varied test failures from an actual Test_Run to be meaningful, and no Test_Run has happened yet.

## Glossary

- **Framework**: The Playwright Test + TypeScript project this spec builds: configuration, page objects, fixtures, data, and automated test files.
- **Automated_Test**: A Playwright Test `test()` that automates one TST-004 test case (one TC-nnn-nn, or one TC-027-Cnn row, or one TC-E2E-nn when in scope).
- **Page_Object**: A TypeScript class representing one page of the store (e.g. Login, Products, Cart, Checkout steps), exposing actions and element locators to tests.
- **Fixture**: A Playwright Test fixture providing a ready-to-use dependency (an authenticated page, the Reference_Catalogue data, a cart pre-loaded with items) to a test, built on a fresh browser context.
- **Special_Test_User**: One of the 6 SauceDemo usernames (`standard_user`, `locked_out_user`, `problem_user`, `performance_glitch_user`, `error_user`, `visual_user`), as defined in TST-001 §6.3 and TST-003.
- **Reference_Catalogue**: The fixed list of the 6 products and their names, descriptions and prices, as defined in US-008 and used for expected values (TST-001 §6.3).
- **Known_Defect**: A defect ID (`DEF-nnn`) logged in Exploratory Session 01, as used in TST-004.
- **Expected_To_Fail_Test**: An Automated_Test for a TST-004 test case whose "Expected to fail" field is "Yes: DEF-nnn" (TST-004 §1.3).
- **Regression**: A failure of an Automated_Test that is not an Expected_To_Fail_Test, or an Expected_To_Fail_Test whose failure evidence does not match its recorded "Observed behaviour".
- **Test_Run**: One execution of the Framework's full automated suite (or a named subset) producing a Test_Report.
- **Test_Report**: The machine-readable and human-readable output of a Test_Run, listing each Automated_Test's outcome.
- **In_Scope_Test_Case**: One of the 134 TST-004 test cases (§2 story-level cases, the 63 TC-027-Cnn cart cases, and TC-027-01) whose TST-004 "Automation" field reads "Planned for Day 4" (with or without a parenthetical qualifier such as "expected to fail" or "one cookie edit, no loops").
- **CI_Pipeline**: An automated GitHub Actions workflow that checks out the repository, installs dependencies, and runs the Framework's Automated_Tests on every push and pull request against the project's main branch.
- **CI_Secret**: A credential value (a Special_Test_User's username or the shared password) stored in the GitHub repository's encrypted secrets store for use by the CI_Pipeline, never committed as plain text.

## Requirements

### Requirement 1: Project setup

**User Story:** As the automation engineer, I want a Playwright + TypeScript project set up according to the Day 4 tooling choices already fixed in TST-001, so that automated tests have a consistent, standards-compliant foundation to be added to.

#### Acceptance Criteria

1. THE Framework SHALL use Playwright Test as the test runner and TypeScript as the language for all test code, page objects, and fixtures.
2. THE Framework SHALL run against the Chromium desktop browser engine at a 1280 by 720 pixel viewport as its default project configuration (TST-001 §6.2).
3. WHERE an In_Scope_Test_Case's "Test user" is "Not applicable" (no login needed), THE Framework SHALL support running that Automated_Test without an authenticated Fixture.
4. THE Framework SHALL organize page-specific locators and actions inside one Page_Object per store page (Login, Products, Product detail, Cart, Checkout step one, Checkout step two, Checkout complete).
5. THE Framework SHALL provide login and test-data setup through Fixtures, not through duplicated setup code inside individual test files.
6. WHEN an element is located in a Page_Object or test file, THE Framework SHALL locate it using a `data-test` attribute selector first.
7. IF a `data-test` attribute is not available for an element THEN THE Framework SHALL locate that element using an accessible role or label selector.
8. IF neither a `data-test` attribute nor a role or label selector is available for an element THEN THE Framework SHALL locate that element using a CSS or XPath selector accompanied by a code comment explaining why no other selector was available.

### Requirement 2: Credentials from environment variables

**User Story:** As the automation engineer, I want every Special_Test_User's credentials read from environment variables, so that no credential value is hardcoded or committed, even though SauceDemo's password is public.

#### Acceptance Criteria

1. THE Framework SHALL read each Special_Test_User's username from an environment variable (for example `SAUCE_USERNAME_STANDARD`) rather than from a literal string in test code, a Page_Object, or a Fixture.
2. THE Framework SHALL read the shared password from the `SAUCE_PASSWORD` environment variable rather than from a literal string in test code, a Page_Object, or a Fixture.
3. IF a required credential environment variable is not set when the Framework starts THEN THE Framework SHALL fail with an error message naming the missing variable, before any browser is launched.
4. THE Framework SHALL exclude every file containing actual environment variable values (for example `.env`) from version control.
5. THE Framework SHALL provide an example environment file with placeholder values (for example `YOUR_USERNAME_HERE`) committed to version control, so a new contributor knows which variables to set.

### Requirement 3: Fresh browser context per test

**User Story:** As the automation engineer, I want every Automated_Test to start in a fresh browser context, so that no cookies, local storage, or session storage carry over between tests (TST-001 §7; Day 1 incident AI-011).

#### Acceptance Criteria

1. WHEN an Automated_Test starts, THE Framework SHALL provide it with a browser context that has no cookies, local storage, or session storage carried over from any other test.
2. THE Framework SHALL structure test configuration and Fixtures so that a test file cannot opt out of a fresh browser context per test.
3. WHEN an Automated_Test retries after a failure, THE Framework SHALL start the retry in a fresh browser context, with no state carried over from the failed attempt.

### Requirement 4: Condition-based waits only

**User Story:** As the automation engineer, I want the Framework to wait on conditions rather than fixed delays, so that tests do not read the page too early or sit idle too long (TST-001 §7; Day 1 incident AI-012).

#### Acceptance Criteria

1. THE Framework SHALL wait for an element to reach a visible, attached, or hidden state, for a URL to change, or for a count to reach an expected value, before an Automated_Test reads that element, URL, or count.
2. THE Framework's lint or code review configuration SHALL flag use of a fixed-duration wait (for example `page.waitForTimeout`) in test code, Page_Objects, or Fixtures outside of the one documented exception in Acceptance Criterion 3.
3. WHERE a test case's condition under test is itself an elapsed time period (TC-035-03 and TC-035-04, the 30-minute inactivity timeout, TST-002 note under DOD-05), THE Framework SHALL allow a time-based wait for that specific, documented case only, with a comment citing the test case ID and the reason.

### Requirement 5: Scope of test cases to automate

**User Story:** As the automation engineer, I want the Day 4 automation scope limited to the 134 test cases already written in TST-004, so that this spec does not re-derive test cases or silently expand scope.

#### Acceptance Criteria

1. THE Framework SHALL provide one Automated_Test for each In_Scope_Test_Case whose TST-004 "Automation" field reads "Planned for Day 4" (with or without a parenthetical qualifier).
2. THE Framework SHALL NOT provide an Automated_Test for a TST-004 test case whose "Automation" field reads "Manual" for any reason (needs human visual judgement, is a Not_Testable_AC, needs a timed idle or active period, or is blocked on a PO decision).
3. THE Framework SHALL NOT include a test case, acceptance criterion, or story that is not already written in TST-004 §2 as one of the 134 test cases.
4. IF this spec's tasks identify a gap, ambiguity, or apparent error in an existing TST-004 test case while implementing its Automated_Test THEN THE Framework's implementation SHALL flag the issue for the Human_Owner rather than silently writing a new or changed expected result.
5. THE Framework SHALL cover, across its Automated_Tests, every High story from US-001 through US-035 that has at least one TST-004 test case marked "Planned for Day 4" in TST-004 §2 as currently drafted.

### Requirement 6: Test data fixtures for Special_Test_Users and the Reference_Catalogue

**User Story:** As the automation engineer, I want the 6 Special_Test_Users and the Reference_Catalogue available as reusable Fixtures and data modules, so that test cases do not re-type usernames or product data.

#### Acceptance Criteria

1. THE Framework SHALL provide a login Fixture for each of the 6 Special_Test_Users that can log in (`standard_user`, `problem_user`, `performance_glitch_user`, `error_user`, `visual_user`) that returns a page already authenticated as that user.
2. THE Framework SHALL provide a data module listing the Reference_Catalogue's 6 products with their names, descriptions, and prices, for use as expected values in assertions.
3. THE Framework SHALL compute expected item totals, tax, and order totals from the Reference_Catalogue data module, never from reading the page under test, matching TST-001 §6.3 and `testing-standards.md`.
4. WHERE a test case requires a cart pre-loaded with specific items (for example the TC-027-Cnn cart combinations), THE Framework SHALL provide a Fixture or helper that adds the Reference_Catalogue items for that cart combination before the test's assertions run.
5. THE Framework SHALL represent `locked_out_user`'s credentials in the same environment-variable and data-module pattern as the other 5 Special_Test_Users, even though this user cannot complete login (TC-004-01).

### Requirement 7: Representing "Expected to fail" test cases

**User Story:** As the automation engineer, I want Expected_To_Fail_Tests to show as an expected, passing state in the Test_Report, while still being distinguishable from a new Regression, so that known defects don't drown out real ones.

#### Acceptance Criteria

1. WHEN an Automated_Test automates a TST-004 test case marked "Expected to fail: Yes: DEF-nnn", THE Framework SHALL mark that Automated_Test so that observing the documented failing behaviour is reported as the test's passing, expected outcome.
2. THE Framework SHALL record, in or alongside each Expected_To_Fail_Test, the Known_Defect ID it is linked to and a reference to the "Observed behaviour" text from TST-004.
3. IF an Expected_To_Fail_Test's assertions are met (the site now behaves per the Acceptance_Criterion, not per the Known_Defect) THEN THE Framework SHALL report that Automated_Test's outcome distinctly from both an ordinary pass and an ordinary failure, so the Human_Owner is alerted to re-check the Known_Defect.
4. IF an Expected_To_Fail_Test fails with evidence that does not match its recorded "Observed behaviour" THEN THE Framework SHALL report that outcome distinctly from a confirmed Known_Defect, so the Human_Owner can evaluate it as a possible new defect.
5. THE Framework SHALL report an unmarked Automated_Test's failure (one not linked to a Known_Defect) as a Regression, visibly distinct from every Expected_To_Fail_Test outcome in the Test_Report.

### Requirement 8: Reporting

**User Story:** As the automation engineer, I want Test_Run output in a format that later release-readiness reporting (Day 5 through Day 7) can consume, so that this framework does not need to be revisited just to produce reporting data.

#### Acceptance Criteria

1. WHEN a Test_Run completes, THE Framework SHALL produce a Test_Report in a machine-readable format (JSON or JUnit XML) listing, for each Automated_Test, its test case ID, Special_Test_User, outcome, and duration.
2. THE Framework SHALL produce a human-readable Test_Report (HTML) alongside the machine-readable Test_Report for the same Test_Run.
3. THE Framework SHALL include, for each Automated_Test in the Test_Report, a reference back to its TST-004 test case ID (TC-nnn-nn, TC-027-Cnn, or TC-E2E-nn), so results can be traced to TST-004 without re-deriving the mapping.
4. THE Framework SHALL label each Automated_Test's outcome in the Test_Report using the distinct categories from Requirement 7 (ordinary pass, ordinary fail/Regression, expected-failure-confirmed, expected-failure-not-reproduced, possible-new-defect), not just Playwright's built-in pass/fail/skip.
5. THE Framework SHALL retain each Test_Run's Test_Report as a build artifact addressable by date or run ID, so a later Test_Run does not overwrite the evidence of an earlier one.

### Requirement 9: CI pipeline

**User Story:** As the automation engineer, I want a CI_Pipeline that runs the Framework's Automated_Tests automatically, so that every push and pull request is checked without a manual step, and the project has a working demonstration of automated testing earlier than originally planned.

#### Acceptance Criteria

1. THE CI_Pipeline SHALL run as a GitHub Actions workflow triggered on every push to the main branch and on every pull request targeting the main branch.
2. THE CI_Pipeline SHALL install the Framework's dependencies and run its full set of Automated_Tests in a clean environment for each run.
3. THE CI_Pipeline SHALL supply every credential the Framework's Automated_Tests need as a CI_Secret read from the GitHub repository's encrypted secrets store, never as plain text in the workflow file.
4. THE CI_Pipeline SHALL publish the machine-readable and human-readable Test_Report produced by the Test_Run (Requirement 8) as a workflow artifact, retrievable after the run completes.
5. THE CI_Pipeline SHALL report the overall Test_Run outcome (pass or fail) as the GitHub Actions workflow's status, so a pull request shows whether its Automated_Tests passed without the reviewer opening the Test_Report.
6. THE CI_Pipeline SHALL treat a Regression (Requirement 7) in any Automated_Test as a failed workflow run; an Expected_To_Fail_Test behaving as expected SHALL NOT cause the workflow run to fail.

### Requirement 10: Out of scope

**User Story:** As the automation engineer, I want this spec's boundaries stated explicitly, so that Day 4 work does not drift into Day 6 or 7 tasks or resurrect deferred Day 3 work.

#### Acceptance Criteria

1. THE Framework SHALL NOT include an integration with Jira or any other defect tracker; that stays planned for Day 6, because it depends on real test failures from a completed Test_Run, which this spec's Framework produces but does not yet have (no Test_Run has been executed as of this spec).
2. THE Framework's tasks SHALL NOT add new test cases to TST-004, write TST-004 §4 (end-to-end journeys), §6 (Not_Testable_AC table), §7 (Known_Defect coverage table), §8 (open PO questions), or §9 (results record), or write TST-005 (Traceability_Matrix); those are the accepted, deferred Day 3 gap recorded in `PROGRESS.md`.
3. THE Framework's tasks SHALL NOT change the Status, Covers, Then, or Known defects fields of any existing TST-004 test case.
4. THE CI_Pipeline SHALL NOT include deployment, release, or publishing steps; it only builds and tests.

## Open Questions

- **TC-002-06 and OI-07**: TC-002-06 is "Blocked: needs PO decision" in TST-004 and is correctly excluded from Requirement 5's scope (it has no "Planned for Day 4" automation field). No action needed here; flagged only so the exclusion is understood as intentional, not an oversight.
- **End-to-end journeys (TC-E2E-01 to TC-E2E-05)**: TST-001 §4 plans these for Day 4 automation, but they are not yet written in TST-004 §4 (deferred, per `PROGRESS.md`). Requirement 5 and Requirement 9 resolve this by scoping automation strictly to test cases that already exist in TST-004 §2 (the 134), excluding the not-yet-written end-to-end journeys. The design/tasks phase should confirm whether end-to-end journeys are added as a later spec once TST-004 §4 is written, rather than attempted here against undocumented expected results.
- **US-029 destination page**: PROGRESS.md flags a specific check for whenever the US-029 automated test is written: it must assert the Cart page is reached (DEC-001), not the Products page. Carried forward here as an implementation note for the tasks phase, not a new requirement, since TST-004's existing TC-029-01 already names the correct expected result.
- **"Planned for Day 4" count vs. 134 total**: Not every one of the 134 TST-004 test cases reads "Planned for Day 4" (some are "Manual" for stated reasons, e.g. US-008 AC3 visual checks, US-022 AC3 Not_Testable_AC, TC-035-02/03/04 timed waits). Requirement 5 scopes automation to the "Planned for Day 4" subset rather than all 134; the exact count should be confirmed mechanically from TST-004 during design, not estimated here.
