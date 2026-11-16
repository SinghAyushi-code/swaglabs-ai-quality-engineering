# Swag Labs Store – Test Case Set (MVP Release 1)

| Field | Value |
|---|---|
| Document ID | TST-004 |
| Version | v0.1 |
| Status | Draft |
| Author | Ayushi Singh |
| Sources | Test_Strategy TST-001 v1.0; Test_DoR_DoD TST-002 v1.0; Test_User_Matrix TST-003 v1.0; Product Backlog PB-001 v0.3; Exploratory Session 01 (2026-11-13, decisions to 2026-11-16; no version number; DEC-001 to DEC-023, DEF-001 to DEF-021) |
| AI involvement | Drafted by the AI (Kiro). Content is approved by the Human_Owner, Ayushi Singh. Drafting recorded in AI-026. |

**ID key.** Every ID type used in this document:

| ID type | Full name | Meaning |
|---|---|---|
| PB-nnn | Product Backlog | The Backlog document. PB-001 v0.3 is the test basis. |
| TST-nnn | Test document | The five test documents of this set: TST-001 Test_Strategy, TST-002 Test_DoR_DoD, TST-003 Test_User_Matrix, TST-004 (this Test_Case_Set), TST-005 Traceability_Matrix. |
| US-nnn | User story | A story in the Backlog, for example US-002. |
| US-nnn ACn | Acceptance criterion | Numbered condition n under story US-nnn, for example US-005 AC1. |
| DEF-nnn | Defect | A Known_Defect logged in Exploratory Session 01 (DEF-001 to DEF-021). |
| DEC-nnn | PO decision | A recorded Product Owner decision in Exploratory Session 01 (DEC-001 to DEC-023). |
| OB-nn | Observed behaviour | Site behaviour copied into the Backlog and then decided by the PO (OB-01 to OB-08, all decided in DEC-007). Never an expected-result source. |
| OI-nn | Open item | An unresolved item listed in the Backlog, for example OI-07 (the US-002/US-004 wrong-password conflict). |
| R-nn | Risk | An entry in the BV-001 risk register, for example R-01. |
| CON-nn | Constraint | A project constraint in BV-001 Section 9, for example CON-01 (the SUT cannot be changed) or CON-03 (no load, performance or attack testing). |
| QA-xxx-nn | QA finding | A finding in QAR-001, for example QA-TST-06 Unconfirmed (OI-08). Every QA finding is unconfirmed while OI-08 is open. |
| AI-nnn | AI-Usage-Log row | A row in `docs/00-ai-governance/AI-Usage-Log.md`. |
| TC-nnn-nn | Test case | A test case for story US-nnn, for example TC-005-01. `TC-027-Cnn` is US-027 cart combination nn; `TC-E2E-nn` is an end-to-end journey. |
| DOR-nn | Definition of Ready check | A check a test case must pass before it is automated or run (TST-002 §2). |
| DOD-nn | Definition of Done check | A check a test case must pass before its result is counted (TST-002 §3). |

**Terms.** Human_Owner, Special_Test_User, Reference_Catalogue, Known_Defect, Not_Testable_AC and Flaky_Test have the meanings in the glossary of the `test-strategy` spec and in TST-001. "Human_Owner" is Ayushi Singh, who makes every decision. "The AI" is Kiro, which drafts and recommends.

## 1. How to read this document

### 1.1 Test case template

Each test case is a level-4 heading `#### TC-nnn-nn Title` followed by this two-column table:

| Field | Content | Allowed values / format |
|---|---|---|
| Covers | Acceptance criteria covered | One or more "US-nnn ACn"; may add "DEC-nnn" |
| Test user | The Special_Test_User it runs as | One of the 6 usernames |
| Priority | Proposed test priority | "High (proposed)", "Medium (proposed)" or "Low (proposed)" until the Human_Owner approves |
| Status | Readiness | "Ready", "Not ready: DOR-nn", "Blocked: needs PO decision", "Withdrawn: reason" |
| Given | Starting state | Starts with a fresh browser context (TST-001 §7) |
| When | Customer actions in the UI | Numbered actions: open a URL, click, type, browser Back. At most one passive security action (one request, one cookie edit or one devtools inspection) |
| Then (expected result) | Expected result with its source | Each statement ends with its source in brackets, for example "(US-023 AC1)" or "(DEC-001)" |
| Known defects | DEF IDs logged against the covered ACs | "DEF-nnn, ..." or "none" |
| Expected to fail | Whether a Known_Defect's recorded conditions match this test user and data | "No", or "Yes: DEF-nnn" |
| Observed behaviour | Only when Expected to fail is Yes: behaviour recorded in Session 01 and the date | For example "Finish does nothing (Session 01, 2026-11-13)" |
| Automation | Day 4 plan (recommendation) | "Planned for Day 4" or "Manual: reason" (for example "needs a 30-minute idle period") |

The "Then" field never cites an OB-nn item, a QA finding or observed behaviour. Observed behaviour goes only in its own field.

### 1.2 Status values

| Status | Meaning |
|---|---|
| Ready | Every Definition of Ready check (TST-002 §2, DOR-01 to DOR-04) is "yes". The test case can be automated and run. |
| Not ready: DOR-nn | At least one Definition of Ready check is "no". The failing check IDs are listed. The test case is not automated and entry criterion EN-01 (TST-001 §8.1) is "no" for it. |
| Blocked: needs PO decision | The expected result depends on an open item (for example OI-07) or on text tagged `[PO-pending]`, so no Acceptance_Criterion or PO_Decision defines it yet. No pass or fail result is recorded. Listed in TST-004 §8 (not written in this pass). A test case can show both "Blocked: needs PO decision" and "Not ready: DOR-nn" together. |
| Withdrawn: reason | The test case is no longer run. Its ID is never reused. |

### 1.3 "Expected to fail" rule

A test case is marked "Expected to fail: DEF-nnn" only when Exploratory Session 01 records that Known_Defect for the Acceptance_Criterion the test case covers, for the same Special_Test_User and data conditions recorded against it (TST-001 §9.2; Requirement 15 of the `test-strategy` spec).

- The expected result in "Then" always stays the Acceptance_Criterion or PO_Decision, never the observed (failing) behaviour. The failing behaviour goes only in "Observed behaviour", with the date it was seen in Session 01.
- Where a defect affects only one Special_Test_User's test case for an Acceptance_Criterion, test cases for other users on the same criterion are left unmarked ("Expected to fail: No").
- US-007 test cases are always "Expected to fail", citing Risk R-01 and constraint CON-01 (the SUT cannot be changed), and state that a US-007 failure is not a new defect (TST-001 §9.2, Requirement 15.6).
- If an "Expected to fail" test case passes when run, the result is recorded as "Passed: Known_Defect may be fixed, re-test needed" and the Known_Defect stays open for the Human_Owner (TST-004 §9, not written in this pass).
- If an "Expected to fail" test case fails with behaviour different from its "Observed behaviour" entry, the difference is recorded as a possible new defect, with evidence, for the Human_Owner to decide (TST-004 §9, not written in this pass).

## 2. Test cases by story

Test cases are written one subsection per High story, in Backlog order. This pass covers US-001, US-002, US-004, US-005, US-006 and US-007.

### US-001 Log in with valid credentials

#### TC-001-01 Valid login reaches the Products page

