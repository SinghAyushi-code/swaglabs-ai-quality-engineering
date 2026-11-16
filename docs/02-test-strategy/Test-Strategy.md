# Swag Labs Store – Test Strategy (MVP Release 1)

| Field | Value |
|---|---|
| Document ID | TST-001 |
| Version | v1.0 |
| Status | Approved (Ayushi Singh, 2026-11-16) |
| Author | Ayushi Singh |
| Sources | Product Backlog PB-001 v0.3; Business Vision BV-001 v0.1; Exploratory Session 01 (2026-11-13, decisions to 2026-11-16; no version number); Assumption Validation Log (last updated 2026-11-13; no version number); Product Backlog QA Review QAR-001 (2026-11-12) |
| AI involvement | Drafted by the AI (Kiro). Content is approved by the Human_Owner, Ayushi Singh. Drafting recorded in AI-023. |

**ID key.** Every ID type used in this document:

| ID type | Full name | Meaning |
|---|---|---|
| PB-nnn | Product Backlog | The Backlog document. PB-001 v0.3 is the test basis. |
| BV-nnn | Business Vision | The vision document BV-001: risks, constraints, success criteria, Go/No-Go position. |
| QAR-nnn | QA Review | The AI-drafted review of the Backlog (QAR-001). |
| TST-nnn | Test document | The five test documents of this set: TST-001 (this Test_Strategy) to TST-005. |
| EP-nn | Epic | A group of stories in the Backlog, for example EP-01 Login. |
| US-nnn | User story | A story in the Backlog, for example US-027. |
| US-nnn ACn | Acceptance criterion | Numbered condition n under story US-nnn, for example US-030 AC4. |
| DEF-nnn | Defect | A Known_Defect logged in Exploratory Session 01 (DEF-001 to DEF-021). New ones start at DEF-022. |
| DEC-nnn | PO decision | A recorded Product Owner decision in Exploratory Session 01 (DEC-001 to DEC-023). |
| OB-nn | Observed behaviour | Site behaviour copied into the Backlog and then decided by the PO (OB-01 to OB-08, all decided in DEC-007). |
| OI-nn | Open item | An unresolved item listed in the Backlog, for example OI-08. |
| A-nn | Assumption | A business assumption in BV-001 and the Assumption Validation Log, for example A-02. |
| R-nn | Risk | An entry in the BV-001 risk register (R-01 to R-12). R-13 and R-14 were added by DEC-014, with ratings approved in DEC-016 (§5.2). |
| SC-nn | Success criterion | A release criterion in BV-001 Section 11.1 (SC-01 to SC-08). |
| CON-nn | Constraint | A project constraint in BV-001 Section 9 (CON-01 to CON-07). |
| MVP-nn | MVP scope item | A scope item in BV-001 Section 7.2 (Must, Should or Could). |
| OOS-nn | Out-of-scope item | An item BV-001 Section 7.3 leaves out of MVP 1. |
| QA-xxx-nn | QA finding | A finding in QAR-001, for example QA-AMB-01 Unconfirmed (OI-08). Every QA finding is unconfirmed while OI-08 is open. |
| AI-nnn | AI-Usage-Log row | A row in `docs/00-ai-governance/AI-Usage-Log.md`. |
| TC-nnn-nn | Test case | A test case for story US-nnn, for example TC-034-01. `TC-027-Cnn` is US-027 cart combination nn; `TC-E2E-nn` is an end-to-end journey. Defined in TST-004. |
| DOR-nn | Definition of Ready check | A readiness check for a test case, defined in TST-002. |
| DOD-nn | Definition of Done check | A done check for a test case, defined in TST-002. |
| EN-nn | Entry criterion | A check that must be "yes" before a test case runs (§8). |
| EX-nn | Exit criterion | A check used for the release decision (§8). |

**Terms.** Test_Strategy, Human_Owner, Special_Test_User, Reference_Catalogue, Known_Defect, Not_Testable_AC, Residual_Risk and Flaky_Test have the meanings in the glossary of the `test-strategy` spec. "Human_Owner" is Ayushi Singh, who makes every decision. "The AI" is Kiro, which drafts and recommends. Text labelled **Recommendation** is an AI proposal that the Human_Owner has not yet decided. Text labelled **Decided (DEC-nnn)** was an AI proposal that the Human_Owner approved in that decision.

## 1. Test basis

The test basis is **Product Backlog PB-001 v0.3** and the **PO decisions DEC-001 to DEC-023** (Exploratory Session 01). Nothing else defines an expected result.

