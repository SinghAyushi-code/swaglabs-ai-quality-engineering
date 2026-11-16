# Implementation Plan: Test Strategy and Test Design

## Overview

The deliverables are five Markdown documents, TST-001 to TST-005, not application code. They are written in the order fixed by design choice D-6: Test_Strategy → Test_DoR_DoD → Test_User_Matrix → Test_Case_Set → Traceability_Matrix → consistency pass. Each document is one top-level task, split into sub-tasks by section. Each document ends with its AI-Usage-Log row (outcome "Unverified") and a review checkpoint with Ayushi Singh (Human_Owner). The next document starts only after she approves the previous one.

Rules that apply to every task:

- The test basis is Backlog PB-001 v0.3 and PO decisions DEC-001 to DEC-015 only. Apply: DEC-009 ("High" in SC-07 means Major), DEC-010 (locked_out_user → R-10), DEC-011 (a story with no Risk in its own "Traces to" row takes its epic's Risks, labelled "from epic"), DEC-012 (a High story is a Must item), DEC-013 (US-022 AC3 is "Not testable in MVP 1", Residual_Risk linked to R-03), DEC-014 (proposed Risks R-13 and R-14; their likelihood, impact and rating stay proposals until approved), DEC-015 (end-to-end journeys TC-E2E-01 to TC-E2E-05).
- `requirements.md` and `design.md` are approved and are not changed.
- Every document stays "Draft" or "In review". Only Ayushi changes a status to "Approved" (Requirement 1.4).
- No credential values in any file. Environment variable names such as `SAUCE_PASSWORD` may appear (Requirement 6.4).
- Every QA finding ID carries "Unconfirmed (OI-08)" and is never an expected-result source (Requirements 10.5, 10.6).
- AI-022 is already used by the design. Each document's log row takes the next unused AI-nnn at the time it is written (AI-023 or later; expected AI-023 to AI-027 if no other rows are added first).
- Out of scope: Playwright code, CI/CD, any Backlog change, README edits and git commits.

## Tasks

- [x] 1. Write TST-001 Test_Strategy (`docs/02-test-strategy/Test-Strategy.md`)
  - [x] 1.1 Create the file with title, document control table and ID key
    - 6-row control table: Document ID TST-001, Version v0.1, Status Draft, Author Ayushi Singh, Sources (PB-001 v0.3, BV-001, Exploratory Session 01, Assumption Validation Log, QAR-001; only files that exist), AI involvement naming the AI-nnn row to be added in 1.14
    - ID key before the first `##` heading covering every ID type used (US, AC, DEF, DEC, OB, OI, A, R, SC, CON, QA, AI, TC, TST, DOR, DOD)
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6_

  - [x] 1.2 Write §1 Test basis
    - Backlog PB-001 v0.3 and DEC-001 to DEC-015 are the only test basis; SUT behaviour is never an expected result
    - Stories change only through a PO decision; table of proposed story changes, each "Proposed, not approved" with story ID, wording and reason
    - _Requirements: 2.1, 2.5_

  - [x] 1.3 Write §2 Scope
    - All 35 stories once each, grouped High (23), Medium (8), Low (4), with counts
    - Coverage method per Medium and Low story from the design table (US-009 AC4, US-011 AC4 and AC5, US-029 AC1 written test cases; US-033 deferred to Release 2, AC1 and AC2 "Out of scope for MVP 1" and "Not testable in MVP 1", Residual_Risk R-04)
    - QA-DEF-03 and QA-DEF-04 priority proposals listed as Human_Owner decisions; stories stay under their Backlog priority
    - _Requirements: 3.1, 3.2, 3.7, 3.9_

  - [x] 1.4 Write §3 Out of scope
    - Load, stress, performance, penetration testing and automated attacks (CON-03); backend, API and database (CON-02) with the Not_Testable_AC rule; automation framework and test code (Day 4); CI/CD (Day 6)
    - Requirement gaps QA-MIS-07 and QA-MIS-08: "untested", Unconfirmed (OI-08), "Awaiting Human_Owner decision: accept or reject"
    - Catch-all statement: anything not listed in scope is not tested in MVP 1
    - _Requirements: 3.3, 3.4, 3.5, 3.6, 3.8_

  - [x] 1.5 Write §4 Test levels and types
    - Levels used (system through the UI, acceptance against the Backlog) with one-line purposes; unit, component and integration/API not used (CON-01, CON-02)
    - Test types with the High stories each covers, so all 23 appear at least once
    - Passive security rule (one request, one cookie edit or one devtools inspection; US-035 AC1, DEF-007); untested-concern rule
    - performance_glitch_user functional only; elapsed times recorded in seconds as information; no approved time limit (QA-AMB-08 Unconfirmed (OI-08)) listed as a decision
    - Day 4 automation plan per test type and High story ("Planned for Day 4" or "Manual: reason"), labelled "Recommendation"
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 4.10_

  - [x] 1.6 Write §5 Risk-based prioritisation
    - High story risk table by rule D-8 (DEC-011): own "Traces to" Risks for US-004, US-006, US-007, US-021, US-027, US-028, US-035; epic Risks labelled "from epic" for the other 16; ratings and levels copied unchanged from BV-001 Section 10
    - Risk-gap rule ("none" → listed for the Human_Owner), noting it does not trigger at Backlog v0.3
    - Proposed Risks R-13 (hand-set login cookie, DEF-007) and R-14 (confirmation without an order, DEF-004) per DEC-014, with proposed likelihood, impact and rating marked "Proposed: awaiting Human_Owner approval"; R-01 to R-12 unchanged
    - Numbered test order: Critical defect re-tests (DEF-004, DEF-007, DEF-010, DEF-013, DEF-015, DEF-016), then Major, then Minor, then stories by highest linked rating, priority, story ID; proposed risks labelled "proposed"
    - Test depth per risk level with test users and test types, labelled "Recommendation"
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8_

  - [x] 1.7 Write §6 Environment, data and tooling
    - Live SUT https://www.saucedemo.com with effects linked to CON-01, CON-03, CON-05
    - Proposed desktop browser and screen size with reasons, labelled "Recommendation", linked to QA-MIS-08 Unconfirmed (OI-08)
    - 6 Special_Test_Users with conditions and the Reference_Catalogue as the only test data
    - Credentials from environment variables only (names, never values); planned tooling (Playwright Test with TypeScript, `data-test` selectors first, page objects, fixtures, GitHub Actions later)
    - TLS error, missing-variable and SUT-down rules
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7, 6.8_

  - [x] 1.8 Write §7 Reliability standards
    - Fresh browser context per test case and retry (AI-011); condition waits with a maximum time, no fixed delays (AI-012); independence (QA-TST-06 Unconfirmed (OI-08))
    - US-035 AC2 method: idle time from last user action, no input during idle, idle period is the condition under test; checks at 15 minutes (still active) and more than 30 minutes (ended); DEF-019 confirmed or refuted, never an expected result
    - Setup-failure, wait time-out and flaky-test rules
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8, 7.9_

  - [x] 1.9 Write §8 Entry and exit criteria, Go/No-Go
    - Entry checklist with yes/no checks (DoR met, HTTPS loads without certificate error, credentials available); unmet entry criterion = blocker
    - Exit criteria mapped both ways to SC-01 to SC-08, each with evidence source and one status
    - Go/No-Go position from BV-001 unchanged, with status and source of A-02, A-03, OOS-04, R-01; blank decision field (decision, date, decided by)
    - SC-07 table using DEC-009 (Critical and Major in scope) and DEC-012 (High story = Must item); DEF-006 in, DEF-001 out; "No written acceptance" → SC-07 "Not met"; US-007 PO note flagged without inventing a DEF ID
    - Assumption cross-check (A-02, A-03, A-05 vs OI-05) side by side; SC-08 "Pending Human_Owner"
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8, 8.9, 8.10, 8.11_

  - [x] 1.10 Write §9 Defect and flaky-test management
    - Life cycle "found" to "closed" with who makes each move; defects recorded in `docs/01-requirements/Exploratory-Session-01.md`
    - Severity scale Critical, Major, Minor with one-sentence definitions; Human_Owner sets severity and priority
    - New-difference report fields with proposed ID from DEF-021; stays out of the defect log until confirmed
    - Flaky-test log; one re-run rule; OI-07 and `[PO-pending]` open-decision rule
    - _Requirements: 9.1, 9.2, 9.3, 9.4, 9.5, 9.6, 9.7_

  - [x] 1.11 Write §10 Roles and open items
    - Roles table with the 6 decision types, AI recommends only
    - OI-05, OI-07, OI-08 table: Backlog status, affected items, blocks test cases (IDs), decision day or "not set"
    - Where QA-AMB-01, QA-MIS-01, QA-TST-05 and QA-TST-06 are applied (each Unconfirmed (OI-08))
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

  - [x] 1.12 Write §11 Open decisions for the Human_Owner
    - Single list: requirement gaps, R-13 and R-14 ratings, priority proposals, performance time limit, browser and screen size, automation plan, test order and depth
    - _Requirements: 3.6, 4.8, 4.10, 5.2, 5.4, 5.7_

  - [ ]* 1.13 Check TST-001 by hand against its properties
    - **Property 1: Every document has a complete control table and ID key**
    - **Property 3: Terms and AC references use the agreed forms**
    - **Property 6: The strategy's story list matches the Backlog**
    - **Property 7: Every High story is covered by a test type and has an automation decision**
    - **Property 10: Risk rows follow rule D-8 and copy BV-001 exactly**
    - **Property 11: The test order is sorted by the stated key**
    - **Property 14: Exit criteria and success criteria map both ways, each with one status**
    - **Property 15: SC-07 lists every open Critical or Major defect on a Must item, and its status follows**
    - **Property 16: Every QA finding is labelled unconfirmed**
    - **Validates: Requirements 1.1, 1.5, 1.6, 3.1, 3.2, 4.3, 4.9, 5.1, 5.3, 5.6, 8.3, 8.4, 8.6, 8.7, 10.5**

  - [x] 1.14 Add the TST-001 AI-Usage-Log row
    - Next unused AI-nnn (AI-023 or later), date, SDLC phase "Test strategy", what the AI did, how it was checked, outcome "Unverified"; make the ID in the control table match
    - _Requirements: 1.3, 1.7, 1.9_

  - [x] 1.15 Checkpoint: Stop and present the draft to Ayushi for review; do not start the next document until she approves

- [x] 2. Write TST-002 Test_DoR_DoD (`docs/02-test-strategy/Test-DoR-DoD.md`)
  - [x] 2.1 Create the file with control table, ID key and §1 How to use
    - Control table as in 1.1 with Document ID TST-002, Sources including TST-001 v0.1
    - §1: each check is a yes/no question answered only from the Backlog, the DEC list, TST-001, TST-004, TST-005 and Exploratory Session 01
    - _Requirements: 1.1, 1.2, 1.3, 1.5, 17.3_

  - [x] 2.2 Write §2 Definition of Ready (DOR-01 to DOR-04)
    - Columns: Check ID | Question (ends with "?") | Answer from | Applies from; all "Day 3"
    - Checks for: AC not a Not_Testable_AC; expected result cites a US-nnn ACn or DEC-nnn and no `[PO-pending]` text; only Special_Test_Users and Reference_Catalogue data; no unresolved OI or OB item it depends on
    - _Requirements: 17.1, 17.3, 17.4_

  - [x] 2.3 Write §3 Definition of Done (DOD-01 to DOD-06)
    - DOD-01 Human_Owner review, DOD-02 traced in TST-005, DOD-03 Known_Defects cited or "none" (Day 3); DOD-04 fresh browser context, DOD-05 condition waits only, DOD-06 no dependency on other tests or order (Day 4)
    - _Requirements: 17.2, 17.3, 17.4_

  - [x] 2.4 Write §4 When a check fails
    - "Not ready: DOR-nn" or "Not done: DOD-nn"; excluded from automation, entry criteria and pass counts
    - _Requirements: 17.5, 17.6_

  - [ ]* 2.5 Check TST-002 by hand against its properties
    - **Property 1: Every document has a complete control table and ID key**
    - **Property 3: Terms and AC references use the agreed forms**
    - **Property 30: DoR and DoD checks are well formed**
    - **Validates: Requirements 1.1, 1.5, 1.6, 17.3, 17.4, 17.5**

  - [x] 2.6 Add the TST-002 AI-Usage-Log row
    - Next unused AI-nnn, outcome "Unverified"; control table ID matches
    - _Requirements: 1.3, 1.7, 1.9_

  - [x] 2.7 Checkpoint: Stop and present the draft to Ayushi for review; do not start the next document until she approves

- [ ] 3. Write TST-003 Test_User_Matrix (`docs/03-test-design/Test-User-Matrix.md`)
  - [x] 3.1 Create the file with control table, ID key and §1 Special test users
    - Control table as in 1.1 with Document ID TST-003
    - One row per user with production condition and linked Risk: standard_user none, locked_out_user R-10 (DEC-010), problem_user R-06, performance_glitch_user R-09, error_user R-05, visual_user R-12
    - _Requirements: 1.1, 1.2, 1.3, 1.5, 11.2_

  - [ ] 3.2 Write §2 matrix rows with the standard_user and locked_out_user columns
    - 23 rows, one per High story in Backlog order, with ID and title
    - standard_user cells: expected result citing "US-nnn ACn"; any cell whose only source is `[PO-pending]` text shows "Awaiting PO decision" with the OB-nn ID
    - locked_out_user: US-004 refused at login; "Not applicable: locked_out_user cannot log in (US-004 AC1)" where login is needed; the AC result for US-002, US-005, US-007 and US-035 AC1; US-002 note on OI-07
    - _Requirements: 11.1, 11.3, 11.5, 11.9, 11.10, 9.7_

  - [ ] 3.3 Fill the four degraded-user columns
    - problem_user, performance_glitch_user, error_user, visual_user: word for word the standard_user text, then "Known defect: DEF-nnn" only where Session 01 recorded it for that user and story
    - performance_glitch_user cells hold no time threshold (CON-03)
    - _Requirements: 11.4, 11.6, 11.8, 11.9, 11.11_

  - [ ] 3.4 Write §3 Can the customer complete a purchase?
    - One row per user (Yes / No / Not applicable) with DEF IDs or the Session 01 observation and its date (2026-11-13)
    - _Requirements: 11.7_

  - [ ] 3.5 Write §4 Notes
    - One expected behaviour for all logged-in customers; performance_glitch_user functional only (CON-03); SC-06 support; QA-TST-05 Unconfirmed (OI-08) cited as input
    - _Requirements: 11.4, 11.8, 11.11, 10.3, 10.5_

  - [ ]* 3.6 Check TST-003 by hand against its properties
    - **Property 4: Every expected result has a valid source and no forbidden source**
    - **Property 9: performance_glitch_user is judged on function, never on time**
    - **Property 17: The Test_User_Matrix is complete**
    - **Property 18: Degraded users share the standard_user expected result**
    - **Validates: Requirements 2.2, 4.6, 11.1, 11.3, 11.4, 11.5, 11.6, 11.8, 11.9, 11.11**

  - [ ] 3.7 Add the TST-003 AI-Usage-Log row
    - Next unused AI-nnn, outcome "Unverified"; control table ID matches
    - _Requirements: 1.3, 1.7, 1.9_

  - [x] 3.8 Checkpoint: Stop and present the draft to Ayushi for review; do not start the next document until she approves

- [ ] 4. Write TST-004 Test_Case_Set (`docs/03-test-design/Test-Case-Set.md`)
  - [x] 4.1 Create the file with control table, ID key and §1 How to read
    - Control table as in 1.1 with Document ID TST-004, Sources including TST-001 to TST-003
    - Test case template fields (Covers, Test user, Priority "(proposed)", Status, Given, When, Then, Known defects, Expected to fail, Observed behaviour, Automation); status values; "Expected to fail" rule
    - _Requirements: 1.1, 1.2, 1.3, 1.5, 12.2, 15.1, 15.2_

  - [x] 4.2 Write §2 test cases for US-001, US-002, US-004, US-005, US-006, US-007
    - One test case or more per testable AC; Given starts in a fresh browser context; Then cites "(US-nnn ACn)" or "(DEC-nnn)"
    - US-007 test cases all "Expected to fail", citing R-01, CON-01 and "a US-007 failure is not a new defect"
    - Tests touching OI-07 marked "Blocked: needs PO decision"; US-006 AC3 refers to the US-021 test cases
    - _Requirements: 12.1, 12.2, 12.3, 15.1, 15.2, 15.6, 9.7, 2.2_

  - [x] 4.3 Write §2 test cases for US-008, US-012, US-014, US-015, US-016, US-017, US-019
    - Prices from the Reference_Catalogue; DEF-010 marks problem_user and error_user test cases only, standard_user unmarked
    - US-019 applies the QA-TST-06 Unconfirmed (OI-08) isolation rule
    - _Requirements: 12.1, 12.2, 12.3, 2.3, 15.1, 15.2, 10.4_

  - [x] 4.4 Write §2 test cases for US-021
    - TC-021-01 (different user, standard_user then problem_user), TC-021-02 (same user, DEC-003), TC-021-03 (`cart-contents` absent, one devtools inspection); all "Expected to fail: DEF-006"
    - _Requirements: 12.5, 2.6, 12.3, 15.1, 10.4_

  - [x] 4.5 Write §2 test cases for US-022, US-023, US-026, US-027, US-028
    - US-022 AC3 gets no test case (DEC-013); it goes to §6
    - TC-027-01 for visual_user: shown prices on Products and Cart and overview item total compared with the catalogue and the sum of shown prices; "Expected to fail: DEF-016"
    - US-028 AC2 visible part only; the AC itself goes to §6
    - _Requirements: 12.1, 12.7, 13.6, 14.7, 15.1, 15.2_

  - [ ] 4.6 Write §2 test cases for US-030, US-031, US-034
    - TC-030-xx tests the visible part of US-030 AC4 (one Finish opens Checkout complete and empties the cart) and states "one order placed" stays untested
    - TC-034-01 (overview by URL before details) and TC-034-02 (complete page by URL before Finish, cart unchanged, "Expected to fail: DEF-004"); QA-MIS-01 Unconfirmed (OI-08) cited as input
    - _Requirements: 12.1, 12.4, 14.7, 15.1, 10.4_

  - [ ] 4.7 Write §2 test cases for US-035
    - TC-035-01 (one hand-set cookie, "Expected to fail: DEF-007"), TC-035-02 (action every 5 minutes for 15 minutes), TC-035-03 (15 minutes idle, still active), TC-035-04 (more than 30 minutes idle, login page), TC-035-05 (HttpOnly and Secure, one devtools inspection, "Expected to fail: DEF-007")
    - Expected results from US-035 AC2 and DEC-007 only, never the rejected OB-03 10-minute rule; TC-035-03 and TC-035-04 "Manual: needs a 30-minute idle period"
    - _Requirements: 12.3, 12.6, 2.6, 2.8, 7.4, 7.5_

  - [ ]* 4.8 Optional (Ayushi's choice to commit): write `tools/check_test_design.py` with the `generate-carts` command
    - Python 3, standard library only; prints the 63-row Markdown table from the Reference_Catalogue in integer cents (bit i = product ID i)
    - Self-checks: C04 = $7.99 / $0.6392 / $0.64 / $8.63; C63 = $129.94 / $10.3952 / $10.40 / $140.34; half-cent count 0
    - Comment per property: `# Feature: test-strategy, Property N: <title>`
    - _Requirements: 13.1, 13.2, 13.4, 13.7_

  - [ ] 4.9 Write §3 US-027 cart combinations
    - Shared procedure (Covers US-027 AC1 to AC5 and DEC-007, standard_user, High (proposed), fresh browser context, steps, AC4 format, Known defects DEF-008 and DEF-016, Planned for Day 4 data-driven)
    - 63-row table TC-027-C01 to TC-027-C63 with bits, products, item total, unrounded tax (4 decimals), tax, total, DEF-008 column ("Expected to fail: DEF-008" for C62 only, "Unknown" for the rest)
    - Rows produced by the optional script (4.8) or by hand. If by hand: check anchors C04 and C63 against the design, and recalculate a sample of other rows (for example C21 and C62) in whole cents
    - Half-cent statement: count 0, with the 2N/25 reason; QA-AMB-01 Unconfirmed (OI-08) half-up rounding stays a proposal and changes no value
    - _Requirements: 13.1, 13.2, 13.3, 13.4, 13.5, 13.7, 15.3, 2.3, 10.6_

  - [ ] 4.10 Write §4 test cases for PO decisions in Medium and Low stories
    - TC-009-01 (not-found page, DEC-007, "Expected to fail: DEF-020"), TC-011-01 (tie-break by name, DEC-007), TC-011-02 (sort reset, DEC-007), TC-029-01 (Cancel returns to Cart, DEC-001, "Expected to fail: DEF-003")
    - _Requirements: 2.6, 15.1, 15.2_

  - [ ] 4.11 Write §5 end-to-end journeys TC-E2E-01 to TC-E2E-05 (DEC-015)
    - One per user that can log in: standard_user, problem_user, performance_glitch_user, error_user, visual_user; Session 01 journey (log in, add all 6, remove the Bike Light, check out, Finish); each cites the ACs it touches and its Known_Defects
    - performance_glitch_user journey judged on function only
    - _Requirements: 4.6, 11.8, 15.1, 15.2_

  - [ ] 4.12 Write §6 Not testable acceptance criteria
    - Rows: US-030 AC4 (No matching Risk, proposed risk for duplicate or missing orders), US-028 AC2 (R-02), US-033 AC1 and AC2 (R-04), US-022 AC3 (DEC-013, R-03); classification, missing UI evidence citing CON-02, visible part tested by, "Awaiting Human_Owner decision"
    - QA-TST-01 Unconfirmed (OI-08) review recorded; no pass or fail and excluded from all counts
    - _Requirements: 12.7, 14.1, 14.2, 14.3, 14.4, 14.5, 14.8_

  - [ ] 4.13 Write §7 Known_Defect coverage table
    - 20 rows DEF-001 to DEF-020 with severity, stories, story priority, test cases citing it, reason if none, untested flag
    - DEF-001, DEF-005, DEF-018 untested; DEF-012 problem_user and error_user conditions untested
    - _Requirements: 15.4, 15.5_

  - [ ] 4.14 Write §8 Open PO questions
    - Single list of every "Blocked: needs PO decision" test case with story, AC and missing expected result, or "none"
    - _Requirements: 2.4, 9.7_

  - [ ] 4.15 Write §9 Results record
    - Where results go from Day 4; US-035 AC2 observed time to the login page as DEF-019 evidence; "Passed: Known_Defect may be fixed, re-test needed"; different failure = possible new defect for the Human_Owner; observed differences never change an expected result
    - _Requirements: 12.8, 15.7, 15.8, 2.7_

  - [ ]* 4.16 Check TST-004 by hand (or with the optional script) against its properties
    - **Property 4: Every expected result has a valid source and no forbidden source**
    - **Property 5: Every blocked test case is listed as an open PO question and has no result**
    - **Property 8: Security steps are passive and limited to one action**
    - **Property 13: Every test case starts in a fresh browser context**
    - **Property 19: Every testable High-story AC has a test case, and every test case is complete**
    - **Property 20: The 63 cart combinations are complete and unique**
    - **Property 21: Expected cart values equal the catalogue arithmetic**
    - **Property 22: The half-cent count is correct and drives blocking**
    - **Property 24: Not testable ACs are honest and outside every count**
    - **Property 25: "Expected to fail" matches the recorded defect conditions**
    - **Property 26: The Known_Defect coverage table agrees with the test cases**
    - **Validates: Requirements 2.2, 2.3, 2.4, 4.4, 7.1, 7.3, 12.1, 12.2, 12.3, 13.1, 13.2, 13.3, 13.4, 13.5, 14.3, 14.5, 15.1, 15.2, 15.4, 15.5, 15.6**

  - [ ] 4.17 Add the TST-004 AI-Usage-Log row
    - Next unused AI-nnn, outcome "Unverified"; record whether the cart rows came from the script or by hand and which rows were rechecked; control table ID matches
    - _Requirements: 1.3, 1.7, 1.9_

  - [ ] 4.18 Checkpoint: Stop and present the draft to Ayushi for review; do not start the next document until she approves

- [ ] 5. Write TST-005 Traceability_Matrix (`docs/03-test-design/Traceability-Matrix.md`)
  - [ ] 5.1 Create the file with control table and ID key
    - Control table as in 1.1 with Document ID TST-005, Sources including TST-004
    - _Requirements: 1.1, 1.2, 1.3, 1.5_

  - [ ] 5.2 Write §1 High story acceptance criteria rows
    - Exactly one row per AC of the 23 High stories (68 rows at v0.3): test cases, Risks (rule D-8, "from epic" labels), Known defects, Success criteria; "none" instead of blanks
    - Not_Testable_AC rows show "Not testable in MVP 1" and Residual_Risk with its R-nn or "No matching Risk"; uncovered testable rows show "Coverage gap"
    - US-027 AC1 to AC5 list "TC-027-C01 to TC-027-C63" plus a footnote with every ID, and DEF-008; blocked IDs carry "(Blocked: needs PO decision)"
    - _Requirements: 16.1, 16.2, 16.3, 16.7, 16.8, 13.8, 14.6_

  - [ ] 5.3 Write §2 Medium and Low acceptance criteria with test cases
    - Rows for US-009 AC4, US-011 AC4, US-011 AC5, US-029 AC1
    - _Requirements: 16.6_

  - [ ] 5.4 Write §3 Success criteria rows
    - 8 rows SC-01 to SC-08 with test cases or "none", other evidence, evidence status; SC-06 links TC-E2E-02 to TC-E2E-05 (DEC-015) and TST-003; SC-07 and SC-08 name their document evidence
    - _Requirements: 16.4, 16.5, 16.9_

  - [ ] 5.5 Write §4 Coverage-gap summary
    - Every "Coverage gap" AC row and every "No evidence" SC row, or "none"
    - _Requirements: 16.7, 16.9_

  - [ ]* 5.6 Check TST-005 by hand (or with the optional script) against its properties
    - **Property 23: DEF-008 is linked to all 63 combinations but marked only where recorded**
    - **Property 27: The traceability matrix has one complete row per High-story AC**
    - **Property 28: Test case IDs are the same set in TST-004 and TST-005**
    - **Property 29: Success criterion rows are complete**
    - **Validates: Requirements 13.8, 15.3, 16.1, 16.2, 16.4, 16.5, 16.6, 16.7, 16.9**

  - [ ] 5.7 Add the TST-005 AI-Usage-Log row
    - Next unused AI-nnn, outcome "Unverified"; control table ID matches
    - _Requirements: 1.3, 1.7, 1.9_

  - [ ] 5.8 Checkpoint: Stop and present the draft to Ayushi for review; do not start the next document until she approves

- [ ] 6. Consistency pass across all five documents
  - [ ] 6.1 Back-fill cross-references
    - Confirm every test case ID cited in TST-001 (§4 automation plan, §5 test order, §10 QA finding uses) exists in TST-004; fill TST-001 §8 exit-criteria evidence from TST-005; fix any AI-nnn IDs in control tables
    - _Requirements: 8.3, 8.4, 10.4, 16.6, 1.3_

  - [ ]* 6.2 Optional (Ayushi's choice to commit): add the `check` command to `tools/check_test_design.py`
    - Runs Properties 1 to 30 and prints one line per property: pass, or fail with file and line; writes nothing
    - Property 12 reads credential values only from environment variables; if a variable is missing it skips Property 12 and names the missing variable, never printing a value
    - _Requirements: 6.4, 16.6_

  - [ ] 6.3 Run Properties 1 to 30 and fix failures
    - Run by hand or with the optional script; fix the wrong document, re-run, and note each fault for its AI-Usage-Log row
    - Prepare the report "N of 30 passed" listing each failure with file and line
    - **Validates: Requirements 1.1 to 17.6 (all properties in design.md)**

  - [ ] 6.4 Run the credential scan
    - Scan all five documents, the AI-Usage-Log and the optional script for any password value; report file name and line only, never the value; remove any match
    - **Property 12: No credential value appears in any file**
    - **Validates: Requirements 6.4**

  - [ ] 6.5 Update the AI-Usage-Log rows
    - Add faults found in 6.3 and 6.4 to the matching rows; outcomes stay "Unverified" until Ayushi checks; no document described as checked or approved
    - _Requirements: 1.7, 1.8, 1.9_

  - [ ] 6.6 Checkpoint: Stop and present the "N of 30 passed" report and the credential scan result to Ayushi; do not change any status to "Approved"

## Notes

- Tasks marked `*` are optional. The per-document hand checks are optional because 6.3 runs all 30 properties anyway. The script tasks 4.8 and 6.2 are optional because committing `tools/check_test_design.py` is Ayushi's choice; without it, properties are run by hand and the cart rows are checked against anchors C04 and C63 plus a hand-recalculated sample.
- No property-based testing library is used. The properties are checks over every row, cell and ID, and the 63 carts are enumerated in full (design, Testing Strategy).
- Each checkpoint is a hard stop: the next document starts only after Ayushi approves.
- Out of scope: Playwright code, CI/CD, Backlog changes, README edits and git commits.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1"] },
    { "id": 1, "tasks": ["1.2"] },
    { "id": 2, "tasks": ["1.3"] },
    { "id": 3, "tasks": ["1.4"] },
    { "id": 4, "tasks": ["1.5"] },
    { "id": 5, "tasks": ["1.6"] },
    { "id": 6, "tasks": ["1.7"] },
    { "id": 7, "tasks": ["1.8"] },
    { "id": 8, "tasks": ["1.9"] },
    { "id": 9, "tasks": ["1.10"] },
    { "id": 10, "tasks": ["1.11"] },
    { "id": 11, "tasks": ["1.12"] },
    { "id": 12, "tasks": ["1.13"] },
    { "id": 13, "tasks": ["1.14"] },
    { "id": 14, "tasks": ["2.1"] },
    { "id": 15, "tasks": ["2.2"] },
    { "id": 16, "tasks": ["2.3"] },
    { "id": 17, "tasks": ["2.4"] },
    { "id": 18, "tasks": ["2.5"] },
    { "id": 19, "tasks": ["2.6"] },
    { "id": 20, "tasks": ["3.1"] },
    { "id": 21, "tasks": ["3.2"] },
    { "id": 22, "tasks": ["3.3"] },
    { "id": 23, "tasks": ["3.4"] },
    { "id": 24, "tasks": ["3.5"] },
    { "id": 25, "tasks": ["3.6"] },
    { "id": 26, "tasks": ["3.7"] },
    { "id": 27, "tasks": ["4.1", "4.8"] },
    { "id": 28, "tasks": ["4.2"] },
    { "id": 29, "tasks": ["4.3"] },
    { "id": 30, "tasks": ["4.4"] },
    { "id": 31, "tasks": ["4.5"] },
    { "id": 32, "tasks": ["4.6"] },
    { "id": 33, "tasks": ["4.7"] },
    { "id": 34, "tasks": ["4.9"] },
    { "id": 35, "tasks": ["4.10"] },
    { "id": 36, "tasks": ["4.11"] },
    { "id": 37, "tasks": ["4.12"] },
    { "id": 38, "tasks": ["4.13"] },
    { "id": 39, "tasks": ["4.14"] },
    { "id": 40, "tasks": ["4.15"] },
    { "id": 41, "tasks": ["4.16"] },
    { "id": 42, "tasks": ["4.17"] },
    { "id": 43, "tasks": ["5.1"] },
    { "id": 44, "tasks": ["5.2"] },
    { "id": 45, "tasks": ["5.3"] },
    { "id": 46, "tasks": ["5.4"] },
    { "id": 47, "tasks": ["5.5"] },
    { "id": 48, "tasks": ["5.6"] },
    { "id": 49, "tasks": ["5.7"] },
    { "id": 50, "tasks": ["6.1", "6.2"] },
    { "id": 51, "tasks": ["6.3"] },
    { "id": 52, "tasks": ["6.4"] },
    { "id": 53, "tasks": ["6.5"] }
  ]
}
```