| Field | Content |
|---|---|
| Covers | US-001 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Enter the `standard_user` username and the password from environment variable `SAUCE_PASSWORD`. 3. Select Login. |
| Then | 1. The Products page opens. (US-001 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-001-02 Products page shows the cart icon and the menu after login

| Field | Content |
|---|---|
| Covers | US-001 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Enter the `standard_user` username and the password from environment variable `SAUCE_PASSWORD`. 3. Select Login. |
| Then | 1. The Products page shows the cart icon. (US-001 AC2) 2. The Products page shows the menu. (US-001 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

### US-002 Refuse invalid credentials

#### TC-002-01 Wrong username and password shows the generic refusal message

| Field | Content |
|---|---|
| Covers | US-002 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Enter a username and password that do not match any account. 3. Select Login. |
| Then | 1. The login page is still shown. (US-002 AC1) 2. The message "Epic sadface: Username and password do not match any user in this service" is shown. (US-002 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-002-02 The refusal message does not say which field was wrong

| Field | Content |
|---|---|
| Covers | US-002 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Enter a valid username with a wrong password. 3. Select Login. 4. Record the exact message text. 5. Repeat steps 1 to 4 with an unknown username and any password. |
| Then | 1. Both attempts show the same message, with no mention of which field (username or password) was wrong. (US-002 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-002-03 Dismissing the error clears it

| Field | Content |
|---|---|
| Covers | US-002 AC3 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Enter a username and password that do not match any account. 3. Select Login. 4. Select the dismiss (X) control on the error message. |
| Then | 1. The error message disappears. (US-002 AC3) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-002-04 Usernames are case-sensitive

| Field | Content |
|---|---|
| Covers | US-002 AC4 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Enter "Standard_User" (the `standard_user` username with the first letter capitalised) and the correct password. 3. Select Login. |
| Then | 1. Login is refused, and the US-002 AC1 message is shown. (US-002 AC4, DEC-007) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-002-05 Usernames are not trimmed

| Field | Content |
|---|---|
| Covers | US-002 AC4 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Enter the `standard_user` username followed by one trailing space, with the correct password. 3. Select Login. |
| Then | 1. Login is refused, and the US-002 AC1 message is shown. (US-002 AC4, DEC-007) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-002-06 Wrong password on a locked account (OI-07)

| Field | Content |
|---|---|
| Covers | US-002 AC1 |
| Test user | locked_out_user |
| Priority | High (proposed) |
| Status | Blocked: needs PO decision |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Enter the `locked_out_user` username with a wrong password (not the password from environment variable `SAUCE_PASSWORD`). 3. Select Login. |
| Then | No expected result is defined. US-002 AC1 (generic refusal message for any non-matching credentials) and US-004 AC1 (lockout message, which only appears with the correct password) both describe this case, and OI-07 is open on which applies. No Acceptance_Criterion or PO_Decision resolves it. |
| Known defects | none |
| Expected to fail | Not applicable: no result is recorded while blocked |
| Observed behaviour | Not applicable |
| Automation | Manual: blocked until OI-07 is decided; not automated while "Blocked: needs PO decision" |

### US-004 Explain a locked account

#### TC-004-01 Locked account is refused with the lockout message

| Field | Content |
|---|---|
| Covers | US-004 AC1 |
| Test user | locked_out_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Enter the `locked_out_user` username and the correct password from environment variable `SAUCE_PASSWORD`. 3. Select Login. |
| Then | 1. The login page is still shown. (US-004 AC1) 2. The message "Epic sadface: Sorry, this user has been locked out." is shown. (US-004 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-004-02 No store page is reachable for a locked account, even by hand-setting the login cookie

| Field | Content |
|---|---|
| Covers | US-004 AC2 |
| Test user | locked_out_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Without logging in, set the `session-username` cookie by hand to the `locked_out_user` username (one cookie action only; CON-03). 2. Open the Products page URL directly. |
| Then | 1. The login page is shown, not a store page. (US-004 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 (one cookie edit, no loops) |

### US-005 Protect store pages from unauthenticated access

#### TC-005-01 Products page redirects to login when not authenticated

| Field | Content |
|---|---|
| Covers | US-005 AC1, US-005 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Without logging in, open the Products page URL (`/inventory.html`) directly. |
| Then | 1. The login page is shown. (US-005 AC1) 2. The message "Epic sadface: You can only access '/inventory.html' when you are logged in." is shown, naming the page. (US-005 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-005-02 Product detail page redirects to login when not authenticated

| Field | Content |
|---|---|
| Covers | US-005 AC1, US-005 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Without logging in, open a product detail page URL (`/inventory-item.html?id=4`) directly. |
| Then | 1. The login page is shown. (US-005 AC1) 2. The message "Epic sadface: You can only access '/inventory-item.html' when you are logged in." is shown, naming the page. (US-005 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-005-03 Cart page redirects to login when not authenticated

| Field | Content |
|---|---|
| Covers | US-005 AC1, US-005 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Without logging in, open the Cart page URL (`/cart.html`) directly. |
| Then | 1. The login page is shown. (US-005 AC1) 2. The message "Epic sadface: You can only access '/cart.html' when you are logged in." is shown, naming the page. (US-005 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-005-04 Checkout information page redirects to login when not authenticated

| Field | Content |
|---|---|
| Covers | US-005 AC1, US-005 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Without logging in, open the Checkout information page URL (`/checkout-step-one.html`) directly. |
| Then | 1. The login page is shown. (US-005 AC1) 2. The message "Epic sadface: You can only access '/checkout-step-one.html' when you are logged in." is shown, naming the page. (US-005 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-005-05 Checkout overview page redirects to login when not authenticated

| Field | Content |
|---|---|
| Covers | US-005 AC1, US-005 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Without logging in, open the Checkout overview page URL (`/checkout-step-two.html`) directly. |
| Then | 1. The login page is shown. (US-005 AC1) 2. The message "Epic sadface: You can only access '/checkout-step-two.html' when you are logged in." is shown, naming the page. (US-005 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-005-06 Checkout complete page redirects to login when not authenticated

| Field | Content |
|---|---|
| Covers | US-005 AC1, US-005 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Without logging in, open the Checkout complete page URL (`/checkout-complete.html`) directly. |
| Then | 1. The login page is shown. (US-005 AC1) 2. The message "Epic sadface: You can only access '/checkout-complete.html' when you are logged in." is shown, naming the page. (US-005 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

### US-006 Log out

#### TC-006-01 Logout returns to the login page

| Field | Content |
|---|---|
| Covers | US-006 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`. |
| When | 1. Open the menu. 2. Select Logout. |
| Then | 1. The login page is shown. (US-006 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-006-02 Browser Back after logout shows the login page, not store content

| Field | Content |
|---|---|
| Covers | US-006 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user` and on the Products page. |
| When | 1. Open the menu and select Logout. 2. Select the browser Back button. |
| Then | 1. The login page is shown, not store content. (US-006 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-006-03 Opening a store URL after logout shows the login page, not store content

| Field | Content |
|---|---|
| Covers | US-006 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user` and on the Products page. |
| When | 1. Open the menu and select Logout. 2. Open the Products page URL (`/inventory.html`) directly. |
| Then | 1. The login page is shown, not store content. (US-006 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### US-006 AC3: cart after logout

US-006 AC3 states that what happens to the cart after logout is covered by US-021. See US-021 test cases, TST-004 §2 (not yet written in this pass; planned for sub-task 4.3).

### US-007 Do not display credentials on the login page

All US-007 test cases are marked "Expected to fail: DEF-021". DEF-021 (Major, DEC-023) is the logged Known_Defect for this story: the login page shows every username and the shared password (confirmed 2026-11-13, DEC-021). Each test case cites Risk R-01 and constraint CON-01 (the SUT cannot be changed), and states that a US-007 failure is not a new defect (TST-001 §9.2, Requirement 15.6).

#### TC-007-01 No usernames are visible on the login page

| Field | Content |
|---|---|
| Covers | US-007 AC1 |
| Test user | Not applicable: no login is needed to view the login page |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Inspect the full visible page content for any username text. |
| Then | 1. No usernames are visible anywhere on the login page. (US-007 AC1) |
| Known defects | DEF-021 |
| Expected to fail | Yes: DEF-021 (R-01, CON-01; a US-007 failure is not a new defect) |
| Observed behaviour | The login page lists every username (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail, R-01, CON-01) |

#### TC-007-02 No passwords are visible on the login page

| Field | Content |
|---|---|
| Covers | US-007 AC1 |
| Test user | Not applicable: no login is needed to view the login page |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Open the login page. 2. Inspect the full visible page content for any password text. |
| Then | 1. No passwords are visible anywhere on the login page. (US-007 AC1) |
| Known defects | DEF-021 |
| Expected to fail | Yes: DEF-021 (R-01, CON-01; a US-007 failure is not a new defect) |
| Observed behaviour | The login page shows the shared password (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail, R-01, CON-01) |
### US-008 View the product list

#### TC-008-01 The Products page lists exactly the 6 reference-catalogue products

| Field | Content |
|---|---|
| Covers | US-008 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`. |
| When | 1. Open the Products page. 2. Record the full list of products shown. |
| Then | 1. The page lists exactly the 6 products named in the Reference_Catalogue (US-008 AC1), and no other product. (US-008 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-008-02 Each product shows a name, a short description, a price and an image

| Field | Content |
|---|---|
| Covers | US-008 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`. |
| When | 1. Open the Products page. 2. For each of the 6 products, check for a name, a short description, a price and an image. |
| Then | 1. Each of the 6 products shows a name, a short description, a price and an image. (US-008 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-008-03 Each product shows its own image, not a placeholder or another product's image

| Field | Content |
|---|---|
| Covers | US-008 AC3 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`. |
| When | 1. Open the Products page. 2. For each of the 6 products, record the image shown. |
| Then | 1. Each of the 6 products shows its own image; no two products show the same image, and no product shows a placeholder image. (US-008 AC3) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-008-04 problem_user: each product shows its own image, not a placeholder

| Field | Content |
|---|---|
| Covers | US-008 AC3 |
| Test user | problem_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `problem_user`. |
| When | 1. Open the Products page. 2. For each of the 6 products, record the image shown. |
| Then | 1. Each of the 6 products shows its own image; no two products show the same image, and no product shows a placeholder image. (US-008 AC3) |
| Known defects | DEF-009 |
| Expected to fail | Yes: DEF-009 |
| Observed behaviour | All 6 products show the same "not found" image (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail) |

#### TC-008-05 Each price matches the Reference_Catalogue, in US dollars with 2 decimal places

| Field | Content |
|---|---|
| Covers | US-008 AC4 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`. |
| When | 1. Open the Products page. 2. Record the price shown for each of the 6 products. |
| Then | 1. Each price matches the Reference_Catalogue (US-008, Reference catalogue table): Sauce Labs Backpack $29.99, Sauce Labs Bike Light $9.99, Sauce Labs Bolt T-Shirt $15.99, Sauce Labs Fleece Jacket $49.99, Sauce Labs Onesie $7.99, Test.allTheThings() T-Shirt (Red) $15.99. 2. Each price is shown in US dollars with exactly 2 decimal places. (US-008 AC4) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-008-06 Each product has an Add to cart control

| Field | Content |
|---|---|
| Covers | US-008 AC5 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an empty cart. |
| When | 1. Open the Products page. 2. For each of the 6 products, check for an Add to cart control. |
| Then | 1. Each of the 6 products shows an Add to cart control. (US-008 AC5) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

Note: the `visual_user` price-comparison check for US-008 AC4 (prices shown differ from prices charged, DEF-016/DEF-017) is written as TC-027-01, not here (see TST-004 §3, planned for sub-task 4.5).

### US-012 Add a product from the product list

#### TC-012-01 Adding a product from the product list adds it and changes its control to Remove

| Field | Content |
|---|---|
| Covers | US-012 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an empty cart. |
| When | 1. Open the Products page. 2. Select Add to cart on the Sauce Labs Backpack. |
| Then | 1. The Sauce Labs Backpack is added to the cart. (US-012 AC1) 2. Its control changes from Add to cart to Remove. (US-012 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-012-02 Adding a product increases the cart badge count by 1

| Field | Content |
|---|---|
| Covers | US-012 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an empty cart. |
| When | 1. Open the Products page. 2. Record the cart badge count. 3. Select Add to cart on the Sauce Labs Bike Light. 4. Record the cart badge count again. |
| Then | 1. The cart badge count after adding is 1 more than before adding. (US-012 AC2, US-016) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-012-03 Add to cart works for every product in the Reference_Catalogue (standard_user)

| Field | Content |
|---|---|
| Covers | US-012 AC3 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an empty cart. |
| When | 1. Open the Products page. 2. In turn, select Add to cart on each of the 6 Reference_Catalogue products: Sauce Labs Backpack, Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red). After each, record whether it was added, whether its control changed to Remove, and the cart badge count. |
| Then | 1. For each of the 6 products, it is added to the cart, its control changes to Remove, and the cart badge count increases by 1. (US-012 AC1, AC2, AC3) This is run once per product, across all 6 products in a single pass. |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 (data-driven across the 6 products) |

#### TC-012-04 Add to cart fails for 3 products (problem_user)

| Field | Content |
|---|---|
| Covers | US-012 AC3 |
| Test user | problem_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `problem_user`, with an empty cart. |
| When | 1. Open the Products page. 2. In turn, select Add to cart on each of the 6 Reference_Catalogue products. After each, record whether it was added, whether its control changed to Remove, and the cart badge count. |
| Then | 1. For each of the 6 products, it is added to the cart, its control changes to Remove, and the cart badge count increases by 1. (US-012 AC1, AC2, AC3) This is run once per product, across all 6 products in a single pass. |
| Known defects | DEF-010 |
| Expected to fail | Yes: DEF-010 (for Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket and Test.allTheThings() T-Shirt (Red) only; the other 3 products are not expected to fail) |
| Observed behaviour | Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket and Test.allTheThings() T-Shirt (Red) cannot be added to the cart (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (data-driven across the 6 products) |

#### TC-012-05 Add to cart fails for 3 products (error_user)

| Field | Content |
|---|---|
| Covers | US-012 AC3 |
| Test user | error_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `error_user`, with an empty cart. |
| When | 1. Open the Products page. 2. In turn, select Add to cart on each of the 6 Reference_Catalogue products. After each, record whether it was added, whether its control changed to Remove, and the cart badge count. |
| Then | 1. For each of the 6 products, it is added to the cart, its control changes to Remove, and the cart badge count increases by 1. (US-012 AC1, AC2, AC3) This is run once per product, across all 6 products in a single pass. |
| Known defects | DEF-010 |
| Expected to fail | Yes: DEF-010 (for Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket and Test.allTheThings() T-Shirt (Red) only; the other 3 products are not expected to fail) |
| Observed behaviour | Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket and Test.allTheThings() T-Shirt (Red) cannot be added to the cart (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (data-driven across the 6 products) |

### US-014 Remove a product from the product list or detail page

#### TC-014-01 Removing a product on the Products page removes it and changes its control back to Add to cart

| Field | Content |
|---|---|
| Covers | US-014 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack already added to the cart from the Products page. |
| When | 1. Open the Products page. 2. Select Remove on the Sauce Labs Backpack. |
| Then | 1. The Sauce Labs Backpack is removed from the cart. (US-014 AC1) 2. Its control changes back to Add to cart. (US-014 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-014-02 Removing a product on its detail page removes it and changes its control back to Add to cart

| Field | Content |
|---|---|
| Covers | US-014 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Bike Light already added to the cart. |
| When | 1. Open the Sauce Labs Bike Light detail page. 2. Select Remove. |
| Then | 1. The Sauce Labs Bike Light is removed from the cart. (US-014 AC1) 2. Its control changes back to Add to cart. (US-014 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-014-03 Removing a product decreases the cart badge count by 1, and the badge disappears when the cart is empty

| Field | Content |
|---|---|
| Covers | US-014 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with exactly the Sauce Labs Onesie already added to the cart. |
| When | 1. Open the Products page. 2. Record the cart badge count. 3. Select Remove on the Sauce Labs Onesie. 4. Record the cart badge state again. |
| Then | 1. The cart badge count after removing is 1 less than before removing. (US-014 AC2) 2. Because the cart is now empty, no badge number is shown. (US-014 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-014-04 Remove on the product list does not remove the item (problem_user)

| Field | Content |
|---|---|
| Covers | US-014 AC1 |
| Test user | problem_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `problem_user`, with the Sauce Labs Bike Light already added to the cart from the Products page. |
| When | 1. Open the Products page. 2. Select Remove on the Sauce Labs Bike Light. |
| Then | 1. The Sauce Labs Bike Light is removed from the cart. (US-014 AC1) 2. Its control changes back to Add to cart. (US-014 AC1) |
| Known defects | DEF-011 |
| Expected to fail | Yes: DEF-011 |
| Observed behaviour | Remove on the product list does not remove the item (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail) |

#### TC-014-05 Remove on the product list does not remove the item (error_user)

| Field | Content |
|---|---|
| Covers | US-014 AC1 |
| Test user | error_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `error_user`, with the Sauce Labs Bike Light already added to the cart from the Products page. |
| When | 1. Open the Products page. 2. Select Remove on the Sauce Labs Bike Light. |
| Then | 1. The Sauce Labs Bike Light is removed from the cart. (US-014 AC1) 2. Its control changes back to Add to cart. (US-014 AC1) |
| Known defects | DEF-011 |
| Expected to fail | Yes: DEF-011 |
| Observed behaviour | Remove on the product list does not remove the item (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail) |

### US-015 View my cart

#### TC-015-01 The Cart page lists each item with its quantity, name, description and price

| Field | Content |
|---|---|
| Covers | US-015 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack and Sauce Labs Onesie already added to the cart. |
| When | 1. Select the cart icon from the Products page. |
| Then | 1. The Cart page opens and lists both items, each with its quantity, name, description and price. (US-015 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-015-02 Prices on the Cart page match the Products page

| Field | Content |
|---|---|
| Covers | US-015 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`. |
| When | 1. Open the Products page and record the price shown for the Sauce Labs Fleece Jacket. 2. Add the Sauce Labs Fleece Jacket to the cart. 3. Open the Cart page and record the price shown for the same item. |
| Then | 1. The price shown on the Cart page equals the price shown on the Products page. (US-015 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-015-03 Each item appears once with quantity 1

| Field | Content |
|---|---|
| Covers | US-015 AC3 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Bolt T-Shirt already added to the cart. |
| When | 1. Open the Products page and select Add to cart on the Sauce Labs Bolt T-Shirt again, if offered. 2. Open the Cart page. |
| Then | 1. The Sauce Labs Bolt T-Shirt appears once in the cart, with quantity 1. (US-015 AC3) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-015-04 From the Cart page, Checkout and Continue Shopping are both offered

| Field | Content |
|---|---|
| Covers | US-015 AC4 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Bike Light already added to the cart. |
| When | 1. Open the Cart page. |
| Then | 1. A Checkout control is offered. (US-015 AC4) 2. A Continue Shopping control is offered. (US-015 AC4) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

### US-016 See an accurate cart count

#### TC-016-01 The cart badge equals the number of items on the Cart page after every add or remove, from any location

| Field | Content |
|---|---|
| Covers | US-016 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an empty cart. |
| When | 1. On the Products page, add the Sauce Labs Backpack; record the badge count and the Cart page item count. 2. Open the Sauce Labs Bike Light detail page and add it; record the badge count and the Cart page item count. 3. Open the Cart page and select Remove on the Sauce Labs Backpack; record the badge count and the Cart page item count. |
| Then | 1. After each add or remove, the cart badge number equals the number of items listed on the Cart page. (US-016 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-016-02 No badge number is shown when the cart is empty

| Field | Content |
|---|---|
| Covers | US-016 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with exactly the Sauce Labs Onesie already added to the cart. |
| When | 1. Open the Cart page and select Remove on the Sauce Labs Onesie. |
| Then | 1. No badge number is shown on the cart icon. (US-016 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-016-03 The badge count is the same on every store page

| Field | Content |
|---|---|
| Covers | US-016 AC3 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack and Sauce Labs Bike Light already added to the cart. |
| When | 1. Record the badge count on the Products page. 2. Open the Sauce Labs Onesie detail page and record the badge count. 3. Open the Cart page and record the badge count. |
| Then | 1. The badge count is the same on the Products page, the detail page and the Cart page. (US-016 AC3) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

### US-017 Remove a product from the cart page

#### TC-017-01 Removing an item on the Cart page removes it and decreases the badge count by 1

| Field | Content |
|---|---|
| Covers | US-017 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack and Sauce Labs Bike Light already added to the cart. |
| When | 1. Open the Cart page. 2. Record the badge count. 3. Select Remove on the Sauce Labs Backpack. |
| Then | 1. The Sauce Labs Backpack disappears from the cart. (US-017 AC1) 2. The badge count decreases by 1. (US-017 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-017-02 After removing on the Cart page, the Products page shows that product as Add to cart

| Field | Content |
|---|---|
| Covers | US-017 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Fleece Jacket already added to the cart. |
| When | 1. Open the Cart page and select Remove on the Sauce Labs Fleece Jacket. 2. Open the Products page. |
| Then | 1. The Sauce Labs Fleece Jacket shows Add to cart. (US-017 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

### US-019 Keep my cart while I browse

#### TC-019-01 Moving between store pages leaves the cart contents and badge count unchanged

| Field | Content |
|---|---|
| Covers | US-019 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack and Sauce Labs Onesie already added to the cart. |
| When | 1. Record the cart contents and badge count on the Products page. 2. Open a product detail page, then the Cart page, then back to the Products page. 3. Record the cart contents and badge count again. |
| Then | 1. The cart contents and badge count after moving between pages equal the cart contents and badge count recorded before. (US-019 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-019-02 Refreshing the page leaves the cart contents and badge count unchanged

| Field | Content |
|---|---|
| Covers | US-019 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Bike Light already added to the cart. |
| When | 1. On the Products page, record the cart contents and badge count. 2. Refresh the page. 3. Record the cart contents and badge count again. |
| Then | 1. The cart contents and badge count after the refresh equal the cart contents and badge count recorded before. (US-019 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4. This test case is self-contained and does not depend on, or share state with, any other test case or run order (QA-TST-06 Unconfirmed (OI-08)). |

### US-021 Don't expose my cart to the next user

All 3 US-021 test cases are marked "Expected to fail: DEF-006". DEF-006 (Major) is the logged Known_Defect for this story: after logout, the cart stays in browser storage, and the next user on the same browser sees the previous user's cart (Session 01, 2026-11-13; A-09 confirmed). Exploratory Session 01 recorded this defect on the plain walkthrough with no test user singled out as unaffected, so all 3 test cases below are marked "Expected to fail: DEF-006", consistent with the Test_User_Matrix (TST-003 §2), where the US-021 row carries "Known defect: DEF-006" in the standard_user cell and in every other result cell for that row.

This is also where US-006 AC3 (which referred forward to "see US-021 test cases", TST-004 §2) is answered: that reference is satisfied by the 3 test cases below.

#### TC-021-01 A different customer logging in after logout sees an empty cart

| Field | Content |
|---|---|
| Covers | US-021 AC1 |
| Test user | standard_user then problem_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Log in as `standard_user`. 2. Add the Sauce Labs Backpack and the Sauce Labs Bike Light to the cart. 3. Open the menu and select Logout. 4. Without starting a new browser context, log in as `problem_user`. 5. Open the Cart page. |
| Then | 1. The cart for `problem_user` is empty. (US-021 AC1) |
| Known defects | DEF-006 |
| Expected to fail | Yes: DEF-006 |
| Observed behaviour | The cart stays in browser storage after logout; the next user on the same browser (`problem_user`) saw `standard_user`'s Backpack and Bike Light, with the count showing 2 (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail) |

#### TC-021-02 The same customer logging back in sees an empty cart

| Field | Content |
|---|---|
| Covers | US-021 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Log in as `standard_user`. 2. Add the Sauce Labs Onesie to the cart. 3. Open the menu and select Logout. 4. Without starting a new browser context, log back in as `standard_user`. 5. Open the Cart page. |
| Then | 1. The cart is empty. (US-021 AC2, DEC-003) |
| Known defects | DEF-006 |
| Expected to fail | Yes: DEF-006 |
| Observed behaviour | The cart stays in browser storage after logout; the same user logging back in would see it unchanged, by the same mechanism recorded for the next user in Session 01, 2026-11-13 |
| Automation | Planned for Day 4 (expected to fail) |

#### TC-021-03 No cart contents remain in browser storage after logout

| Field | Content |
|---|---|
| Covers | US-021 AC3 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Log in as `standard_user`. 2. Add the Sauce Labs Backpack and the Sauce Labs Bike Light to the cart. 3. Open the menu and select Logout. 4. Using the browser devtools (one inspection only), check browser storage for a `cart-contents` entry. |
| Then | 1. No `cart-contents` entry remains in browser storage after logout. (US-021 AC3) |
| Known defects | DEF-006 |
| Expected to fail | Yes: DEF-006 |
| Observed behaviour | `cart-contents` remains in browser storage after logout, recorded as `[4,0]` (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail; one devtools inspection only, no further action) |

### US-022 Enter my checkout details

US-022 AC3 ("the details I entered are not changed or lost when I continue") gets no test case here. By DEC-013, it is "Not testable in MVP 1" because no page shows the entered details again (CON-02). It is listed in TST-004 §6 (Not_Testable_AC table, not yet written; sub-task 4.12) and is out of scope for this section.

#### TC-022-01 The Checkout information page asks for first name, last name and postal code

| Field | Content |
|---|---|
| Covers | US-022 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart. |
| When | 1. Open the Cart page. 2. Select Checkout. |
| Then | 1. The Checkout information page opens and asks for first name, last name and postal code. (US-022 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-022-02 Completing all 3 fields and selecting Continue opens the Checkout overview page

| Field | Content |
|---|---|
| Covers | US-022 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Enter a first name. 2. Enter a last name. 3. Enter a postal code. 4. Select Continue. |
| Then | 1. The Checkout overview page opens. (US-022 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-022-03 The first name field accepts only the text typed into it

| Field | Content |
|---|---|
| Covers | US-022 AC4 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Type a first name into the first name field. 2. Type a different last name into the last name field. 3. Type a postal code into the postal code field. 4. Record the text shown in each field. |
| Then | 1. The first name field shows only the text typed into it, and none of the text typed into the other fields. (US-022 AC4) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-022-04 The last name field accepts only the text typed into it

| Field | Content |
|---|---|
| Covers | US-022 AC4 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Type a first name into the first name field. 2. Type a last name into the last name field. 3. Type a postal code into the postal code field. 4. Record the text shown in each field. |
| Then | 1. The last name field shows only the text typed into it, and none of the text typed into the other fields. (US-022 AC4) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-022-05 The postal code field accepts only the text typed into it

| Field | Content |
|---|---|
| Covers | US-022 AC4 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Type a first name into the first name field. 2. Type a last name into the last name field. 3. Type a postal code into the postal code field. 4. Record the text shown in each field. |
| Then | 1. The postal code field shows only the text typed into it, and none of the text typed into the other fields. (US-022 AC4) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-022-06 A spaces-only field is treated as empty, showing the US-023 message

| Field | Content |
|---|---|
| Covers | US-022 AC5 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Type a string of spaces only into the first name field. 2. Enter a last name. 3. Enter a postal code. 4. Select Continue. |
| Then | 1. The Checkout information page is still shown. (US-022 AC5) 2. The message "Error: First Name is required" is shown. (US-022 AC5, US-023 AC1) |
| Known defects | DEF-002 |
| Expected to fail | Yes: DEF-002 |
| Observed behaviour | A spaces-only field is accepted and the customer proceeds to the Checkout overview page (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail) |

#### TC-022-07 problem_user: a last name typed into the first name field blocks Continue

| Field | Content |
|---|---|
| Covers | US-022 AC4 |
| Test user | problem_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `problem_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Type a first name into the first name field. 2. Type a last name into the last name field. 3. Enter a postal code. 4. Select Continue. |
| Then | 1. The first name field shows only the text typed into it. (US-022 AC4) 2. The last name field shows only the text typed into it. (US-022 AC4) 3. Selecting Continue opens the Checkout overview page. (US-022 AC2) |
| Known defects | DEF-013 |
| Expected to fail | Yes: DEF-013 |
| Observed behaviour | The text typed into the last name field appears in the first name field instead, so the last name field is left empty and Continue is blocked with "Error: Last Name is required" (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail) |

### US-023 Be told which checkout field is missing

#### TC-023-01 An empty first name shows the first name message

| Field | Content |
|---|---|
| Covers | US-023 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Leave the first name field empty. 2. Enter a last name. 3. Enter a postal code. 4. Select Continue. |
| Then | 1. The Checkout information page is still shown. (US-023 AC1) 2. The message "Error: First Name is required" is shown. (US-023 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-023-02 An empty last name, with first name complete, shows the last name message

| Field | Content |
|---|---|
| Covers | US-023 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Enter a first name. 2. Leave the last name field empty. 3. Enter a postal code. 4. Select Continue. |
| Then | 1. The Checkout information page is still shown. (US-023 AC2) 2. The message "Error: Last Name is required" is shown. (US-023 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-023-03 An empty postal code, with first and last name complete, shows the postal code message

| Field | Content |
|---|---|
| Covers | US-023 AC3 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Enter a first name. 2. Enter a last name. 3. Leave the postal code field empty. 4. Select Continue. |
| Then | 1. The Checkout information page is still shown. (US-023 AC3) 2. The message "Error: Postal Code is required" is shown. (US-023 AC3) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-023-04 Text already entered in other fields is kept when a message is shown

| Field | Content |
|---|---|
| Covers | US-023 AC4 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Enter a first name. 2. Enter a last name. 3. Leave the postal code field empty. 4. Select Continue. 5. Record the text shown in the first name and last name fields. |
| Then | 1. The message "Error: Postal Code is required" is shown. (US-023 AC3) 2. The first name field still shows the text entered in step 1. (US-023 AC4) 3. The last name field still shows the text entered in step 2. (US-023 AC4) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-023-05 error_user: Continue proceeds without a last name

| Field | Content |
|---|---|
| Covers | US-023 AC2 |
| Test user | error_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `error_user`, with an item in the cart, on the Checkout information page. |
| When | 1. Enter a first name. 2. Attempt to type a last name into the last name field. 3. Enter a postal code. 4. Select Continue. |
| Then | 1. The Checkout information page is still shown, and the message "Error: Last Name is required" is shown, because the last name field is empty. (US-023 AC2) |
| Known defects | DEF-014 |
| Expected to fail | Yes: DEF-014 |
| Observed behaviour | The last name field cannot be typed into, but Continue is accepted and the Checkout overview page opens without a last name having been entered (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail) |

### US-026 Review my order before buying

#### TC-026-01 The Checkout overview lists every cart item with quantity, name, description and price

| Field | Content |
|---|---|
| Covers | US-026 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack and the Sauce Labs Bike Light in the cart. |
| When | 1. Open the Cart page. 2. Select Checkout. 3. Enter a first name, last name and postal code, and select Continue. |
| Then | 1. The Checkout overview lists the Sauce Labs Backpack and the Sauce Labs Bike Light, each with its quantity, name, description and price. (US-026 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-026-02 The items and prices on the Checkout overview match the Cart page exactly

| Field | Content |
|---|---|
| Covers | US-026 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack and the Sauce Labs Bike Light in the cart. |
| When | 1. Open the Cart page. 2. Record each item's quantity, name, description and price. 3. Select Checkout. 4. Enter a first name, last name and postal code, and select Continue. 5. Record the same fields shown on the Checkout overview. |
| Then | 1. The items and prices on the Checkout overview are exactly the same as those recorded on the Cart page. (US-026 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

### US-027 See an accurate order total

The general and structural test cases below cover the calculation rules that apply to every cart: item total equals the sum of the shown item prices, tax equals 8% of the item total rounded to 2 decimal places, total equals item total plus tax, and every amount is shown with exactly 2 decimal places. DEF-008 (Major: a floating-point item total such as "$119.94999999999999") and the full 63-combination matrix are not enumerated here; they are written in TST-004 §3 (sub-task 4.9, separate).

#### TC-027-02 Item total equals the sum of the shown item prices

| Field | Content |
|---|---|
| Covers | US-027 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Bike Light ($9.99) and the Sauce Labs Onesie ($7.99) in the cart. |
| When | 1. Open the Cart page and record each item's shown price. 2. Select Checkout. 3. Enter a first name, last name and postal code, and select Continue. 4. Record the item total shown on the Checkout overview. |
| Then | 1. The item total shown equals the sum of the prices recorded on the Cart page ($9.99 + $7.99 = $17.98). (US-027 AC1) |
| Known defects | DEF-008 |
| Expected to fail | No (not one of the recorded affected carts) |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-027-03 Tax equals 8% of the item total, rounded to 2 decimal places

| Field | Content |
|---|---|
| Covers | US-027 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Bike Light ($9.99) and the Sauce Labs Onesie ($7.99) in the cart. |
| When | 1. Open the Cart page. 2. Select Checkout. 3. Enter a first name, last name and postal code, and select Continue. 4. Record the item total and the tax shown on the Checkout overview. |
| Then | 1. The tax shown equals the item total multiplied by 8%, rounded to 2 decimal places ($17.98 × 8% = $1.4384, rounded to $1.44). (US-027 AC2) |
| Known defects | DEF-008 |
| Expected to fail | No (not one of the recorded affected carts) |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-027-04 Total equals item total plus tax

| Field | Content |
|---|---|
| Covers | US-027 AC3 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Bike Light ($9.99) and the Sauce Labs Onesie ($7.99) in the cart. |
| When | 1. Open the Cart page. 2. Select Checkout. 3. Enter a first name, last name and postal code, and select Continue. 4. Record the item total, tax and total shown on the Checkout overview. |
| Then | 1. The total shown equals the item total plus the tax ($17.98 + $1.44 = $19.42). (US-027 AC3) |
| Known defects | DEF-008 |
| Expected to fail | No (not one of the recorded affected carts) |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-027-05 Item total, tax and total are each shown with exactly 2 decimal places

| Field | Content |
|---|---|
| Covers | US-027 AC4 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Bike Light ($9.99) and the Sauce Labs Onesie ($7.99) in the cart. |
| When | 1. Open the Cart page. 2. Select Checkout. 3. Enter a first name, last name and postal code, and select Continue. 4. Record the item total, tax and total shown on the Checkout overview. |
| Then | 1. The item total, tax and total are each shown in dollars with exactly 2 decimal places. (US-027 AC4) |
| Known defects | DEF-008 |
| Expected to fail | No (not one of the recorded affected carts) |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

### US-028 See how I will pay and how my order will be delivered

US-028 AC2 (payment information identifies the card stored on the account) is not part of this section. It is listed in TST-004 §6 (Not_Testable_AC table, not yet written; sub-task 4.12).

#### TC-028-01 The Checkout overview shows payment information and shipping information before Finish

| Field | Content |
|---|---|
| Covers | US-028 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an item in the cart. |
| When | 1. Open the Cart page. 2. Select Checkout. 3. Enter a first name, last name and postal code, and select Continue. 4. On the Checkout overview, record any payment information and shipping information shown, without selecting Finish. |
| Then | 1. The Checkout overview shows payment information. (US-028 AC1) 2. The Checkout overview shows shipping information. (US-028 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

### US-008 AC4 / US-027 AC1: visual_user price comparison

#### TC-027-01 visual_user: shown prices match the Reference_Catalogue and the shown item total matches both the shown prices and the catalogue

| Field | Content |
|---|---|
| Covers | US-008 AC4, US-027 AC1 |
| Test user | visual_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `visual_user`. |
| When | 1. Open the Products page and record the price shown for each of the 6 products. 2. Add all 6 products to the cart. 3. Open the Cart page and record the price shown for each item. 4. Select Checkout, enter a first name, last name and postal code, and select Continue. 5. Record the item total shown on the Checkout overview. |
| Then | 1. Each price shown on the Products page matches the Reference_Catalogue price for that product. (US-008 AC4) 2. Each price shown on the Cart page matches the Reference_Catalogue price for that product. (US-008 AC4) 3. The item total shown on the Checkout overview equals the sum of the prices recorded on the Products page. (US-027 AC1) 4. The item total shown on the Checkout overview equals the sum of the Reference_Catalogue prices ($129.94). (US-027 AC1) |
| Known defects | DEF-016, DEF-017 |
| Expected to fail | Yes: DEF-016 |
| Observed behaviour | Every price shown to `visual_user` is wrong (for example the Backpack shown as $36.43 and the Onesie shown as "$47.1"), while the item total charged at checkout uses the correct Reference_Catalogue prices (Session 01, 2026-11-13) |
| Automation | Manual: needs human visual judgement (comparing shown prices against the catalogue is a visual check) |

### US-027 cart combinations (US-027 AC1 to AC5, all 63 non-empty products of the 6 Reference_Catalogue products)

All money values below are calculated in whole cents from the Reference_Catalogue (US-008), never read from the SUT. For item total N in cents: unrounded tax = 8N/10000 dollars, shown to 4 decimal places; tax = 8N/100 cents rounded to the nearest whole cent; total = N + tax. Every shown value uses the US-027 AC4 format, "$" followed by digits, a decimal point and exactly 2 digits.

**Half-cent check (Requirement 13.4).** The unrounded tax is 2N/25 cents, so its fractional part is always a multiple of 0.04 cent and can never equal exactly 0.5 cent (half a cent would need 2N mod 25 = 12.5, which is impossible for a whole number N). Checked for all 63 combinations below: the half-cent count is **0**. No combination is marked "Blocked: needs PO decision on rounding" (Requirement 13.5 does not trigger). QA-AMB-01 Unconfirmed (OI-08) proposes half-up rounding for the half-cent case; because no combination falls at exactly half a cent, this proposal changes no expected value here.

**Anchor values (Requirement 13.7).** TC-027-C04 (Onesie only): item total $7.99, tax $0.64, total $8.63. TC-027-C63 (all 6 products): item total $129.94, tax $10.40, total $140.34. Both match the worked examples in the Test_Strategy design and in Exploratory Session 01 (2026-11-13).

**Shared test procedure for all 63 rows below.** Covers: US-027 AC1 to AC5 and DEC-007 (8% tax rule). Test user: standard_user. Priority: High (proposed). Given: a fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with an empty cart. When: on the Products page, add exactly the products listed in the row; open the Cart page; select Checkout; enter a first name, last name and postal code; select Continue; record the item total, tax and total shown on the Checkout overview. Then: the item total, tax and total shown equal the row's values, each in the US-027 AC4 format. Known defects: DEF-008 (every row links to it per Requirement 13.8); DEF-016 (visual_user only, not expected to fail here since this procedure runs as standard_user). Automation: Planned for Day 4 (data-driven across the 63 rows).

| Test case | Bits (5..0) | Products | Item total | Unrounded tax | Tax | Total | DEF-008 |
|---|---|---|---|---|---|---|---|
| TC-027-C01 | `000001` | Sauce Labs Bike Light | $9.99 | $0.7992 | $0.80 | $10.79 | Unknown |
| TC-027-C02 | `000010` | Sauce Labs Bolt T-Shirt | $15.99 | $1.2792 | $1.28 | $17.27 | Unknown |
| TC-027-C03 | `000011` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt | $25.98 | $2.0784 | $2.08 | $28.06 | Unknown |
| TC-027-C04 | `000100` | Sauce Labs Onesie | $7.99 | $0.6392 | $0.64 | $8.63 | Unknown |
| TC-027-C05 | `000101` | Sauce Labs Bike Light, Sauce Labs Onesie | $17.98 | $1.4384 | $1.44 | $19.42 | Unknown |
| TC-027-C06 | `000110` | Sauce Labs Bolt T-Shirt, Sauce Labs Onesie | $23.98 | $1.9184 | $1.92 | $25.90 | Unknown |
| TC-027-C07 | `000111` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Onesie | $33.97 | $2.7176 | $2.72 | $36.69 | Unknown |
| TC-027-C08 | `001000` | Test.allTheThings() T-Shirt (Red) | $15.99 | $1.2792 | $1.28 | $17.27 | Unknown |
| TC-027-C09 | `001001` | Sauce Labs Bike Light, Test.allTheThings() T-Shirt (Red) | $25.98 | $2.0784 | $2.08 | $28.06 | Unknown |
| TC-027-C10 | `001010` | Sauce Labs Bolt T-Shirt, Test.allTheThings() T-Shirt (Red) | $31.98 | $2.5584 | $2.56 | $34.54 | Unknown |
| TC-027-C11 | `001011` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Test.allTheThings() T-Shirt (Red) | $41.97 | $3.3576 | $3.36 | $45.33 | Unknown |
| TC-027-C12 | `001100` | Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red) | $23.98 | $1.9184 | $1.92 | $25.90 | Unknown |
| TC-027-C13 | `001101` | Sauce Labs Bike Light, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red) | $33.97 | $2.7176 | $2.72 | $36.69 | Unknown |
| TC-027-C14 | `001110` | Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red) | $39.97 | $3.1976 | $3.20 | $43.17 | Unknown |
| TC-027-C15 | `001111` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red) | $49.96 | $3.9968 | $4.00 | $53.96 | Unknown |
| TC-027-C16 | `010000` | Sauce Labs Backpack | $29.99 | $2.3992 | $2.40 | $32.39 | Unknown |
| TC-027-C17 | `010001` | Sauce Labs Bike Light, Sauce Labs Backpack | $39.98 | $3.1984 | $3.20 | $43.18 | Unknown |
| TC-027-C18 | `010010` | Sauce Labs Bolt T-Shirt, Sauce Labs Backpack | $45.98 | $3.6784 | $3.68 | $49.66 | Unknown |
| TC-027-C19 | `010011` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Backpack | $55.97 | $4.4776 | $4.48 | $60.45 | Unknown |
| TC-027-C20 | `010100` | Sauce Labs Onesie, Sauce Labs Backpack | $37.98 | $3.0384 | $3.04 | $41.02 | Unknown |
| TC-027-C21 | `010101` | Sauce Labs Bike Light, Sauce Labs Onesie, Sauce Labs Backpack | $47.97 | $3.8376 | $3.84 | $51.81 | Unknown |
| TC-027-C22 | `010110` | Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Sauce Labs Backpack | $53.97 | $4.3176 | $4.32 | $58.29 | Unknown |
| TC-027-C23 | `010111` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Sauce Labs Backpack | $63.96 | $5.1168 | $5.12 | $69.08 | Unknown |
| TC-027-C24 | `011000` | Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack | $45.98 | $3.6784 | $3.68 | $49.66 | Unknown |
| TC-027-C25 | `011001` | Sauce Labs Bike Light, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack | $55.97 | $4.4776 | $4.48 | $60.45 | Unknown |
| TC-027-C26 | `011010` | Sauce Labs Bolt T-Shirt, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack | $61.97 | $4.9576 | $4.96 | $66.93 | Unknown |
| TC-027-C27 | `011011` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack | $71.96 | $5.7568 | $5.76 | $77.72 | Unknown |
| TC-027-C28 | `011100` | Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack | $53.97 | $4.3176 | $4.32 | $58.29 | Unknown |
| TC-027-C29 | `011101` | Sauce Labs Bike Light, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack | $63.96 | $5.1168 | $5.12 | $69.08 | Unknown |
| TC-027-C30 | `011110` | Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack | $69.96 | $5.5968 | $5.60 | $75.56 | Unknown |
| TC-027-C31 | `011111` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack | $79.95 | $6.3960 | $6.40 | $86.35 | Unknown |
| TC-027-C32 | `100000` | Sauce Labs Fleece Jacket | $49.99 | $3.9992 | $4.00 | $53.99 | Unknown |
| TC-027-C33 | `100001` | Sauce Labs Bike Light, Sauce Labs Fleece Jacket | $59.98 | $4.7984 | $4.80 | $64.78 | Unknown |
| TC-027-C34 | `100010` | Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket | $65.98 | $5.2784 | $5.28 | $71.26 | Unknown |
| TC-027-C35 | `100011` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Fleece Jacket | $75.97 | $6.0776 | $6.08 | $82.05 | Unknown |
| TC-027-C36 | `100100` | Sauce Labs Onesie, Sauce Labs Fleece Jacket | $57.98 | $4.6384 | $4.64 | $62.62 | Unknown |
| TC-027-C37 | `100101` | Sauce Labs Bike Light, Sauce Labs Onesie, Sauce Labs Fleece Jacket | $67.97 | $5.4376 | $5.44 | $73.41 | Unknown |
| TC-027-C38 | `100110` | Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Sauce Labs Fleece Jacket | $73.97 | $5.9176 | $5.92 | $79.89 | Unknown |
| TC-027-C39 | `100111` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Sauce Labs Fleece Jacket | $83.96 | $6.7168 | $6.72 | $90.68 | Unknown |
| TC-027-C40 | `101000` | Test.allTheThings() T-Shirt (Red), Sauce Labs Fleece Jacket | $65.98 | $5.2784 | $5.28 | $71.26 | Unknown |
| TC-027-C41 | `101001` | Sauce Labs Bike Light, Test.allTheThings() T-Shirt (Red), Sauce Labs Fleece Jacket | $75.97 | $6.0776 | $6.08 | $82.05 | Unknown |
| TC-027-C42 | `101010` | Sauce Labs Bolt T-Shirt, Test.allTheThings() T-Shirt (Red), Sauce Labs Fleece Jacket | $81.97 | $6.5576 | $6.56 | $88.53 | Unknown |
| TC-027-C43 | `101011` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Test.allTheThings() T-Shirt (Red), Sauce Labs Fleece Jacket | $91.96 | $7.3568 | $7.36 | $99.32 | Unknown |
| TC-027-C44 | `101100` | Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Fleece Jacket | $73.97 | $5.9176 | $5.92 | $79.89 | Unknown |
| TC-027-C45 | `101101` | Sauce Labs Bike Light, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Fleece Jacket | $83.96 | $6.7168 | $6.72 | $90.68 | Unknown |
| TC-027-C46 | `101110` | Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Fleece Jacket | $89.96 | $7.1968 | $7.20 | $97.16 | Unknown |
| TC-027-C47 | `101111` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Fleece Jacket | $99.95 | $7.9960 | $8.00 | $107.95 | Unknown |
| TC-027-C48 | `110000` | Sauce Labs Backpack, Sauce Labs Fleece Jacket | $79.98 | $6.3984 | $6.40 | $86.38 | Unknown |
| TC-027-C49 | `110001` | Sauce Labs Bike Light, Sauce Labs Backpack, Sauce Labs Fleece Jacket | $89.97 | $7.1976 | $7.20 | $97.17 | Unknown |
| TC-027-C50 | `110010` | Sauce Labs Bolt T-Shirt, Sauce Labs Backpack, Sauce Labs Fleece Jacket | $95.97 | $7.6776 | $7.68 | $103.65 | Unknown |
| TC-027-C51 | `110011` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Backpack, Sauce Labs Fleece Jacket | $105.96 | $8.4768 | $8.48 | $114.44 | Unknown |
| TC-027-C52 | `110100` | Sauce Labs Onesie, Sauce Labs Backpack, Sauce Labs Fleece Jacket | $87.97 | $7.0376 | $7.04 | $95.01 | Unknown |
| TC-027-C53 | `110101` | Sauce Labs Bike Light, Sauce Labs Onesie, Sauce Labs Backpack, Sauce Labs Fleece Jacket | $97.96 | $7.8368 | $7.84 | $105.80 | Unknown |
| TC-027-C54 | `110110` | Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Sauce Labs Backpack, Sauce Labs Fleece Jacket | $103.96 | $8.3168 | $8.32 | $112.28 | Unknown |
| TC-027-C55 | `110111` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Sauce Labs Backpack, Sauce Labs Fleece Jacket | $113.95 | $9.1160 | $9.12 | $123.07 | Unknown |
| TC-027-C56 | `111000` | Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack, Sauce Labs Fleece Jacket | $95.97 | $7.6776 | $7.68 | $103.65 | Unknown |
| TC-027-C57 | `111001` | Sauce Labs Bike Light, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack, Sauce Labs Fleece Jacket | $105.96 | $8.4768 | $8.48 | $114.44 | Unknown |
| TC-027-C58 | `111010` | Sauce Labs Bolt T-Shirt, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack, Sauce Labs Fleece Jacket | $111.96 | $8.9568 | $8.96 | $120.92 | Unknown |
| TC-027-C59 | `111011` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack, Sauce Labs Fleece Jacket | $121.95 | $9.7560 | $9.76 | $131.71 | Unknown |
| TC-027-C60 | `111100` | Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack, Sauce Labs Fleece Jacket | $103.96 | $8.3168 | $8.32 | $112.28 | Unknown |
| TC-027-C61 | `111101` | Sauce Labs Bike Light, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack, Sauce Labs Fleece Jacket | $113.95 | $9.1160 | $9.12 | $123.07 | Unknown |
| TC-027-C62 | `111110` | Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack, Sauce Labs Fleece Jacket | $119.95 | $9.5960 | $9.60 | $129.55 | Expected to fail: DEF-008 |
| TC-027-C63 | `111111` | Sauce Labs Bike Light, Sauce Labs Bolt T-Shirt, Sauce Labs Onesie, Test.allTheThings() T-Shirt (Red), Sauce Labs Backpack, Sauce Labs Fleece Jacket | $129.94 | $10.3952 | $10.40 | $140.34 | Unknown |

Note on DEF-008 (Requirement 15.3). Exploratory Session 01 records the floating-point item total ("$119.94999999999999") specifically for the cart of all 6 products except the Sauce Labs Bike Light, which is combination TC-027-C62 above. That row alone is marked "Expected to fail: DEF-008". The other 62 rows have unknown status for this defect and are not marked "Expected to fail", consistent with Requirement 15.3 (a defect affecting only some data rows marks only the recorded rows). Every one of the 63 rows links to DEF-008 in the Traceability_Matrix (Requirement 13.8), so a test run shows which carts produce the error when they are actually run on Day 4.

### US-030 Place my order and see confirmation

#### TC-030-01 Finish opens the Checkout complete page with both confirmation messages

| Field | Content |
|---|---|
| Covers | US-030 AC1, US-030 AC2, US-030 AC3, US-031 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack already added to the cart, valid checkout details already submitted, and the Checkout overview page open. |
| When | 1. Record the cart badge count shown on the overview. 2. Select Finish. |
| Then | 1. The Checkout complete page opens. (US-030 AC1) 2. The page shows "Thank you for your order!" (US-030 AC2) 3. The page shows "Your order has been dispatched, and will arrive just as fast as the pony can get there!" (US-030 AC3) 4. The "Thank you for your order!" message was not shown before Finish was selected on the overview. (US-030 AC3) 5. The cart badge is not shown, and the Cart page is empty. (US-031 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

This test case covers the visible part of US-030 AC4 only: that selecting Finish once opens the Checkout complete page and empties the cart. Whether selecting Finish places exactly one order record remains **untested**, because there is no order record visible in the UI to check (CON-02). This test case does not claim US-030 AC4 as passed; US-030 AC4 is listed as a Not_Testable_AC in TST-004 §6 (not yet written in this pass).

#### TC-030-02 Finish does nothing for error_user, so no order can be placed

| Field | Content |
|---|---|
| Covers | US-030 AC1 |
| Test user | error_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `error_user`, with the Sauce Labs Backpack already added to the cart, valid checkout details already submitted, and the Checkout overview page open. |
| When | 1. Select Finish. |
| Then | 1. The Checkout complete page opens. (US-030 AC1) |
| Known defects | DEF-015 |
| Expected to fail | Yes: DEF-015 |
| Observed behaviour | Finish does nothing (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail) |

### US-031 Empty my cart after ordering

US-031 AC1 (cart badge not shown and the Cart page is empty after the order is confirmed) is covered by TC-030-01 above, as part of the same customer action.

#### TC-031-01 Every product shows Add to cart after the order is confirmed

| Field | Content |
|---|---|
| Covers | US-031 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack and Sauce Labs Bike Light already added to the cart, valid checkout details already submitted, and the Checkout overview page open. |
| When | 1. Select Finish. 2. Open the Products page. |
| Then | 1. Every product on the Products page shows Add to cart. (US-031 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

### US-034 Checkout steps happen in order

#### TC-034-01 Opening the Checkout overview address directly, before valid details are submitted, sends the customer to the Checkout information page

| Field | Content |
|---|---|
| Covers | US-034 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack already added to the cart, and valid checkout details not yet submitted. |
| When | 1. Open the Checkout overview page URL (`/checkout-step-two.html`) directly. |
| Then | 1. The Checkout information page opens, not the Checkout overview. (US-034 AC1) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

#### TC-034-02 Opening the Checkout complete address directly, before Finish is selected, shows no confirmation and leaves the cart unchanged

| Field | Content |
|---|---|
| Covers | US-034 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack and Sauce Labs Bike Light already added to the cart, and Finish not yet selected. |
| When | 1. Record the cart items and the cart badge count. 2. Open the Checkout complete page URL (`/checkout-complete.html`) directly. 3. Record the message shown, if any. 4. Open the Cart page. 5. Record the cart items and the cart badge count again. |
| Then | 1. The "Thank you for your order!" message is not shown. (US-034 AC2) 2. The cart items and cart badge count after opening the address are the same as before it was opened. (US-034 AC2) |
| Known defects | DEF-004 |
| Expected to fail | Yes: DEF-004 |
| Observed behaviour | The Checkout complete page shows "Thank you for your order!" and the cart items stay in the cart (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail) |

#### TC-034-03 The order confirmation message appears only after Finish is selected on the overview

| Field | Content |
|---|---|
| Covers | US-034 AC3 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`, with the Sauce Labs Backpack already added to the cart, valid checkout details already submitted, and the Checkout overview page open. |
| When | 1. Before selecting Finish, check the overview page for the "Thank you for your order!" message. 2. Select Finish. 3. Check the page shown after Finish for the same message. |
| Then | 1. The "Thank you for your order!" message is not shown on the overview before Finish is selected. (US-034 AC3) 2. The "Thank you for your order!" message is shown only after Finish is selected on the overview. (US-034 AC3) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Planned for Day 4 |

### US-035 Only a real login gives access

#### TC-035-01 Setting the login cookie by hand opens a store page, with no login

| Field | Content |
|---|---|
| Covers | US-035 AC1 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case. |
| When | 1. Without logging in, set the `session-username` cookie by hand to the `standard_user` username (one cookie action only; CON-03). 2. Open the Products page URL directly. |
| Then | 1. The login page is shown, not a store page. (US-035 AC1) |
| Known defects | DEF-007 |
| Expected to fail | Yes: DEF-007 |
| Observed behaviour | The Products page opens with all 6 products (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail, one cookie edit, no loops) |

#### TC-035-02 A session stays active across 15 minutes of regular use

| Field | Content |
|---|---|
| Covers | US-035 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`. |
| When | 1. Perform a store action (for example opening a product's detail page and returning) at least once every 5 minutes, for a total of 15 minutes from login. 2. After 15 minutes, perform one more store action. |
| Then | 1. The customer is still logged in and the action in step 2 succeeds without being sent to the login page. (US-035 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Manual: needs a 30-minute idle period |

#### TC-035-03 A session stays active after 15 minutes of inactivity

| Field | Content |
|---|---|
| Covers | US-035 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`. |
| When | 1. Perform one store action to mark the start of the idle period. 2. Wait 15 minutes with no further input (idle time is measured from this last user action, and no input occurs during the idle period, TST-001 §7). 3. Perform one store action. |
| Then | 1. The customer is still logged in and the action in step 3 succeeds without being sent to the login page. (US-035 AC2) |
| Known defects | DEF-019 |
| Expected to fail | No |
| Observed behaviour | Not applicable while this test case has not been run. The result of this test case, once run, is evidence that confirms or rules out DEF-019 (Session 01, 2026-11-14: the login cookie is set to expire 10 minutes after login, indirect evidence only). This result is never treated as an expected result for US-035 AC2. |
| Automation | Manual: needs a 30-minute idle period |

#### TC-035-04 A session ends after more than 30 minutes of inactivity

| Field | Content |
|---|---|
| Covers | US-035 AC2 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`. |
| When | 1. Perform one store action to mark the start of the idle period. 2. Wait more than 30 minutes with no further input (idle time is measured from this last user action, and no input occurs during the idle period, TST-001 §7). 3. Perform one store action. |
| Then | 1. The login page is shown on the action in step 3. (US-035 AC2) |
| Known defects | none |
| Expected to fail | No |
| Observed behaviour | Not applicable |
| Automation | Manual: needs a 30-minute idle period |

#### TC-035-05 The login cookie is marked HttpOnly and Secure

| Field | Content |
|---|---|
| Covers | US-035 AC3 |
| Test user | standard_user |
| Priority | High (proposed) |
| Status | Ready |
| Given | 1. A fresh browser context, with no cookies, local storage or session storage carried over from any earlier test case, then logged in as `standard_user`. |
| When | 1. Inspect the `session-username` cookie in the browser devtools (one devtools inspection only; CON-03). |
| Then | 1. The `session-username` cookie is marked HttpOnly. (US-035 AC3) 2. The `session-username` cookie is marked Secure. (US-035 AC3) |
| Known defects | DEF-007 |
| Expected to fail | Yes: DEF-007 |
| Observed behaviour | The `session-username` cookie is marked neither HttpOnly nor Secure (Session 01, 2026-11-13) |
| Automation | Planned for Day 4 (expected to fail, one devtools inspection, no loops) |