- The behaviour of the site (the SUT, https://www.saucedemo.com) is never an expected result. When the site differs from a story, the difference is evidence for the Human_Owner, and the story stays as it is.
- QA findings, OB-nn text and observed behaviour are not expected-result sources.
- DEC-001 to DEC-023 apply as recorded. This strategy uses in particular: DEC-009 ("High" in SC-07 means Major), DEC-010 (locked_out_user is linked to R-10), DEC-011 (a story with no Risk in its own "Traces to" row takes its epic's Risks, labelled "from epic"), DEC-012 (a High story is a Must item for SC-07), DEC-013 (US-022 AC3 is not testable in MVP 1, Residual_Risk linked to R-03), DEC-014 (proposed Risks R-13 and R-14) and DEC-015 (end-to-end journeys TC-E2E-01 to TC-E2E-05).
- Decided on 2026-11-16 for this strategy: DEC-016 (TST-001 recommendations approved: R-13 and R-14 ratings, severity definitions, Chromium 1280 × 720, Day 4 automation plan, test depth, Medium and Low coverage methods), DEC-017 (US-027 also takes its epic's Risks, highest rating 20), DEC-018 (QA-MIS-07 and QA-MIS-08 accepted as untested), DEC-019 (US-025 and US-029 stay Medium; QA-DEF-04 closed), DEC-020 (no time limit for performance_glitch_user), DEC-021 (US-007 logged as DEF-021) DEC-022 (Session 01 story links for DEF-004 and DEF-007 match the Backlog) and DEC-023 (DEF-021 severity Major).

**Stories change only through a PO decision.** This document set may propose a story change but never makes one. Each proposal is listed below as "Proposed, not approved", with the story ID, the proposed wording and the reason.

| Story | Proposed wording | Reason | Status |
|---|---|---|---|
| none | none | TST-001 v0.1 proposes no story change. | Not applicable |

## 2. Scope

All 35 stories of PB-001 v0.3 are listed once, under their Backlog priority.

**High: 23 stories.** Each one gets written test cases for every testable acceptance criterion (TST-004).

| Story | Title |
|---|---|
| US-001 | Log in with valid credentials |
| US-002 | Refuse invalid credentials |
| US-004 | Explain a locked account |
| US-005 | Protect store pages from unauthenticated access |
| US-006 | Log out |
| US-007 | Do not display credentials on the login page |
| US-035 | Only a real login gives access |
| US-008 | View the product list |
| US-012 | Add a product from the product list |
| US-014 | Remove a product from the product list or detail page |
| US-015 | View my cart |
| US-016 | See an accurate cart count |
| US-017 | Remove a product from the cart page |
| US-019 | Keep my cart while I browse |
| US-021 | Don't expose my cart to the next user |
| US-022 | Enter my checkout details |
| US-023 | Be told which checkout field is missing |
| US-026 | Review my order before buying |
| US-027 | See an accurate order total |
| US-028 | See how I will pay and how my order will be delivered |
| US-034 | Checkout steps happen in order |
| US-030 | Place my order and see confirmation |
| US-031 | Empty my cart after ordering |

**Medium: 8 stories. Low: 4 stories.** Each has one coverage method. **Decided (DEC-016):**

| Story | Title | Priority | Coverage method | Note |
|---|---|---|---|---|
| US-003 | Require username and password | Medium | Exploratory testing only | |
| US-009 | View a product's details | Medium | Written test case for US-009 AC4 (TC-009-01, DEC-007 not-found page); exploratory for the rest | Covers DEF-020 |
| US-013 | Add a product from its detail page | Medium | Exploratory testing only | |
| US-018 | Continue shopping from the cart | Medium | Exploratory testing only | |
| US-024 | Prevent checkout with an empty cart | Medium | Exploratory testing only | DEF-001 re-checked during exploratory testing |
| US-025 | Cancel from the checkout information page | Medium | Exploratory testing only | |
| US-029 | Cancel from the order overview | Medium | Written test case for US-029 AC1 (TC-029-01, DEC-001) | Covers DEF-003 |
| US-032 | Return to the store after ordering | Medium | Exploratory testing only | |
| US-010 | Sort products by name | Low | Exploratory testing only | DEF-012 re-checked during exploratory testing |
| US-011 | Sort products by price | Low | Written test cases for US-011 AC4 (TC-011-01) and US-011 AC5 (TC-011-02), both DEC-007; exploratory for the rest | DEF-012 is logged against this story |
| US-020 | Reset the store to its starting state | Low | Exploratory testing only | DEF-005 re-checked during exploratory testing |
| US-033 | Receive an order reference and confirmation email | Low | Deferred to Release 2 | US-033 AC1 and US-033 AC2 are "Out of scope for MVP 1" and "Not testable in MVP 1": the site shows no order number and sends no email, and it cannot be changed (CON-01, CON-02). Residual_Risk: R-04. Coverage planned for Release 2 (Backlog PO note on US-033). |

Counts: High 23, Medium 8, Low 4. Total 35, matching the Backlog Summary.

**Priority proposals from the QA review.** The stories above stay under their Backlog v0.3 priority. The Human_Owner decided both proposals in DEC-019:

- QA-DEF-03 Unconfirmed (OI-08) proposes raising US-023, US-025 and US-029 to match release gate SC-04. US-023 is already High (DEC-005). US-025 and US-029 stay Medium: QA-DEF-03 is not adopted for them (DEC-019).
- QA-DEF-04 Unconfirmed (OI-08) proposes raising US-021 to High. Closed as already handled by DEC-004, which made US-021 High (DEC-019).

## 3. Out of scope

These are not tested in MVP 1:

| Item | Reason |
|---|---|
| Load testing, stress testing, performance testing | The SUT is a shared public demo that must not be loaded (CON-03). |
| Penetration testing and automated attacks (scanning, repeated requests, brute force) | The SUT is a shared public demo that must not be attacked (CON-03). Security checks are limited to one passive action (§4). |
| Backend, API and database testing | Testing is through the UI only, with no backend, API or database access (CON-02). Any acceptance criterion whose outcome depends on these layers is a Not_Testable_AC: it gets no pass or fail, and its Residual_Risk is named (TST-004 §6). |
| Building the automation framework and writing automated test code | Planned for Day 4. This strategy only plans what will be automated. |
| CI/CD | Planned for Day 6. |

**Requirement gaps with no story.** These are untested:

| Gap | QA finding | Test status | Decision |
|---|---|---|---|
| Accessibility (keyboard use, labels, error announcements, contrast) | QA-MIS-07 Unconfirmed (OI-08) | untested | Accepted as untested in MVP 1 (DEC-018) |
| Supported browsers and screen sizes | QA-MIS-08 Unconfirmed (OI-08) | untested (beyond the one browser and screen size chosen in §6.2) | Accepted as untested in MVP 1 (DEC-018) |

**Catch-all.** Any story, acceptance criterion, test type or quality attribute not listed as in scope in this document is not tested in MVP 1.

## 4. Test levels and types

**Test levels used:**

| Level | Purpose |
|---|---|
| System testing through the UI | Check that the whole shop, as a customer sees it in a browser, behaves as each acceptance criterion says. |
| Acceptance testing against the Backlog | Show the Human_Owner, story by story, whether each acceptance criterion and each success criterion is met, as evidence for Go/No-Go. |

**Test levels not used:**

| Level | Reason |
|---|---|
| Unit testing | The team cannot change or see the SUT's code (CON-01). |
| Component testing | The team cannot change or see the SUT's code (CON-01). |
| Integration and API testing | Testing is UI only, with no backend, API or database access (CON-02). |

**Test types used, with the High stories each covers.** Every one of the 23 High stories appears under at least one type.

| Test type | What it checks | High stories covered |
|---|---|---|
| Functional | Each acceptance criterion through the UI, as standard_user unless the criterion names another user | US-001, US-002, US-004, US-005, US-006, US-007, US-008, US-012, US-014, US-015, US-016, US-017, US-019, US-021, US-022, US-023, US-026, US-028, US-030, US-031, US-034, US-035 |
| Data-driven | The same steps over a full data set from the Reference_Catalogue | US-027 (all 63 carts, TC-027-C01 to TC-027-C63), US-012 (US-012 AC3: every product) |
| End-to-end journey | One purchase from login to Checkout complete per test user that can log in (DEC-015, TC-E2E-01 to TC-E2E-05) | US-001, US-008, US-012, US-014, US-015, US-016, US-022, US-026, US-027, US-030, US-031 |
| Degraded condition | The same expected result for problem_user, performance_glitch_user, error_user and visual_user as for standard_user (TST-003) | All 23 High stories, through the Test_User_Matrix |
| Passive security | One passive action per test case (see the rule below) | US-004 (US-004 AC2), US-021 (US-021 AC3), US-035 (US-035 AC1, US-035 AC3) |
| Visual | Human judgement of images, prices shown and control positions | US-008 (US-008 AC3), US-027 (TC-027-01, visual_user, DEF-016) |
| Exploratory | Unscripted testing of Medium and Low stories and re-checks of Known_Defects without a written test case | None of the High stories depends on it; it covers the Medium and Low stories in §2 |

**Passive security rule.** Each security check uses exactly one passive action: one request, one cookie edit, or one inspection with the browser developer tools. Scanning, repeated requests and automated attacks are forbidden (CON-03). The checks that need this are:

- US-035 AC1 and DEF-007: one hand-set `session-username` cookie, no login (TC-035-01).
- US-035 AC3 and DEF-007: one devtools inspection of the login cookie's HttpOnly and Secure flags (TC-035-05).
- US-021 AC3 and DEF-006: one devtools inspection of browser storage for `cart-contents` (TC-021-03).
- US-004 AC2: one hand-set cookie for locked_out_user (test case ID set in TST-004).

**Untested-concern rule.** If a security concern can only be tested with more than one passive action, it is recorded as untested, its Residual_Risk is named, and it is listed for the Human_Owner to accept or reject (§11). No such concern is known at TST-001 v0.1.

**performance_glitch_user.** This user is tested on function only. Its expected result is the same as standard_user's (TST-003), and a test case passes or fails only on that result, never on elapsed time.

- When a tester measures an elapsed time, it is recorded in seconds, with the action measured and the method (for example "login, from selecting Login to the Products page heading visible, timed by the test tool"), and labelled "Information for the Human_Owner, not a pass threshold". No load or repeated-timing runs (CON-03).
- There is no time limit for performance_glitch_user in MVP 1 (DEC-020). QA-AMB-08 Unconfirmed (OI-08) proposed one ("Products page shown within 10 s"); it is not adopted.

**Day 4 automation plan. Decided (DEC-016):**

By test type:

| Test type | Plan |
|---|---|
| Functional | Planned for Day 4 |
| Data-driven | Planned for Day 4 (one data-driven test over the 63 carts) |
| End-to-end journey | Planned for Day 4 |
| Degraded condition | Planned for Day 4 (through the end-to-end journeys and the functional tests run per test user) |
| Passive security | Planned for Day 4 (one cookie edit or one storage or cookie read per test, no loops) |
| Visual | Manual: needs human visual judgement (no approved baseline screenshots exist; QA-TST-05 Unconfirmed (OI-08)) |
| Exploratory | Manual: is exploratory |

By High story:

| Story | Plan |
|---|---|
| US-001 | Planned for Day 4 |
| US-002 | Planned for Day 4; any test case touching OI-07 stays "Blocked: needs PO decision" and is not automated until decided |
| US-004 | Planned for Day 4 |
| US-005 | Planned for Day 4 |
| US-006 | Planned for Day 4 |
| US-007 | Planned for Day 4 (expected to fail, R-01, CON-01) |
| US-035 | US-035 AC1 and US-035 AC3: Planned for Day 4. US-035 AC2: Manual: needs a 30-minute idle period (TC-035-03, TC-035-04); TC-035-02 Manual: needs a 15-minute active session with timed actions |
| US-008 | Planned for Day 4, except US-008 AC3: Manual: needs human visual judgement |
| US-012 | Planned for Day 4 |
| US-014 | Planned for Day 4 |
| US-015 | Planned for Day 4 |
| US-016 | Planned for Day 4 |
| US-017 | Planned for Day 4 |
| US-019 | Planned for Day 4 |
| US-021 | Planned for Day 4 |
| US-022 | Planned for Day 4, except US-022 AC3: Manual: is a Not_Testable_AC (DEC-013) |
| US-023 | Planned for Day 4 |
| US-026 | Planned for Day 4 |
| US-027 | Planned for Day 4 (data-driven), except TC-027-01: Manual: needs human visual judgement |
| US-028 | Planned for Day 4, except US-028 AC2: Manual: is a Not_Testable_AC |
| US-034 | Planned for Day 4 |
| US-030 | Planned for Day 4, except US-030 AC4: Manual: is a Not_Testable_AC (the visible part is automated) |
| US-031 | Planned for Day 4 |

## 5. Risk-based prioritisation

### 5.1 High story risk table

Risk links follow rule D-8 (DEC-011). A story keeps the Risks named in its own Backlog "Traces to" row. A story whose own row names no Risk takes the Risks listed for its epic in the Backlog, labelled "from epic". One exception: US-027 keeps its own R-08 and also takes its epic's Risks (DEC-017). Likelihood (L), impact (I), rating and level are copied unchanged from BV-001 Section 10 (rating = L × I; High 15–25, Medium 8–14, Low 1–7).

| Story | Linked Risks | Source of link | L / I / Rating / Level per Risk | Highest rating |
|---|---|---|---|---|
| US-001 | R-01, R-10 | from epic (EP-01) | R-01 5 / 5 / 25 / High; R-10 3 / 3 / 9 / Medium | 25 |
| US-002 | R-01, R-10 | from epic (EP-01) | R-01 5 / 5 / 25 / High; R-10 3 / 3 / 9 / Medium | 25 |
| US-004 | R-10 | own "Traces to" row | R-10 3 / 3 / 9 / Medium | 9 |
| US-005 | R-01, R-10 | from epic (EP-01) | R-01 5 / 5 / 25 / High; R-10 3 / 3 / 9 / Medium | 25 |
| US-006 | R-11 | own "Traces to" row | R-11 3 / 3 / 9 / Medium | 9 |
| US-007 | R-01 | own "Traces to" row | R-01 5 / 5 / 25 / High | 25 |
| US-035 | R-01 | own "Traces to" row | R-01 5 / 5 / 25 / High | 25 |
| US-008 | R-06, R-12 | from epic (EP-02) | R-06 3 / 4 / 12 / Medium; R-12 3 / 2 / 6 / Low | 12 |
| US-012 | R-11 | from epic (EP-03) | R-11 3 / 3 / 9 / Medium | 9 |
| US-014 | R-11 | from epic (EP-03) | R-11 3 / 3 / 9 / Medium | 9 |
| US-015 | R-11 | from epic (EP-03) | R-11 3 / 3 / 9 / Medium | 9 |
| US-016 | R-11 | from epic (EP-03) | R-11 3 / 3 / 9 / Medium | 9 |
| US-017 | R-11 | from epic (EP-03) | R-11 3 / 3 / 9 / Medium | 9 |
| US-019 | R-11 | from epic (EP-03) | R-11 3 / 3 / 9 / Medium | 9 |
| US-021 | R-11 | own "Traces to" row | R-11 3 / 3 / 9 / Medium | 9 |
| US-022 | R-02, R-03, R-05, R-08 | from epic (EP-04) | R-02 4 / 5 / 20 / High; R-03 4 / 5 / 20 / High; R-05 3 / 5 / 15 / High; R-08 2 / 5 / 10 / Medium | 20 |
| US-023 | R-02, R-03, R-05, R-08 | from epic (EP-04) | R-02 4 / 5 / 20 / High; R-03 4 / 5 / 20 / High; R-05 3 / 5 / 15 / High; R-08 2 / 5 / 10 / Medium | 20 |
| US-026 | R-02, R-03, R-05, R-08 | from epic (EP-04) | R-02 4 / 5 / 20 / High; R-03 4 / 5 / 20 / High; R-05 3 / 5 / 15 / High; R-08 2 / 5 / 10 / Medium | 20 |
| US-027 | R-08 (own); R-02, R-03, R-05 (from epic) | own "Traces to" row (R-08), plus from epic (EP-04) by DEC-017 | R-02 4 / 5 / 20 / High; R-03 4 / 5 / 20 / High; R-05 3 / 5 / 15 / High; R-08 2 / 5 / 10 / Medium | 20 |
| US-028 | R-02 | own "Traces to" row | R-02 4 / 5 / 20 / High | 20 |
| US-034 | R-02, R-03, R-05, R-08 | from epic (EP-04) | R-02 4 / 5 / 20 / High; R-03 4 / 5 / 20 / High; R-05 3 / 5 / 15 / High; R-08 2 / 5 / 10 / Medium | 20 |
| US-030 | R-04, R-05 | from epic (EP-05) | R-04 4 / 4 / 16 / High; R-05 3 / 5 / 15 / High | 16 |
| US-031 | R-04, R-05 | from epic (EP-05) | R-04 4 / 4 / 16 / High; R-05 3 / 5 / 15 / High | 16 |

**Risk-gap rule.** If a High story had no Risk in its own row and none in its epic, its Risk column would show "none" and the story would be listed for the Human_Owner as a risk gap. At Backlog v0.3 this does not happen: every epic lists Risks, so all 23 High stories have at least one linked Risk.

### 5.2 New Risks R-13 and R-14

By PO decision DEC-014, two Risks are added. Their IDs, descriptions and linked defects were decided in DEC-014. Their likelihood, impact and rating were AI proposals, approved by the Human_Owner in DEC-016. R-01 to R-12 in BV-001 stay unchanged.

| ID | Description | Linked Known_Defects | Linked stories | Likelihood (1–5) | Impact (1–5) | Rating | Level | Reason for the values |
|---|---|---|---|---|---|---|---|---|
| R-13 | Store access with a hand-set login cookie: anyone can enter a customer's account without the password | DEF-007 | US-035 | 4 (Approved (DEC-016)) | 5 (Approved (DEC-016)) | 20 (Approved (DEC-016)) | High | Likelihood 4: it needs only browser devtools and a username, and usernames are shown on the login page (R-01). Impact 5: full account access, the same impact BV-001 gives R-01. |
| R-14 | Order confirmation shown when no order was placed: the customer believes they bought something they did not | DEF-004 | US-034 | 2 (Approved (DEC-016)) | 4 (Approved (DEC-016)) | 8 (Approved (DEC-016)) | Medium | Likelihood 2: a customer must open the Checkout complete address directly. Impact 4: a missing order and a support contact, with no order number to trace it (R-04). |

Any further risk found later starts from R-15 under the same rule.

### 5.3 Test order

Sort key, in this order: (1) re-tests of Known_Defects rated Critical, then Major, then Minor in Exploratory Session 01, each group in DEF ID order; (2) all other in-scope stories by highest linked Risk rating, 25 down to 1 (rule D-8; a story with "none" would sort last as rating 0); (3) ties by story priority High, Medium, Low; (4) ties by story ID ascending. R-13 and R-14 take part with their approved ratings (DEC-016). They change no position, because US-035 (R-01, 25) and US-034 (R-02 and R-03, 20) already have a higher or equal rating.

US-033 is deferred to Release 2 (§2) and has no place in the order. Test case IDs not yet fixed by the design are described by story and test user; TST-004 sets them, and the consistency pass (task 6.1) fills them in here.

**Recommendation** (for the Human_Owner to approve; the position of US-027 was decided in DEC-017):

| # | Item | Severity or rating | Test cases |
|---|---|---|---|
| 1 | Re-test DEF-004 (US-034) | Critical | TC-034-02 |
| 2 | Re-test DEF-007 (US-035) | Critical | TC-035-01, TC-035-05 |
| 3 | Re-test DEF-010 (US-012) | Critical | US-012 test cases for problem_user and error_user; TC-E2E-02, TC-E2E-04 |
| 4 | Re-test DEF-013 (US-022) | Critical | US-022 test case for problem_user; TC-E2E-02 |
| 5 | Re-test DEF-015 (US-030) | Critical | US-030 test case for error_user; TC-E2E-04 |
| 6 | Re-test DEF-016 (US-008, US-027) | Critical | TC-027-01; TC-E2E-05 |
| 7 | Re-test DEF-001 (US-024) | Major | none: exploratory re-check (US-024 is Medium) |
| 8 | Re-test DEF-002 (US-022, US-023) | Major | US-022 AC5 test case (spaces only) |
| 9 | Re-test DEF-006 (US-021) | Major | TC-021-01, TC-021-02, TC-021-03 |
| 10 | Re-test DEF-008 (US-027) | Major | TC-027-C62 (recorded); all of TC-027-C01 to TC-027-C63 show whether other carts are affected |
| 11 | Re-test DEF-009 (US-008) | Major | US-008 AC3 test case for problem_user; TC-E2E-02 |
| 12 | Re-test DEF-011 (US-014) | Major | US-014 test cases for problem_user and error_user; TC-E2E-02, TC-E2E-04 |
| 13 | Re-test DEF-014 (US-023) | Major | US-023 test case for error_user; TC-E2E-04 |
| 14 | Re-test DEF-019 (US-035) | Major | TC-035-03, TC-035-04 |
| 15 | Re-test DEF-003 (US-029) | Minor | TC-029-01 |
| 16 | Re-test DEF-005 (US-020) | Minor | none: exploratory re-check (US-020 is Low) |
| 17 | Re-test DEF-012 (US-010, US-011) | Minor | none for problem_user and error_user: exploratory re-check (TC-011-01 and TC-011-02 run as standard_user) |
| 18 | Re-test DEF-017 (US-008, cross-cutting) | Minor | US-008 AC3 test case for visual_user; TC-E2E-05 |
| 19 | Re-test DEF-018 (cross-cutting) | Minor | none: login time recorded as information during TC-E2E-03 (no pass threshold, CON-03) |
| 20 | Re-test DEF-020 (US-009) | Minor | TC-009-01 |
| 21 | US-001 | 25 (R-01, from epic) · High | US-001 test cases, TC-E2E-01 |
| 22 | US-002 | 25 (R-01, from epic) · High | US-002 test cases |
| 23 | US-005 | 25 (R-01, from epic) · High | US-005 test cases |
| 24 | US-007 | 25 (R-01) · High | US-007 test cases (expected to fail) |
| 25 | US-035 | 25 (R-01); R-13 20 · High | TC-035-01 to TC-035-05 |
| 26 | US-003 | 25 (R-01, from epic) · Medium | exploratory |
| 27 | US-022 | 20 (R-02, R-03, from epic) · High | US-022 test cases |
| 28 | US-023 | 20 (R-02, R-03, from epic) · High | US-023 test cases |
| 29 | US-026 | 20 (R-02, R-03, from epic) · High | US-026 test cases |
| 30 | US-027 | 20 (R-02, R-03, from epic, DEC-017) · High | TC-027-C01 to TC-027-C63, TC-027-01 |
| 31 | US-028 | 20 (R-02) · High | US-028 test cases |
| 32 | US-034 | 20 (R-02, R-03, from epic); R-14 8 · High | TC-034-01, TC-034-02 |
| 33 | US-024 | 20 (R-02, R-03, from epic) · Medium | exploratory |
| 34 | US-025 | 20 (R-02, R-03, from epic) · Medium | exploratory |
| 35 | US-029 | 20 (R-02, R-03, from epic) · Medium | TC-029-01 |
| 36 | US-030 | 16 (R-04, from epic) · High | US-030 test cases (TC-030-xx) |
| 37 | US-031 | 16 (R-04, from epic) · High | US-031 test cases |
| 38 | US-032 | 16 (R-04, from epic) · Medium | exploratory |
| 39 | US-008 | 12 (R-06, from epic) · High | US-008 test cases |
| 40 | US-009 | 12 (R-06, from epic) · Medium | TC-009-01, exploratory |
| 41 | US-010 | 12 (R-06, from epic) · Low | exploratory |
| 42 | US-011 | 12 (R-06, from epic) · Low | TC-011-01, TC-011-02, exploratory |
| 43 | US-004 | 9 (R-10) · High | US-004 test cases |
| 44 | US-006 | 9 (R-11) · High | US-006 test cases |
| 45 | US-012 | 9 (R-11, from epic) · High | US-012 test cases |
| 46 | US-014 | 9 (R-11, from epic) · High | US-014 test cases |
| 47 | US-015 | 9 (R-11, from epic) · High | US-015 test cases |
| 48 | US-016 | 9 (R-11, from epic) · High | US-016 test cases |
| 49 | US-017 | 9 (R-11, from epic) · High | US-017 test cases |
| 50 | US-019 | 9 (R-11, from epic) · High | US-019 test cases |
| 51 | US-021 | 9 (R-11) · High | TC-021-01, TC-021-02, TC-021-03 |
| 52 | US-013 | 9 (R-11, from epic) · Medium | exploratory |
| 53 | US-018 | 9 (R-11, from epic) · Medium | exploratory |
| 54 | US-020 | 9 (R-11, from epic) · Low | exploratory |

### 5.4 Test depth per risk level

**Decided (DEC-016).** Every High story gets written test cases for every testable acceptance criterion, whatever its rating. The depth below is added on top, by the highest linked rating.

| Risk level (BV-001) | Stories at this level | Special_Test_Users | Test types |
|---|---|---|---|
| High (15–25) | US-001, US-002, US-005, US-007, US-035, US-022, US-023, US-026, US-027, US-028, US-034, US-030, US-031 (High); US-003, US-024, US-025, US-029, US-032 (Medium) | All 6, through the Test_User_Matrix (TST-003) and TC-E2E-01 to TC-E2E-05; locked_out_user where the story needs no login | Functional, data-driven (US-027), end-to-end journey, degraded condition, visual (US-027), passive security where the acceptance criterion needs it; exploratory for the Medium stories |
| Medium (8–14) | US-008, US-004, US-006, US-012, US-014, US-015, US-016, US-017, US-019, US-021 (High); US-009, US-013, US-018 (Medium); US-010, US-011, US-020 (Low) | standard_user for the written test cases; the four degraded users through TST-003 and the end-to-end journeys; problem_user and error_user test cases where a Known_Defect names them | Functional, data-driven (US-012), degraded condition, visual (US-008), passive security (US-004, US-021); exploratory for the Medium and Low stories |
| Low (1–7) | none as a highest rating (R-12 is linked to US-008 alongside R-06) | visual_user | Visual: TC-027-01, TC-E2E-05 and the US-008 AC3 check for visual_user |

## 6. Environment, data and tooling

### 6.1 Test environment

The only test environment is the live public site at **https://www.saucedemo.com**, treated as the Swag Labs shop. Because the site is shared and cannot be changed:

| Effect | Constraint |
|---|---|
| No test or staging copy exists, and the team cannot fix or re-deploy anything. Defects are recorded and assessed, never fixed. | CON-01 |
| The site is shared with other users, so no load, stress, performance or penetration testing and no automated attacks are run. | CON-03 |
| Data cannot be seeded, reset or cleaned up. Each test works only with the users and products the site already provides. | CON-05 |

### 6.2 Browser and screen size

**Decided (DEC-016).** This is linked to the requirement gap QA-MIS-08 Unconfirmed (OI-08): other browsers and screen sizes are accepted as untested in MVP 1 (DEC-018, §3).

| Item | Decision | Reason |
|---|---|---|
| Desktop browser | Chromium (desktop Chrome engine) as bundled with Playwright Test | It is the Day 4 tool's default browser, so manual and automated runs use the same engine; Chrome is the most widely used desktop browser engine. |
| Screen size | 1280 × 720 pixels | It is Playwright Test's default desktop viewport, so results do not change between manual and automated runs; it is a common laptop size. |

### 6.3 Test data

The only test data are the 6 Special_Test_Users and the Reference_Catalogue (US-008, DEC-007). The site's data cannot be seeded or changed (CON-05).

| Username | Production condition simulated (BV-001 Section 4.3) |
|---|---|
| standard_user | Customer on the happy path (baseline) |
| locked_out_user | Suspended or locked account (linked to R-10, DEC-010) |
| problem_user | Faulty release (broken images, sorting and form issues) |
| performance_glitch_user | Degraded performance |
| error_user | Errors on specific actions |
| visual_user | Visual regression |

Expected prices, item totals, tax and totals come from the Reference_Catalogue, calculated in whole cents (TST-004 §3), never from reading the page under test.

### 6.4 Credentials

Usernames and the password are read from environment variables, even though the SauceDemo password is public. No credential value appears in code, committed files, test reports or logs. Variable names (values are never written down):

- `SAUCE_USERNAME` (or one variable per Special_Test_User, named on Day 4)
- `SAUCE_PASSWORD`

### 6.5 Planned tooling (Day 4 onwards)

- Playwright Test with TypeScript.
- Locators: `data-test` attributes first, then roles or labels. CSS classes or XPath only where no `data-test` attribute, role or label exists, with a code comment giving the reason.
- Page objects for pages; fixtures for login and test data.
- GitHub Actions for CI/CD later (Day 6).

### 6.6 Environment rules

| Situation | Rule |
|---|---|
| TLS certificate error | Stop the test session. Leave certificate checks on; never bypass them. Report to the Human_Owner with the URL, the date and time, and the browser in use. |
| A credential environment variable is missing or empty when a run starts | Stop the run before any test executes. Report the missing variable's name. Never print a credential value. |
| The SUT does not load, or shows an error page, before the test steps begin | Record an environment issue, not a Known_Defect or a new defect. Check the tester's own setup (network, proxy, browser) before raising anything to the Human_Owner. |

## 7. Reliability standards

These rules exist because of two Day 1 false results: leftover browser state made every login fail (AI-011), and a check read the page before it changed (AI-012).

| Rule | Detail | Source |
|---|---|---|
| Fresh browser context | Every test case, and every retry of a test case, starts in a fresh browser context with no cookies, local storage or session storage carried over from any earlier test case or run. | AI-011 |
| Condition waits only | Every wait names its condition (element visible, URL changed, or count reached) and a maximum wait time. Fixed delays are forbidden. | AI-012 |
| Independence | Each test case gives the same result when run alone, in any order, or after any other test case fails. No test case depends on data, login state or results from another. | QA-TST-06 Unconfirmed (OI-08), used as input |

**How US-035 AC2 is tested** (session ends after 30 minutes of inactivity, DEC-007):

- Idle time is measured from the customer's last action in the store.
- No input of any kind happens during the idle period.
- The idle period is the condition under test. It is not a wait for the page, so the fixed-delay rule does not apply to it.
- Two checks: after 15 minutes idle (more than 10 and less than 30), the session is still active (TC-035-03); after more than 30 minutes idle, the next store action shows the login page (TC-035-04). Both expected results come from US-035 AC2.
- DEF-019 (suspected 10-minute expiry, indirect evidence) is the Known_Defect these tests confirm or refute. It is never an expected result. The observed time to the login page is recorded as evidence for the Human_Owner.

**Failure rules:**

| Situation | Rule |
|---|---|
| The AI's own test setup or script fails | Re-run in a fresh browser context and reproduce the failure through the SUT's UI before any defect is reported. The Human_Owner decides whether a defect exists. |
| The cause is the AI's setup or script | Add an AI-Usage-Log row with the cause and the fix. No defect is reported against the SUT for that failure. |
| A wait condition is not met within its maximum time | The test case fails and records which condition was not met. A longer wait is not added as a workaround unless this strategy records the reason. |
| A test case fails, then passes on retry with no change | Record it as a Flaky_Test in the flaky-test log (§9). It is not counted as a pass or as a defect. |

## 8. Entry and exit criteria, Go/No-Go

### 8.1 Entry criteria

Each test case runs only when every entry criterion is "yes" for it.

| ID | Check | Yes / No |
|---|---|---|
| EN-01 | Does the test case meet every Definition of Ready check in TST-002? | |
| EN-02 | Does https://www.saucedemo.com load over HTTPS with no certificate error? | |
| EN-03 | Are the usernames and the password available from environment variables, with none missing or empty? | |

If any entry criterion is "no", the test case stays unexecuted, and the unmet criterion is recorded as a blocker for the Human_Owner.

### 8.2 Exit criteria

Each exit criterion maps to one or more success criteria, and each of SC-01 to SC-08 maps to at least one exit criterion. No test case has been run yet (execution starts on Day 4), so no criterion is "Met".

| ID | Exit criterion | Success criteria | Evidence source | Status | Evidence reference |
|---|---|---|---|---|---|
| EX-01 | Every test case for the purchase journey as standard_user passes (TC-E2E-01, US-001 and US-030 test cases) | SC-01 | TST-004 results; TST-005 §3 | Not met | No results yet |
| EX-02 | All 63 cart combinations show the expected item total, tax and total in the US-027 AC4 format | SC-02 | TST-004 results (TC-027-C01 to TC-027-C63) | Not met | No results yet; DEF-008 recorded for TC-027-C62 in Exploratory Session 01 |
| EX-03 | Every protected page sends an unauthenticated visitor to login, locked_out_user is refused, and only a real login gives access | SC-03 | TST-004 results (US-004, US-005, US-035 test cases) | Not met | No results yet; DEF-007 open |
| EX-04 | Each of first name, last name and postal code, left empty, shows its message and blocks checkout | SC-04 | TST-004 results (US-023 test cases) | Not met | No results yet; DEF-014 open for error_user |
| EX-05 | The cart badge equals the number of items after every add or remove, from every location | SC-05 | TST-004 results (US-016 test cases) | Not met | No results yet |
| EX-06 | Each degraded condition (problem_user, performance_glitch_user, error_user, visual_user) is tested and its defects are logged and assessed | SC-06 | TST-003; TST-004 results (TC-E2E-02 to TC-E2E-05); Known_Defect list in Exploratory Session 01 | Not met | Exploratory Session 01 ran each condition once; TC-E2E-02 to TC-E2E-05 not yet run |
| EX-07 | No open Critical or Major defect on a Must item, unless each is accepted by the PO in writing | SC-07 | SC-07 table (§8.4); Known_Defect list in Exploratory Session 01 | Not met | 14 Known_Defects with "No written acceptance" (§8.4) |
| EX-08 | A-02, A-03 and A-05 are each Confirmed or accepted as Residual_Risk, with the Assumption Validation Log and the Backlog agreeing | SC-08 | Assumption Validation Log; Backlog OI-05 | Pending Human_Owner | Sources differ (§8.5) |

### 8.3 Go/No-Go position

From BV-001 Section 7.4, meaning unchanged:

- **Go** for MVP 1 as a controlled release to existing customers, if A-02 and A-03 are each Confirmed or accepted as Residual_Risk.
- **No-Go** for a general public launch until OOS-04 is delivered and R-01 is resolved.

| Condition | Current status | Source |
|---|---|---|
| A-02 | Assumption Validation Log: "Accepted". Backlog: OI-05 "Open" (A-02 and A-03 to be confirmed or accepted as residual risk before Go). | Assumption Validation Log (2026-11-13); PB-001 v0.3 OI-05 |
| A-03 | Assumption Validation Log: "Accepted". Backlog: OI-05 "Open". | Assumption Validation Log (2026-11-13); PB-001 v0.3 OI-05 |
| OOS-04 | Not delivered: no real payment, full address, order number or email. US-033 is deferred to Release 2. | BV-001 v0.1 Section 7.3; PB-001 v0.3 US-033 |
| R-01 | Not resolved: the login page shows every username and the shared password (US-007 fails, confirmed 2026-11-13; logged as DEF-021 by DEC-021). Accepted only for the controlled MVP 1. | BV-001 v0.1 Section 10; PB-001 v0.3 US-007 PO note |

The Human_Owner makes the Go/No-Go decision. The AI only presents the evidence; any AI recommendation is labelled "Recommendation" with its reasons. The decision field stays blank until the Human_Owner completes it.

| Field | Value |
|---|---|
| Decision (Go / No-Go) | |
| Date | |
| Decided by | |

### 8.4 SC-07: open Critical and Major defects on Must items

SC-07 says "no open Critical or High defects on Must items, unless each is accepted by the PO in writing". The defect scale is Critical, Major and Minor, so SC-07 uses DEC-009: "High" means Major. Both Critical and Major Known_Defects are in scope. A "Must item" is a story with Backlog priority High (DEC-012).

| DEF ID | Severity (Session 01) | Story | MVP item | Must item? | Written PO acceptance |
|---|---|---|---|---|---|
| DEF-002 | Major | US-022, US-023 | MVP-07, MVP-11 | Yes | No written acceptance |
| DEF-004 | Critical | US-034 | MVP-07, MVP-08, MVP-09 | Yes | No written acceptance |
| DEF-006 | Major | US-021 | none (US-021 traces to no MVP item) | Yes | No written acceptance |
| DEF-007 | Critical | US-035 | MVP-02 | Yes | No written acceptance |
| DEF-008 | Major | US-027 | MVP-08 | Yes | No written acceptance |
| DEF-009 | Major | US-008 | MVP-04 | Yes | No written acceptance |
| DEF-010 | Critical | US-012 | MVP-05 | Yes | No written acceptance |
| DEF-011 | Major | US-014 | MVP-05 | Yes | No written acceptance |
| DEF-013 | Critical | US-022 | MVP-07 | Yes | No written acceptance |
| DEF-014 | Major | US-023 | MVP-11 | Yes | No written acceptance |
| DEF-015 | Critical | US-030 | MVP-09 | Yes | No written acceptance |
| DEF-016 | Critical | US-008, US-027 | MVP-04, MVP-08 | Yes | No written acceptance |
| DEF-019 | Major | US-035 | MVP-02 | Yes | No written acceptance |
| DEF-021 | Major (DEC-023) | US-007 | none | Yes | No written acceptance |
| DEF-001 | Major | US-024 | none | No (US-024 is Medium) | Not in scope for SC-07 |

DEF-003, DEF-005, DEF-012, DEF-017, DEF-018 and DEF-020 are Minor and outside SC-07.

**SC-07 status: Not met.** These 14 Known_Defects have no written acceptance, listed for the Human_Owner: DEF-002, DEF-004, DEF-006, DEF-007, DEF-008, DEF-009, DEF-010, DEF-011, DEF-013, DEF-014, DEF-015, DEF-016, DEF-019, DEF-021.

DEF-021 (US-007) was logged by DEC-021 and set to Major by DEC-023. BV-001 accepts R-01 for the controlled MVP 1, but that is not a written acceptance of DEF-021 for SC-07 unless the Human_Owner records one.

Story links follow the Backlog; DEC-022 brought the Session 01 Story column for DEF-004 (US-034) and DEF-007 (US-035) into line with it.

### 8.5 Assumption cross-check (SC-08)

| Item | Assumption Validation Log status (last updated 2026-11-13) | Backlog PB-001 v0.3 status | Differ? |
|---|---|---|---|
| A-02 | Accepted | OI-05 Open: "Confirm A-02 and A-03 or accept them as residual risk before Go" | Yes |
| A-03 | Accepted | OI-05 Open (same item) | Yes |
| A-05 | Confirmed (rounding at exactly half a cent not observed) | OI-01 Closed 2026-11-13: "8% confirmed"; OI-05 does not cover A-05 | No |

The two sources differ for A-02 and A-03. This strategy does not choose either source as correct. **SC-08 status: Pending Human_Owner.**

## 9. Defect and flaky-test management

### 9.1 Defect life cycle

Defects are recorded in `docs/01-requirements/Exploratory-Session-01.md` (Exploratory Session 01) until a defect tracker exists.

| # | Move | Made by |
|---|---|---|
| 1 | "found": a test case or exploratory check shows a difference from the Backlog, and the one re-run (§9.4) fails the same way | AI or tester |
| 2 | "found" → "presented": the difference is shown to the Human_Owner with the fields in §9.3 | AI |
| 3 | "presented" → "confirmed", or "presented" → "rejected" | Human_Owner |
| 4 | "confirmed" → "logged": recorded in Exploratory Session 01 with the severity and priority the Human_Owner set | AI, after the Human_Owner's decision |
| 5 | "logged" → "re-test": re-run against the cited acceptance criterion or PO decision | AI or tester |
| 6 | "re-test" → "closed" when the re-test passes, or "rejected" → "closed" | Human_Owner |

A defect reaches "closed" only when the Human_Owner rejects it or a re-test against the cited acceptance criterion passes. Because the site cannot be changed (CON-01), most logged defects are expected to stay open.

### 9.2 Severity scale

The scale is the one already applied to DEF-001 to DEF-020. Exploratory Session 01 gives no written definitions, so the AI proposed the one-sentence definitions below. **Decided (DEC-016).**

| Severity | Definition (DEC-016) |
|---|---|
| Critical | The customer cannot buy, is charged a different amount from the one shown, is told an order exists when it does not, or someone can enter an account without the password. |
| Major | A story's acceptance criterion fails in a way that gives wrong data, exposes customer data or lets a check be bypassed, but a purchase is still possible. |
| Minor | A story's acceptance criterion fails with no effect on what the customer buys or pays, for example a wrong page, label or display detail. |

The Human_Owner sets each severity and priority (as in DEC-006 and DEC-008). The AI may propose a severity only with a written reason.

### 9.3 Reporting a new difference

When a test case finds a new difference from the Backlog, the AI presents to the Human_Owner:

- the test case ID;
- the cited acceptance criterion ("US-nnn ACn") or PO decision ("DEC-nnn");
- the expected result and the actual result;
- the steps;
- the test user;
- the date;
- a screenshot or equivalent record;
- a proposed ID: the next unused number from DEF-022 upwards.

The difference stays out of the defect log until the Human_Owner confirms it is a defect. If she rejects it, the AI records her reason in the session record.

### 9.4 Flaky tests

- When a test case fails, it is re-run **once**, in a fresh browser context, with no change to the test, before the failure is classified.
- If the re-run passes, the failure is a Flaky_Test. If the re-run fails the same way, it is a new difference from the Backlog (§9.3).
- Each Flaky_Test is recorded in a flaky-test log, separate from the defect log, with the test case ID, the date, the failure seen, the number of retries and the retry result. The log file is created on Day 4.
- A Flaky_Test entry is never counted as a defect and is never the only evidence for a defect.

### 9.5 Open-decision rule

If a test result touches an unresolved conflict between stories, or depends on text tagged `[PO-pending]`, it is reported to the Human_Owner as an open decision, not as a defect. The report cites each conflicting acceptance criterion or OB-nn entry and the observed result, and the test case is marked "Blocked: needs PO decision".

- Known case: OI-07. With the correct password, locked_out_user sees the lockout message (US-004 AC1), which confirms the password is right and conflicts with US-002 AC2 (the error must not reveal whether the username or the password was wrong).
- At Backlog v0.3 no `[PO-pending]` text remains: OB-01 to OB-08 were all decided in DEC-007.

## 10. Roles and open items

### 10.1 Roles

The AI (Kiro) drafts documents, test cases and evidence. The Human_Owner, Ayushi Singh, is the only decider.

| Decision type | Decides | AI's part |
|---|---|---|
| Severities | Human_Owner | May only recommend, with reasons |
| Priorities | Human_Owner | May only recommend, with reasons |
| What counts as a defect | Human_Owner | May only recommend, with reasons |
| Changes to stories and acceptance criteria | Human_Owner (PO decision, DEC-nnn) | May only recommend, with reasons |
| Risk acceptance | Human_Owner | May only recommend, with reasons |
| Go/No-Go | Human_Owner | May only recommend, with reasons |

### 10.2 Open items

| Open item | Backlog v0.3 status | Affects | Blocks a test case? | Decision needed by |
|---|---|---|---|---|
| OI-05: confirm A-02 and A-03, or accept them as residual risk, before Go | Open | A-02, A-03, SC-08, EX-08, Go/No-Go (§8.3), US-028 AC2 | No | Day 7 (release decision) |
| OI-07: the lockout message confirms the password is correct (US-002 vs US-004) | Open | US-002 AC2, US-004 AC1, TST-003 (US-002 row, locked_out_user) | Yes: any test case that checks locked_out_user with a wrong password is "Blocked: needs PO decision". Its ID is set in TST-004 (task 4.2) and filled in here in the consistency pass. | not set |
| OI-08: a human confirms the Critical findings of QAR-001 (an AI self-review) | Open | Every QA finding cited in TST-001 to TST-005 | No: no QA finding is used as an expected-result source | not set |

### 10.3 Where QA findings are applied

Each is an input only, never an expected-result source, a severity or a defect decision.

| QA finding | Applied in |
|---|---|
| QA-AMB-01 Unconfirmed (OI-08) (rounding at half a cent) | TST-004 §3, US-027 order-total test cases TC-027-C01 to TC-027-C63. Its half-up proposal stays a proposal; because no cart total falls at exactly half a cent, it changes no expected value. |
| QA-MIS-01 Unconfirmed (OI-08) (checkout step order) | TST-004, US-034 test cases TC-034-01 and TC-034-02. |
| QA-TST-05 Unconfirmed (OI-08) (test-user expected-result matrix) | TST-003 Test_User_Matrix; §4 visual test type. |
| QA-TST-06 Unconfirmed (OI-08) (test isolation) | TST-001 §7 independence rule; TST-002 DOD-06; TST-004 US-019 test cases and TC-021-01, TC-021-02, TC-021-03. |

Other QA findings cited in this document: QA-MIS-07 Unconfirmed (OI-08) and QA-MIS-08 Unconfirmed (OI-08) (§3, §6.2), QA-AMB-08 Unconfirmed (OI-08) (§4), QA-DEF-03 Unconfirmed (OI-08) and QA-DEF-04 Unconfirmed (OI-08) (§2). If the Human_Owner rejects or changes any of them when closing OI-08, each place that cites it is listed as "needs review" and left unchanged until she approves an update.

## 11. Open decisions for the Human_Owner

Everything this strategy still hands to the Human_Owner, in one list:

| # | Decision | Where | AI input |
|---|---|---|---|
| 1 | (decided: DEF-021 severity Major, DEC-023) | §8.4 | none |
| 2 | Written acceptance, or not, for each of the 14 Known_Defects that keep SC-07 "Not met" | §8.4 | None |
| 3 | A-02 and A-03: the Assumption Validation Log says "Accepted", Backlog OI-05 says "Open"; which holds, for SC-08 | §8.5 | None; SC-08 stays "Pending Human_Owner" |
| 4 | US-030 AC4 (one Finish places one order) has no matching Risk; TST-004 §6 will propose a new Risk (from R-15) for duplicate or missing orders | §5.2 | Raised in TST-004 |
| 5 | Go/No-Go decision (decision, date, decided by) | §8.3 | None; field blank |

**Decided on 2026-11-16** (Exploratory Session 01):

| Decision | Where | Decided in |
|---|---|---|
| Accessibility gap (QA-MIS-07) and browsers and screen sizes gap (QA-MIS-08): accepted as untested in MVP 1 | §3 | DEC-018 |
| R-13 4 / 5 / 20 (High) and R-14 2 / 4 / 8 (Medium) | §5.2 | DEC-016 |
| QA-DEF-03: US-025 and US-029 stay Medium; QA-DEF-04 closed as already handled by DEC-004 | §2 | DEC-019 |
| No time limit for performance_glitch_user in MVP 1 (QA-AMB-08 not adopted) | §4 | DEC-020 |
| Day 4 automation plan; Chromium at 1280 × 720; test depth per risk level; coverage method for each Medium and Low story; severity definitions | §2, §4, §5.4, §6.2, §9.2 | DEC-016 |
| Test order: US-027 also takes its epic's Risks and sorts at rating 20 | §5.1, §5.3 | DEC-017 |
| US-007 logged as DEF-021 (severity still open, item 1 above) | §8.4 | DEC-021 |
| DEF-004 and DEF-007 Session 01 story links updated to US-034 and US-035 | §8.4 | DEC-022 |
