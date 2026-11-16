# Requirements Document

## Introduction

This spec defines what the **test strategy and test design** deliverables for the Swag Labs shop must contain. Swag Labs is SauceDemo (https://www.saucedemo.com), treated as a shop we own. We cannot change the site.

The deliverables are Markdown documents, written by the AI (Kiro) as drafts and approved by Ayushi Singh:

1. A risk-based test strategy, in `docs/02-test-strategy/`.
2. A Definition of Ready and Definition of Done for tests, in `docs/02-test-strategy/`.
3. A test-user matrix, in `docs/03-test-design/`.
4. Test cases for every High-priority story, in `docs/03-test-design/`.
5. A traceability matrix, in `docs/03-test-design/`.

**Out of scope for this spec:** the Playwright automation framework and automated test code (Day 4 spec), CI/CD (Day 6), and any change to a user story.

**Sources (the inputs this spec relies on):**

- Product Backlog PB-001 v0.3 (`docs/01-requirements/Product-Backlog.md`): the stories and acceptance criteria.
- Business Vision BV-001: risks R-01 to R-12, constraints CON-01 to CON-07, success criteria SC-01 to SC-08, and the Go/No-Go position.
- Exploratory Session 01: known defects DEF-001 to DEF-020 and PO decisions DEC-001 to DEC-010.
- Assumption Validation Log: assumptions A-02 to A-10.
- Backlog QA Review QAR-001: QA findings (IDs such as QA-AMB-01).
- Steering files: testing standards, project context and the AI working agreement.

## Glossary

- **SUT**: System under test. The live SauceDemo site, treated as the Swag Labs shop.
- **Backlog**: Product Backlog PB-001 v0.3. The only source of expected behaviour.
- **Story**: A user story in the Backlog, with ID `US-nnn` (for example US-027).
- **Acceptance_Criterion**: A numbered condition under a story, written "US-nnn ACn" (for example US-030 AC4).
- **High_Story**: A story with priority High in the Backlog. There are 23 in v0.3.
- **Reference_Catalogue**: The PO-approved price list of 6 products in story US-008.
- **Known_Defect**: A defect already logged, DEF-001 to DEF-020, in Exploratory Session 01.
- **PO_Decision**: A recorded Product Owner decision, with ID `DEC-nnn`.
- **Open_Item**: An unresolved item in the Backlog, with ID `OI-nn`.
- **QA_Finding**: A finding from the QA review QAR-001, with an ID such as QA-AMB-01 or QA-TST-05. These were drafted by the AI and are not yet confirmed by a human (OI-08).
- **Risk**: An entry R-01 to R-12 in the BV-001 risk register.
- **Success_Criterion**: A release criterion SC-01 to SC-08 in BV-001.
- **Special_Test_User**: One of the 6 SauceDemo accounts: standard_user, locked_out_user, problem_user, error_user, visual_user, performance_glitch_user. Each simulates a production condition. None is a persona.
- **Not_Testable_AC**: An Acceptance_Criterion whose outcome cannot be seen through the UI (constraint CON-02: UI only, no backend, API or database).
- **Residual_Risk**: The risk that remains because an Acceptance_Criterion cannot be tested. It is named and linked to a Risk where one exists.
- **Flaky_Test**: A test that fails, then passes on retry with no change.
- **Test_Strategy**: The strategy document in `docs/02-test-strategy/`.
- **Test_DoR_DoD**: The Definition of Ready and Definition of Done for tests, in `docs/02-test-strategy/`.
- **Test_User_Matrix**: The document giving the expected result of each story for each Special_Test_User.
- **Test_Case_Set**: The document holding the test cases for all High_Stories.
- **Test_Case**: One test, with a unique ID, Given/When/Then steps and an expected result.
- **Traceability_Matrix**: The table linking story → Acceptance_Criterion → Test_Case → Risk → Known_Defect → Success_Criterion.
- **Deliverable_Set**: All five deliverables together.
- **AI**: Kiro, the AI assistant that drafts the Deliverable_Set.
- **Human_Owner**: Ayushi Singh, who decides severities, priorities, what counts as a defect, risk acceptance and Go/No-Go.

## Requirements

### Requirement 1: Document control and plain language

**User Story:** As a QE Lead, I want every deliverable to show who wrote it, what it is based on and how the AI was involved, so that a reviewer can trust and check it.

#### Acceptance Criteria

1. THE Deliverable_Set SHALL give each of its 5 documents a document control table, placed before the first section heading of the document, with these 6 fields, each filled in: document ID (unique across the Deliverable_Set), version (in the form v0.n or vn.n, starting at v0.1), status (one of "Draft", "In review" or "Approved"), author "Ayushi Singh", sources and AI involvement.
2. THE Deliverable_Set SHALL list, in the sources field of each document control table, each input document the content relies on by its document ID and version (for example PB-001 v0.3, BV-001), and SHALL list only documents that exist in the repository at the time of drafting.
3. THE Deliverable_Set SHALL state, in the AI involvement field of each document control table, that the AI drafted the content and the Human_Owner approves the content, and SHALL name the AI-Usage-Log row ID (AI-nnn) that records the drafting.
4. WHILE the Human_Owner has not approved a document, THE Deliverable_Set SHALL show that document's status as "Draft" or "In review", and SHALL show "Approved" only after the Human_Owner has approved the document.
5. THE Deliverable_Set SHALL give, in each document, the full name and meaning of each ID type (for example US, AC, DEF, DEC, OB, OI, A, R, SC, CON, QA, AI and the Test_Case ID prefix) in the same sentence as, or in a key placed before, the first occurrence of that ID type in that document.
6. THE Deliverable_Set SHALL use the terms story, acceptance criterion, defect, test case and test-user matrix only with the meanings in this Glossary, SHALL write each acceptance criterion reference in the form "US-nnn ACn", and SHALL not use other words (for example "bug", "requirement" or "scenario") as synonyms for these terms.
7. WHEN the AI finishes drafting a deliverable in the Deliverable_Set, THE AI SHALL add one row to `docs/00-ai-governance/AI-Usage-Log.md` with the next unused AI-nnn ID, the date, the SDLC phase, what the AI did, how the work was checked, and the outcome "Unverified".
8. WHEN the Human_Owner has checked a deliverable recorded with the outcome "Unverified", THE AI SHALL change that row's outcome to "Correct" if the check found no errors, or to "Corrected" if the check found errors, and SHALL record in the same row what the Human_Owner checked and what was wrong.
9. IF the Human_Owner has not checked a deliverable, THEN THE AI SHALL keep the outcome of that deliverable's AI-Usage-Log row as "Unverified" and SHALL not describe the deliverable as checked or approved in any document or reply.

### Requirement 2: Requirements are the test basis

**User Story:** As a QE Lead, I want every expected result to come from the Backlog, so that a test never passes just because the site behaves the way it does.

#### Acceptance Criteria

1. THE Test_Strategy SHALL state that the Backlog (PB-001 v0.3) and the PO_Decisions DEC-001 to DEC-010 are the only test basis, and that the SUT's behaviour is never an expected result.
2. THE Test_Case_Set SHALL take each expected result only from an Acceptance_Criterion or a PO_Decision, and SHALL cite the source of each expected result next to that expected result in the form "US-nnn ACn" or "DEC-nnn"; behaviour observed on the SUT, a QA_Finding, and Backlog text tagged [PO-pending] or listed only as an OB-nn item with no PO_Decision SHALL NOT count as a source.
3. THE Test_Case_Set SHALL calculate expected prices, item totals, tax and totals from the Reference_Catalogue and not by reading the SUT, where the item total is the sum of the Reference_Catalogue prices of the products in the cart, tax is 8% of the item total rounded to 2 decimal places, and the total is the item total plus tax; any tax value that falls exactly at half a cent before rounding SHALL be handled as Requirement 13 criterion 5 states.
4. IF a Test_Case would need an expected result that no Acceptance_Criterion or PO_Decision defines, THEN THE Test_Case_Set SHALL mark the Test_Case "Blocked: needs PO decision", SHALL record no pass or fail result for that Test_Case, and SHALL list the gap in a single list of open PO questions for the Human_Owner, giving for each gap the Test_Case ID, the story and Acceptance_Criterion concerned, and the expected result that is missing.
5. THE Test_Strategy SHALL state that stories change only through a PO_Decision and that the Deliverable_Set proposes story changes without making them, with each proposed change marked "Proposed, not approved" and giving the story ID, the proposed wording and the reason.
6. THE Test_Case_Set SHALL include at least one Test_Case that cites each of the following PO_Decision items as its expected-result source: DEC-001 (Cancel on the Checkout overview returns to the Cart page), DEC-003 (logging back in starts with an empty cart), and each DEC-007 item (session ends after 30 minutes of inactivity, approved messages, Reference_Catalogue, sort tie-break by name, sort reset after opening a product, not-found product page, 8% tax).
7. IF the behaviour observed on the SUT differs from the expected result of a Test_Case, THEN THE Test_Case_Set SHALL keep the expected result unchanged and SHALL record the difference as evidence for the Human_Owner to decide, as Requirement 9 criterion 3 states.
8. THE Test_Case_Set SHALL use no expected result based on the rejected OB-03 behaviour (session ends 10 minutes after login), because DEC-007 rejected OB-03.

### Requirement 3: Scope and out of scope

**User Story:** As a QE Lead, I want the strategy to say clearly what will and won't be tested, so that nobody assumes coverage that doesn't exist.

#### Acceptance Criteria

1. THE Test_Strategy SHALL list all 35 stories of Backlog v0.3 once each, by story ID and title, grouped by the priority shown in the Backlog: High (23 stories), Medium (8 stories) and Low (4 stories), and SHALL state the count for each group.
2. THE Test_Strategy SHALL state, for each Medium and Low story, one coverage method: written Test_Cases, exploratory testing only, or deferred. For each deferred story, the Test_Strategy SHALL also give the reason and the day or release in which coverage is planned.
3. THE Test_Strategy SHALL list as out of scope: load testing, stress testing, performance testing, penetration testing and automated attacks, each with the reason that the SUT is a shared public demo that must not be loaded or attacked (constraint CON-03).
4. THE Test_Strategy SHALL list as out of scope: backend, API and database testing, with the reason that testing is UI only (constraint CON-02), and SHALL state that any Acceptance_Criterion whose outcome depends on these layers is treated as a Not_Testable_AC.
5. THE Test_Strategy SHALL list as out of scope for this spec: building the automation framework and writing automated test code (planned for Day 4), and CI/CD (planned for Day 6).
6. THE Test_Strategy SHALL list each requirement gap with no story, including at least accessibility (QA-MIS-07) and supported browsers and screen sizes (QA-MIS-08). Each gap SHALL show its QA_Finding ID, be marked "untested", be marked unconfirmed while OI-08 is open, and show the status "Awaiting Human_Owner decision: accept or reject".
7. THE Test_Strategy SHALL keep US-033 (order number and confirmation email) in the Low group so the group counts match the Backlog totals, and SHALL mark US-033 AC1 and AC2 as "Out of scope for MVP 1" and "Not testable in MVP 1", with Risk R-04 named as the Residual_Risk.
8. THE Test_Strategy SHALL state that any story, Acceptance_Criterion, test type or quality attribute not listed as in scope is not tested in MVP 1.
9. WHERE a QA_Finding proposes a priority change for a story (for example QA-DEF-03 for US-023 and QA-DEF-04 for US-021), THE Test_Strategy SHALL group the story under its Backlog v0.3 priority and SHALL list the proposed change as a decision for the Human_Owner, without changing the story's priority.

### Requirement 4: Test levels and test types

**User Story:** As a QE Lead, I want the strategy to name the test levels and types used, so that the approach fits a UI-only site we don't own.

#### Acceptance Criteria

1. THE Test_Strategy SHALL name each test level used, including system testing through the UI of the SUT and acceptance testing against the Backlog, and SHALL give a one-line purpose for each level named.
2. THE Test_Strategy SHALL state, for each of unit, component and integration/API testing, that the level is not used, with the reason: the team cannot change or see the SUT's code (CON-01) and testing is UI only, with no backend, API or database access (CON-02).
3. THE Test_Strategy SHALL name each test type used (for example functional, end-to-end journey, data-driven, passive security, visual, exploratory) and SHALL list, for each test type, the Story IDs the test type covers, so that each of the 23 High_Stories appears under at least one test type.
4. THE Test_Strategy SHALL limit each security check to one passive action: a single request, a single cookie edit, or inspection with the browser developer tools. The Test_Strategy SHALL name the Stories or Known_Defects that need such a check (for example US-035 AC1 and DEF-007), and SHALL forbid scanning, repeated requests and automated attacks (CON-03).
5. IF a security concern can only be tested with more than one passive action, THEN THE Test_Strategy SHALL record the concern as untested, name the Residual_Risk, and list the concern for the Human_Owner to accept or reject.
6. THE Test_Strategy SHALL assess performance_glitch_user functionally only: the expected result equals the expected result for standard_user (Requirement 11 criterion 4), and a Test_Case passes or fails only on that expected result, never on elapsed time.
7. WHEN a tester measures an elapsed time for performance_glitch_user, THE Test_Strategy SHALL require the time to be recorded in seconds, with the action measured and the measurement method, and labelled as information for the Human_Owner, not as a pass threshold. No load or repeated-timing runs are allowed (CON-03).
8. THE Test_Strategy SHALL state that the Backlog defines no approved time limit for performance_glitch_user (QA-AMB-08, unconfirmed while OI-08 is open) and SHALL list a time limit as a decision for the Human_Owner.
9. THE Test_Strategy SHALL state, for each test type and each High_Story, whether its tests are planned for automation on Day 4 or remain manual. Each manual item SHALL carry one stated reason, for example: needs human visual judgement, is exploratory, needs a 30-minute idle period (US-035 AC2), or is a Not_Testable_AC.
10. THE Test_Strategy SHALL mark the Day 4 automation plan in criterion 9 as a recommendation for the Human_Owner to approve.

### Requirement 5: Risk-based prioritisation

**User Story:** As a QE Lead, I want test effort ordered by risk, so that the most damaging failures are tested first and deepest.

#### Acceptance Criteria

1. THE Test_Strategy SHALL include a table with one row for each of the 23 High_Stories, giving the story ID, the ID of each Risk (R-01 to R-12) the High_Story addresses, and the rating and level (High, Medium or Low) of each of those Risks as stated in the BV-001 risk register.
2. IF a High_Story addresses no Risk in the BV-001 risk register, THEN THE Test_Strategy SHALL show "none" in the Risk column for that High_Story and SHALL list the High_Story as a gap for the Human_Owner to review.
3. THE Test_Strategy SHALL show a numbered test order for all stories in scope, sorted first by the highest Risk rating linked to each story (25 down to 1), then by story priority (High, Medium, Low) where ratings are equal, then by story ID in ascending order where both are equal.
4. THE Test_Strategy SHALL state a test depth for each risk level (High = 15–25, Medium = 8–14, Low = 1–7, as defined in BV-001), naming the Special_Test_Users and test types applied at each level, and SHALL mark the test order and test depths as a recommendation for the Human_Owner to approve.
5. THE Test_Strategy SHALL use the likelihood, impact and rating of each Risk exactly as recorded in BV-001, and SHALL list any proposed change to a likelihood, impact or rating as a proposal for the Human_Owner to decide, without applying the change to the test order.
6. THE Test_Strategy SHALL place re-tests of Known_Defects rated Critical in Exploratory Session 01 (DEF-004, DEF-007, DEF-010, DEF-013, DEF-015 and DEF-016 at the time of drafting) before all other Test_Cases in the test order, followed by re-tests of Known_Defects rated Major, then those rated Minor.
7. IF a risk found during exploratory testing has no entry in the BV-001 risk register (for example the login-cookie bypass in DEF-007), THEN THE Test_Strategy SHALL list the risk as a proposed new Risk with a proposed ID (from R-13), a description, a proposed likelihood (1–5), impact (1–5) and rating, and the linked Known_Defect IDs, marked "Proposed: awaiting Human_Owner approval".
8. WHILE a proposed new Risk is awaiting Human_Owner approval, THE Test_Strategy SHALL show the proposed new Risk in the test order with its proposed rating and the label "proposed", and SHALL keep the BV-001 risk register entries R-01 to R-12 unchanged.

### Requirement 6: Test environments, test data and tooling

**User Story:** As a QE Lead, I want the environment, data and tools stated up front, so that the Day 4 automation work starts from agreed standards.

#### Acceptance Criteria

1. THE Test_Strategy SHALL name the test environment as the live public SUT at https://www.saucedemo.com, and SHALL state each of the following effects of a shared, unchangeable site, each linked to its constraint: no test or staging copy exists and defects cannot be fixed or re-deployed by the team (CON-01); the site is shared with other users, so no load, stress, performance or penetration testing and no automated attacks are run (CON-03); and data cannot be seeded, reset or cleaned up, so each test must work with the data the SUT already provides (CON-05).
2. THE Test_Strategy SHALL propose at least 1 desktop browser and at least 1 screen size, giving a reason for each, SHALL mark the proposal as a recommendation for the Human_Owner to decide, and SHALL link the proposal to the supported-browsers requirement gap (QA-MIS-08).
3. THE Test_Strategy SHALL name the Special_Test_Users and the Reference_Catalogue as the only test data, because the SUT's data cannot be seeded or changed (CON-05), and SHALL list all 6 Special_Test_Users by username, each with the production condition that user simulates.
4. THE Test_Strategy SHALL require usernames and the password to be read from environment variables, even though the SauceDemo password is public, with no credential values in code, committed files, test reports or logs.
5. THE Test_Strategy SHALL name the planned tooling: Playwright Test with TypeScript; `data-test` selectors first, then roles or labels, with CSS classes or XPath used only where no `data-test` attribute, role or label exists and with a code comment giving the reason; page objects for pages and fixtures for login and test data; and GitHub Actions for CI/CD later.
6. IF a TLS certificate error occurs while testing, THEN THE Test_Strategy SHALL require the tester to stop the test session, leave certificate checks enabled, and report the error to the Human_Owner with the URL, the date and time, and the browser in use.
7. IF a required credential environment variable is missing or empty when a test run starts, THEN THE Test_Strategy SHALL require the test run to stop before any test executes and report which variable name is missing, without printing any credential value.
8. IF the SUT does not load or responds with an error page before the test steps begin, THEN THE Test_Strategy SHALL require the tester to record the result as an environment issue, not as a Known_Defect or new defect, and to check the tester's own setup before raising anything to the Human_Owner.

### Requirement 7: Test reliability standards

**User Story:** As a QE Lead, I want reliability rules set at strategy level, so that the Day 1 false results (AI-011, AI-012) don't happen again.

#### Acceptance Criteria

1. THE Test_Strategy SHALL require each Test_Case, and each retry of a Test_Case, to start in a fresh browser context with no cookies, local storage or session storage carried over from any earlier Test_Case or run, citing AI-usage-log entry AI-011.
2. THE Test_Strategy SHALL require each wait in a Test_Case to name the condition it waits for (element visible, URL changed, or count reached) and a maximum wait time, and SHALL forbid fixed delays, citing AI-usage-log entry AI-012.
3. THE Test_Strategy SHALL require each Test_Case to give the same result when run alone, in any order, or after any other Test_Case fails, with no Test_Case depending on data, login state or results from another Test_Case (QA-TST-06).
4. THE Test_Strategy SHALL explain how US-035 AC2 (session ends after 30 minutes of inactivity) is tested. The explanation SHALL state that idle time is measured from the last user action, that no user input occurs during the idle period, and that the idle period is the condition under test, not a wait for the page.
5. THE Test_Strategy SHALL require the US-035 AC2 tests to include one check after an idle period longer than 10 minutes and shorter than 30 minutes, where the expected result is that the session is still active, and one check after an idle period of at least 30 minutes, where the expected result is that the session has ended. The Test_Strategy SHALL take both expected results from US-035 AC2 and SHALL treat DEF-019 (suspected 10-minute expiry, indirect evidence) as the Known_Defect these tests confirm or refute, never as an expected result.
6. IF the AI's own test setup or script fails, THEN THE Test_Strategy SHALL require the failure to be re-run in a fresh browser context and reproduced through the SUT's UI before any defect is reported, and SHALL leave the decision on whether a defect exists to the Human_Owner.
7. IF the investigation in criterion 6 finds that the cause is the AI's setup or script, THEN THE Test_Strategy SHALL require an AI-usage-log row recording the cause and fix, and SHALL forbid reporting a defect against the SUT for that failure.
8. IF a wait condition is not met within its stated maximum wait time, THEN THE Test_Strategy SHALL require the Test_Case to fail and to record which condition was not met. A longer wait SHALL NOT be added as a workaround unless the Test_Strategy records the reason.
9. IF a Test_Case fails and then passes on retry with no change, THEN THE Test_Strategy SHALL require it to be recorded as a Flaky_Test, separate from defects, and SHALL forbid counting it as a pass or as a defect.

### Requirement 8: Entry and exit criteria and the Go/No-Go position

**User Story:** As a QE Lead, I want entry and exit criteria tied to the business success criteria, so that the Day 7 release decision rests on agreed evidence.

#### Acceptance Criteria

1. THE Test_Strategy SHALL list each entry criterion for test execution as a separate item with a yes/no check, and the list SHALL include at least: (a) each Test_Case to be executed meets the Test_DoR_DoD Definition of Ready; (b) the SUT at https://www.saucedemo.com loads over HTTPS with no certificate error; (c) the usernames and password are available from environment variables.
2. IF any entry criterion is not met for a Test_Case, THEN THE Test_Strategy SHALL require that Test_Case to stay unexecuted and SHALL require the unmet entry criterion to be recorded as a blocker for the Human_Owner.
3. THE Test_Strategy SHALL map each exit criterion to one or more of SC-01 to SC-08, SHALL map each of SC-01 to SC-08 to at least one exit criterion, and SHALL name for each exit criterion the evidence source used to assess it (for example the Traceability_Matrix, the Test_Case_Set results, the Known_Defect list or the Assumption Validation Log).
4. THE Test_Strategy SHALL give each exit criterion exactly one status from "Met", "Not met" or "Pending Human_Owner", with the evidence reference behind that status.
5. THE Test_Strategy SHALL state the Go/No-Go position from BV-001 with its meaning unchanged: Go for a controlled MVP 1 if A-02 and A-03 are each Confirmed or accepted as Residual_Risk; No-Go for a general launch until OOS-04 is delivered and R-01 is resolved. For each named condition (A-02, A-03, OOS-04, R-01), THE Test_Strategy SHALL show its current status and the source document of that status.
6. THE Test_Strategy SHALL state that SC-07 (no open Critical or High defects on Must items, unless each is accepted by the PO in writing) requires a written PO acceptance for each open Critical or High Known_Defect on a Must item, and SHALL list each such Known_Defect by DEF ID with its severity as recorded in Exploratory Session 01 and either the reference to its written PO acceptance (for example a DEC ID) or the entry "No written acceptance".
7. IF one or more open Critical or High Known_Defects on a Must item has the entry "No written acceptance", THEN THE Test_Strategy SHALL give SC-07 the status "Not met" and SHALL list those DEF IDs for the Human_Owner.
8. THE Test_Strategy SHALL record the current status of each of A-02, A-03 and A-05 from the Assumption Validation Log and the current status of Open_Item OI-05 from the Backlog, citing the document version of each source, and SHALL flag every case where the two sources give different statuses for the same assumption (for example A-02 or A-03 "Accepted" in the log while OI-05 is "Open") by showing both values side by side for the Human_Owner.
9. IF any difference between the Assumption Validation Log and OI-05 is flagged, THEN THE Test_Strategy SHALL give SC-08 the status "Pending Human_Owner" and SHALL leave the difference unresolved, without choosing either source as correct.
10. THE Test_Strategy SHALL state that the Human_Owner makes the Go/No-Go decision and that the AI only presents the evidence; any AI recommendation SHALL be labelled "Recommendation" with its reasons, and the Go/No-Go decision field (decision, date, decided by) SHALL stay blank until the Human_Owner completes it.
11. THE Test_Strategy SHALL note that SC-07 refers to "Critical or High" defects while the defect severity scale is Critical, Major and Minor, SHALL record PO_Decision DEC-009 that "High" in SC-07 means Major, and SHALL therefore treat both Critical and Major Known_Defects as in scope for SC-07 in criteria 6 and 7.

### Requirement 9: Defect and flaky-test management

**User Story:** As a QE Lead, I want one clear process for defects and a separate one for flaky tests, so that unstable tests are never reported as site defects.

#### Acceptance Criteria

1. THE Test_Strategy SHALL define the defect life cycle as a list of named states from "found" to "closed", SHALL state for each move between states whether the AI or the Human_Owner makes it, SHALL state that a defect reaches "closed" only when the Human_Owner rejects it or a re-test against the cited Acceptance_Criterion passes, and SHALL name `docs/01-requirements/Exploratory-Session-01.md` (Exploratory Session 01) as where defects are recorded until a defect tracker exists.
2. THE Test_Strategy SHALL use the severity scale already applied to DEF-001 to DEF-020 (Critical, Major, Minor), SHALL give a one-sentence definition of each severity level, SHALL state that the Human_Owner sets each severity and priority, and SHALL state that the AI may propose a severity only with a written reason.
3. WHEN a Test_Case finds a new difference from the Backlog, THE Test_Strategy SHALL require the AI to present to the Human_Owner: the Test_Case ID, the cited Acceptance_Criterion or PO_Decision, the expected result, the actual result, the steps, the test user, the date, a screenshot or equivalent record, and a proposed ID equal to the next unused number from DEF-021 upwards.
4. WHEN the AI presents a new difference from the Backlog, THE Test_Strategy SHALL require the difference to stay out of the defect log until the Human_Owner confirms it is a defect, and SHALL require the AI to record the Human_Owner's reason in the session record if the Human_Owner rejects it.
5. THE Test_Strategy SHALL require each Flaky_Test to be recorded in a flaky-test log separate from the defect log, with the Test_Case ID, the date, the failure seen, the number of retries and the retry result, and SHALL state that a Flaky_Test entry is never counted as a defect or used as the only evidence for a defect.
6. WHEN a Test_Case fails, THE Test_Strategy SHALL require one re-run of the Test_Case in a fresh browser context with no change to the test before the failure is classified, SHALL classify the failure as a Flaky_Test if the re-run passes, and SHALL treat it as a new difference from the Backlog under criterion 3 if the re-run fails the same way.
7. IF a test result touches an unresolved conflict between stories (for example OI-07, where the lockout message in US-004 confirms the password and conflicts with US-002 AC2), or depends on text tagged `[PO-pending]`, THEN THE Test_Strategy SHALL require the result to be reported to the Human_Owner as an open decision, not as a defect, citing each conflicting Acceptance_Criterion or OB-nn entry and the observed result, and SHALL require the Test_Case to be marked "Blocked: needs PO decision".

### Requirement 10: Roles and open items

**User Story:** As a QE Lead, I want the strategy to say who does what and which items are still open, so that AI drafts are never mistaken for decisions.

#### Acceptance Criteria

1. THE Test_Strategy SHALL contain a roles table that names the AI as the author of drafts (documents, test cases and evidence) and names the Human_Owner as the only decider for each of these 6 decision types: severities, priorities, what counts as a defect, changes to requirements, risk acceptance and Go/No-Go. For each decision type, the table SHALL state that the AI may only recommend, with reasons.
2. THE Test_Strategy SHALL list Open_Items OI-05 (A-02 and A-03 acceptance needed by Day 7), OI-07 (lockout message confirms the password) and OI-08 (QAR-001 Critical findings need human confirmation). For each Open_Item, THE Test_Strategy SHALL give the status recorded in Backlog v0.3, the stories or deliverables it affects, whether it blocks any Test_Case (yes or no, with the Test_Case IDs if yes), and the day by which a decision is needed, or "not set" if the Backlog gives no day.
3. THE Deliverable_Set SHALL cite the QA_Finding ID at each place where a document uses a QA_Finding as an input.
4. THE Test_Strategy SHALL use QA_Findings QA-AMB-01 (rounding at half a cent), QA-MIS-01 (checkout step order), QA-TST-05 (test-user expected-result matrix) and QA-TST-06 (test isolation) as inputs. For each of the four, THE Test_Strategy SHALL name the deliverable and the section or Test_Case IDs where it is applied, covering at least: QA-AMB-01 in the US-027 order-total Test_Cases, QA-MIS-01 in the US-034 Test_Cases, QA-TST-05 in the Test_User_Matrix, and QA-TST-06 in the test isolation rule and the US-019 and US-021 Test_Cases.
5. WHILE OI-08 is open, THE Deliverable_Set SHALL label each cited QA_Finding "Unconfirmed (OI-08)" next to the QA_Finding ID.
6. WHILE OI-08 is open, THE Deliverable_Set SHALL use no QA_Finding as the source of an expected result, a severity or a defect decision, and SHALL present each QA_Finding recommendation (for example the half-up rounding rule in QA-AMB-01) as a proposal for the Human_Owner.
7. IF the Human_Owner rejects or changes a QA_Finding when closing OI-08, THEN THE Deliverable_Set SHALL list each place that cites that QA_Finding as "needs review", and SHALL leave that content unchanged until the Human_Owner approves an update.

### Requirement 11: Test-user matrix

**User Story:** As a QE Lead, I want the expected result of each story for each special test user, so that degraded conditions are tested against the stories and not against what the site does.

#### Acceptance Criteria

1. THE Test_User_Matrix SHALL have exactly 23 rows, one per High_Story in Backlog v0.3, identified by story ID (`US-nnn`) and title, and exactly 6 columns of results, one per Special_Test_User, giving 138 result cells.
2. THE Test_User_Matrix SHALL state, for each of the 6 Special_Test_Users, the production condition it simulates and the linked Risk, as given in BV-001 Section 4.3 and the BV-001 risk register: standard_user as the baseline happy path, locked_out_user as a suspended or locked account (R-10, confirmed by DEC-010), problem_user as a faulty release (R-06), performance_glitch_user as degraded performance (R-09), error_user as errors on specific actions (R-05), and visual_user as a visual regression (R-12). WHERE no Risk exists for a Special_Test_User, THE Test_User_Matrix SHALL show "none".
3. THE Test_User_Matrix SHALL give, in each applicable cell, the expected result taken from the story's Acceptance_Criteria, citing each source as "US-nnn ACn".
4. THE Test_User_Matrix SHALL set the expected result for problem_user, error_user, visual_user and performance_glitch_user, in every row, word for word the same as the expected result for standard_user in that row, because the Backlog defines one expected behaviour for all logged-in customers.
5. THE Test_User_Matrix SHALL give locked_out_user the US-004 expected result (refused at login) in the US-004 row, and SHALL mark each other High_Story row that needs a logged-in customer "Not applicable" with the reason that locked_out_user cannot log in.
6. IF a Known_Defect (DEF-001 to DEF-020) makes a cell fail, THEN THE Test_User_Matrix SHALL show the Known_Defect ID in that cell next to the expected result, and SHALL leave the expected result unchanged.
7. THE Test_User_Matrix SHALL show, for each of the 6 Special_Test_Users, whether a customer can complete a purchase, meaning the customer reaches the Checkout complete page after Finish. The answer SHALL be one of "Yes", "No" or "Not applicable", and SHALL cite as evidence the Known_Defect IDs or the Exploratory Session 01 observation, with its date.
8. THE Test_User_Matrix SHALL support SC-06 by giving each of the four degraded conditions (problem_user, performance_glitch_user, error_user and visual_user) a filled cell in all 23 High_Story rows.
9. THE Test_User_Matrix SHALL leave no cell blank, and each cell SHALL hold either an expected result with its "US-nnn ACn" source or "Not applicable" with a reason.
10. IF the only source for a cell's expected result is Backlog text tagged `[PO-pending]` (OB register `OB-nn`), THEN THE Test_User_Matrix SHALL leave the expected result out of that cell, mark the cell "Awaiting PO decision", and cite the `OB-nn` ID.
11. THE Test_User_Matrix SHALL give the performance_glitch_user expected result as a functional outcome only, with no response-time threshold, and SHALL state that this follows CON-03 (no performance testing on the shared demo).

### Requirement 12: Test cases for High stories

**User Story:** As a QE Lead, I want written test cases for every High story, so that the Day 4 automation has a reviewed, traceable source.

#### Acceptance Criteria

1. THE Test_Case_Set SHALL contain at least one Test_Case for each Acceptance_Criterion of each of the 23 High_Stories in Backlog v0.3 that is not a Not_Testable_AC.
2. THE Test_Case_Set SHALL give each Test_Case all of the following: an ID unique within the Test_Case_Set; a title; the story ID and Acceptance_Criterion it covers (written "US-nnn ACn"); the Special_Test_User it runs as; a priority of High, Medium or Low, marked "proposed" until the Human_Owner approves it; Given/When/Then steps; an expected result citing its source Acceptance_Criterion or PO_Decision; and the ID of each Known_Defect logged against that Acceptance_Criterion, or "none".
3. THE Test_Case_Set SHALL write each step as an action a customer can take in the SUT's UI (open a URL, click, type, use the browser Back button). The only exception is a passive security check that the Acceptance_Criterion requires, limited to one request, one cookie edit or one browser-devtools inspection per Test_Case (for example US-035 AC1: one cookie set by hand), with no automated attacks (CON-03).
4. THE Test_Case_Set SHALL include, for US-034, one Test_Case that opens the Checkout overview page directly by URL before valid checkout details are submitted and expects the Checkout information page (US-034 AC1), and one Test_Case that opens the Checkout complete page directly by URL before Finish is selected and expects no "Thank you for your order!" message and the same cart items and count as before the URL was opened (US-034 AC2).
5. THE Test_Case_Set SHALL include, for US-021, three Test_Cases that each start with a customer who logged out with at least 1 item in the cart: one where a different Special_Test_User logs in on the same browser and expects an empty cart (AC1); one where the same customer logs back in and expects an empty cart (AC2, DEC-003); and one that inspects browser storage after logout and expects no `cart-contents` entry (AC3).
6. THE Test_Case_Set SHALL include Test_Cases for US-035 AC2 that confirm or rule out DEF-019, because the evidence for DEF-019 is indirect. These SHALL be: one Test_Case where the customer performs a store action at least every 5 minutes for 15 minutes after login and expects to still be logged in; one Test_Case with 15 minutes of inactivity after login that expects the session to still be active; and one Test_Case with more than 30 minutes of inactivity that expects the login page on the next store action.
7. IF an Acceptance_Criterion of a High_Story is a Not_Testable_AC, THEN THE Test_Case_Set SHALL list that Acceptance_Criterion with the reason it cannot be seen through the UI (CON-02) and its Residual_Risk, instead of a Test_Case.
8. WHEN a US-035 AC2 Test_Case result is recorded, THE Test_Case_Set SHALL record the observed time from login, or from the last action, to the return to the login page, and SHALL present that result to the Human_Owner as evidence for or against DEF-019 without deciding the defect status or severity.

### Requirement 13: Order total test design

**User Story:** As a QE Lead, I want the order total tested for every possible cart, so that a wrong charge cannot slip through a sample.

#### Acceptance Criteria

1. THE Test_Case_Set SHALL cover each of the 63 non-empty combinations of the 6 Reference_Catalogue products for US-027 exactly once, with a quantity of 1 for each product in the combination, and SHALL give each combination its own Test_Case ID.
2. THE Test_Case_Set SHALL define, for each of the 63 combinations, three expected values calculated from the Reference_Catalogue and not read from the SUT: the item total (the sum of the Reference_Catalogue prices in the combination), the tax (8% of the item total, rounded to the nearest cent) and the total (the item total plus the rounded tax).
3. THE Test_Case_Set SHALL check that the item total, tax and total on the Checkout overview page are each shown as "$" followed by digits, a decimal point and exactly 2 digits (US-027 AC4), and SHALL record a fail when a shown value has any other number of decimal places or differs from the expected value by any amount.
4. THE Test_Case_Set SHALL show the unrounded tax for each of the 63 combinations to 4 decimal places. It SHALL state how many of the 63 fall exactly at half a cent before rounding (QA-AMB-01), and SHALL give the reason: an item total of N whole cents gives a tax of 2N/25 cents, so the fraction of a cent is always a multiple of 0.04 cent and can never be exactly 0.5 cent.
5. IF any of the 63 expected tax values falls exactly at half a cent, THEN THE Test_Case_Set SHALL mark those combinations "Blocked: needs PO decision on rounding" until a PO_Decision sets the rounding rule.
6. THE Test_Case_Set SHALL include at least one Test_Case for visual_user, linked to DEF-016, that records each product price shown on the Products page and the Cart page and the item total shown on the Checkout overview page. The Test_Case SHALL compare each shown price with the Reference_Catalogue price, and the shown item total with both the sum of the shown prices and the sum of the Reference_Catalogue prices.
7. THE Test_Case_Set SHALL include, as a check on its own calculation, the expected values for the smallest and largest carts: Onesie only (item total $7.99, tax $0.64, total $8.63) and all 6 products (item total $129.94, tax $10.40, total $140.34).
8. THE Traceability_Matrix SHALL link all 63 combination Test_Cases to DEF-008, so that a test run shows which carts produce a floating-point error in the item total.

### Requirement 14: Acceptance criteria that cannot be tested through the UI

**User Story:** As a QE Lead, I want untestable acceptance criteria marked honestly, so that no "pass" stands for evidence we can't collect.

#### Acceptance Criteria

1. THE Test_Case_Set SHALL list every Not_Testable_AC in one table, and SHALL mark each listed Not_Testable_AC "Not testable in MVP 1". The table SHALL include at least US-030 AC4 (one Finish places one order), US-028 AC2 (payment identifies the stored card), US-033 AC1 (unique order number) and US-033 AC2 (confirmation email). It SHALL also include every other Acceptance_Criterion that the review in criterion 2 classifies as not testable through the UI.
2. THE Test_Case_Set SHALL review each Acceptance_Criterion that QA-TST-01 flags: US-022 AC3, US-028 AC2, US-030 AC4, and US-033 AC1 and AC2. For each one, THE Test_Case_Set SHALL record one of two classifications, "Testable through the UI" or "Not testable in MVP 1". It SHALL give a reason that names the UI evidence that is missing (for example, no order record, no account data or no email) and cites constraint CON-02. It SHALL mark QA-TST-01 as unconfirmed while Open_Item OI-08 is open.
3. THE Test_Case_Set SHALL name the Residual_Risk for each Not_Testable_AC and SHALL link that Residual_Risk to the matching Risk. Two links are known: R-02 for US-028 AC2, and R-04 for US-033 AC1 and AC2.
4. IF no Risk in the BV-001 risk register matches the Residual_Risk of a Not_Testable_AC, THEN THE Test_Case_Set SHALL record "No matching Risk" against that Not_Testable_AC and SHALL list the Residual_Risk as a proposed new Risk for the Human_Owner to approve.
5. THE Test_Case_Set SHALL record no pass or fail result for a Not_Testable_AC, and SHALL leave every Not_Testable_AC out of all pass, fail and coverage counts.
6. THE Traceability_Matrix SHALL show "Not testable in MVP 1" in the Test_Case column of each Not_Testable_AC row, and SHALL show the linked Risk, or "No matching Risk", in the Risk column of that row.
7. IF part of a Not_Testable_AC can be seen in the UI (for example, for US-030 AC4, that one Finish opens the Checkout complete page and empties the cart), THEN THE Test_Case_Set SHALL test the visible part in a separate Test_Case. That Test_Case SHALL cite the Not_Testable_AC and SHALL state which part remains untested. A pass of that Test_Case SHALL NOT be recorded as a pass of the Not_Testable_AC.
8. THE Test_Case_Set SHALL record the acceptance status of each Residual_Risk as "Awaiting Human_Owner decision" until the Human_Owner accepts or rejects the Residual_Risk.

### Requirement 15: Known defects in test cases

**User Story:** As a QE Lead, I want test cases for known failures to say so, so that an expected failure is not reported as a new defect.

#### Acceptance Criteria

1. WHERE a Known_Defect affects an Acceptance_Criterion, THE Test_Case_Set SHALL mark "Expected to fail" each Test_Case for that Acceptance_Criterion whose Special_Test_User and data match the conditions recorded for the Known_Defect in Exploratory Session 01, and SHALL cite the Known_Defect ID in each marked Test_Case (for example, DEF-010 marks the US-012 Test_Cases for problem_user and error_user, and leaves the standard_user Test_Case unmarked).
2. THE Test_Case_Set SHALL keep the expected result of an "Expected to fail" Test_Case equal to the Acceptance_Criterion or PO_Decision it cites, and SHALL show in a separate "Observed behaviour" entry the behaviour recorded for the Known_Defect in Exploratory Session 01, with the date it was seen.
3. WHERE a Known_Defect affects only some data rows of a Test_Case (for example DEF-008 for some US-027 carts), THE Test_Case_Set SHALL mark "Expected to fail" only the rows recorded as affected, and SHALL state that the other rows have unknown status for that Known_Defect and are not marked "Expected to fail".
4. THE Test_Case_Set SHALL contain a Known_Defect coverage table with one row for each of DEF-001 to DEF-020, giving the Known_Defect ID, the story or stories it affects, the story priority, and either the IDs of the Test_Cases that cite it or the reason it has no Test_Case.
5. IF a Known_Defect has no Test_Case, THEN THE Test_Case_Set SHALL give one of these reasons in the coverage table: the affected story is not a High_Story (for example DEF-003 on US-029 Medium, DEF-005 on US-020 Low, DEF-012 on sorting Low, DEF-020 on US-009 Medium), or the Known_Defect has no story in the Backlog (for example DEF-018, cross-cutting). The Test_Case_Set SHALL also list each such Known_Defect as untested for the Human_Owner.
6. THE Test_Case_Set SHALL mark each US-007 Test_Case "Expected to fail", cite Risk R-01, and state that the SUT cannot be fixed (CON-01) and that a US-007 failure is not a new defect.
7. IF an "Expected to fail" Test_Case passes, THEN THE Test_Case_Set SHALL require the tester to record the result against the cited Known_Defect as "Passed: Known_Defect may be fixed, re-test needed" and leave the Known_Defect open for the Human_Owner to decide.
8. IF an "Expected to fail" Test_Case fails with behaviour different from its "Observed behaviour" entry, THEN THE Test_Case_Set SHALL require the tester to record the difference as a possible new defect, with the evidence, for the Human_Owner to decide.

### Requirement 16: Traceability matrix

**User Story:** As a QE Lead, I want each acceptance criterion traced to its tests, risks, defects and success criteria, so that coverage gaps are visible at a glance.

#### Acceptance Criteria

1. THE Traceability_Matrix SHALL contain exactly one row for each Acceptance_Criterion of each of the 23 High_Stories in Backlog PB-001 v0.3, identified as "US-nnn ACn", and each row SHALL list by ID the Test_Cases that verify it, the Risks (R-01 to R-12) it addresses, the Known_Defects (DEF-001 to DEF-020) whose recorded behaviour contradicts it, and the Success_Criteria (SC-01 to SC-08) it supports.
2. IF a row has no link for a column, THEN THE Traceability_Matrix SHALL show "none" in that cell, so that no cell in the Traceability_Matrix is blank.
3. IF an Acceptance_Criterion is a Not_Testable_AC, THEN THE Traceability_Matrix SHALL show "Not testable in MVP 1" in the Test_Case column of its row, and SHALL name the Residual_Risk together with the Risk ID it links to, or "none" where no Risk exists.
4. THE Traceability_Matrix SHALL contain one row for each of SC-01 to SC-08, and each row SHALL list the IDs of the Test_Cases that support the Success_Criterion and, where other evidence is used, the name of the source document.
5. IF no Test_Case supports a Success_Criterion, THEN THE Traceability_Matrix SHALL show "none" in the Test_Case column of that Success_Criterion's row and SHALL name the evidence source used instead (for example the Assumption Validation Log for SC-08, which is evidenced by assumption status).
6. FOR ALL Test_Case IDs in the Test_Case_Set, THE Traceability_Matrix SHALL contain the Test_Case ID, and FOR ALL Test_Case IDs in the Traceability_Matrix, THE Test_Case_Set SHALL contain the Test_Case ID.
7. IF an Acceptance_Criterion of a High_Story is not a Not_Testable_AC and has no Test_Case, THEN THE Traceability_Matrix SHALL mark the row "Coverage gap" and SHALL list the Acceptance_Criterion in a coverage-gap summary for the Human_Owner.
8. IF a Test_Case is marked "Blocked: needs PO decision" in the Test_Case_Set, THEN THE Traceability_Matrix SHALL show "Blocked: needs PO decision" next to that Test_Case ID in every row where the ID appears.
9. IF a Success_Criterion has neither a supporting Test_Case nor another evidence source, THEN THE Traceability_Matrix SHALL mark the Success_Criterion "No evidence" and SHALL list it in the coverage-gap summary for the Human_Owner.

### Requirement 17: Definition of Ready and Definition of Done for tests

**User Story:** As a QE Lead, I want clear ready and done checks for tests, so that a test case is only automated or reported when it is fit to be.

#### Acceptance Criteria

1. THE Test_DoR_DoD SHALL define a Definition of Ready for a Test_Case with these checks: (a) the Acceptance_Criterion under test is not a Not_Testable_AC; (b) the expected result cites a story Acceptance_Criterion in the Backlog or a PO_Decision by ID, and does not use text tagged `[PO-pending]`; (c) the test data uses only the Special_Test_Users and the Reference_Catalogue named in the Test_Strategy; (d) no Open_Item or `OB-nn` item that the expected result depends on is still unresolved.
2. THE Test_DoR_DoD SHALL define a Definition of Done for a Test_Case with these checks: (a) the Human_Owner has reviewed the Test_Case; (b) the Test_Case appears in at least one Traceability_Matrix row linked to its story and Acceptance_Criterion; (c) every Known_Defect that affects the Acceptance_Criterion is cited by its DEF ID, or "none" is recorded; (d) the Test_Case meets each reliability standard in Requirement 7, listed one per check: starts in a fresh browser context with no cookies or storage carried over, waits for a condition and never for a fixed delay, and does not depend on another test or on run order.
3. THE Test_DoR_DoD SHALL give each check a unique ID and SHALL word each check as a yes/no question that a reviewer can answer using only the Backlog, the PO_Decisions, the Test_Strategy, the Test_Case_Set, the Traceability_Matrix and Exploratory Session 01.
4. THE Test_DoR_DoD SHALL mark each Definition of Done check that can only be answered once automated test code exists, including the Requirement 7 reliability checks in criterion 2(d), as "applies from Day 4", and SHALL mark every other check as applying from Day 3.
5. IF any Definition of Ready check for a Test_Case is answered "no", THEN THE Test_DoR_DoD SHALL require the Test_Case to be marked "Not ready" with the IDs of the failed checks listed, and SHALL exclude the Test_Case from automation and from the test execution entry criteria until every Definition of Ready check is answered "yes".
6. IF any applicable Definition of Done check for a Test_Case is answered "no", THEN THE Test_DoR_DoD SHALL require the Test_Case to be marked "Not done" with the IDs of the failed checks listed, and SHALL exclude the Test_Case's result from any reported pass count.
