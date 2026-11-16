# Swag Labs Store – Definition of Ready and Definition of Done for Tests (MVP Release 1)

| Field | Value |
|---|---|
| Document ID | TST-002 |
| Version | v1.0 |
| Status | Approved (Ayushi Singh, 2026-11-16) |
| Author | Ayushi Singh |
| Sources | Test Strategy TST-001 v1.0; Product Backlog PB-001 v0.3; Business Vision BV-001 v0.1 (CON-02 only); Exploratory Session 01 (2026-11-13, decisions to 2026-11-16; no version number; DEC-001 to DEC-023, DEF-001 to DEF-021); Product Backlog QA Review QAR-001 (2026-11-12) |
| AI involvement | Drafted by the AI (Kiro). Content is approved by the Human_Owner, Ayushi Singh. Drafting recorded in AI-024. |

**ID key.** Every ID type used in this document:

| ID type | Full name | Meaning |
|---|---|---|
| PB-nnn | Product Backlog | The Backlog document. PB-001 v0.3 is the test basis. |
| BV-nnn | Business Vision | The vision document BV-001: risks, constraints, success criteria. |
| QAR-nnn | QA Review | The AI-drafted review of the Backlog (QAR-001). |
| TST-nnn | Test document | The five test documents of this set: TST-001 Test_Strategy, TST-002 (this Test_DoR_DoD), TST-003 Test_User_Matrix, TST-004 Test_Case_Set, TST-005 Traceability_Matrix. |
| US-nnn | User story | A story in the Backlog, for example US-035. |
| US-nnn ACn | Acceptance criterion | Numbered condition n under story US-nnn, for example US-035 AC2. |
| DEF-nnn | Defect | A Known_Defect logged in Exploratory Session 01 (DEF-001 to DEF-021). |
| DEC-nnn | PO decision | A recorded Product Owner decision in Exploratory Session 01 (DEC-001 to DEC-023). |
| OB-nn | Observed behaviour | Site behaviour copied into the Backlog and then decided by the PO (OB-01 to OB-08, all decided in DEC-007). Never an expected-result source. |
| OI-nn | Open item | An item in the Backlog's open items table, for example OI-07. |
| CON-nn | Constraint | A project constraint in BV-001 Section 9, for example CON-02 (UI only). |
| QA-xxx-nn | QA finding | A finding in QAR-001, for example QA-TST-06 Unconfirmed (OI-08). Every QA finding is unconfirmed while OI-08 is open. |
| AI-nnn | AI-Usage-Log row | A row in `docs/00-ai-governance/AI-Usage-Log.md`. |
| TC-nnn-nn | Test case | A test case for story US-nnn, for example TC-035-03. `TC-027-Cnn` is US-027 cart combination nn; `TC-E2E-nn` is an end-to-end journey. Defined in TST-004. |
| DOR-nn | Definition of Ready check | A check a test case must pass before it is automated or run (§2). |
| DOD-nn | Definition of Done check | A check a test case must pass before its result is counted (§3). |
| EN-nn | Entry criterion | A check in TST-001 §8.1 that must be "yes" before a test case runs. |

**Terms.** Human_Owner, Special_Test_User, Reference_Catalogue, Known_Defect, Not_Testable_AC and Flaky_Test have the meanings in the glossary of the `test-strategy` spec and in TST-001. "Human_Owner" is Ayushi Singh, who makes every decision. "The AI" is Kiro, which drafts and recommends.

## 1. How to use

- Each check is a yes/no question about one test case. A reviewer answers it using only these sources: the Backlog (PB-001 v0.3), the PO decisions (DEC-001 to DEC-023), TST-001, TST-004, TST-005 and Exploratory Session 01. The "Answer from" column names the part to read.
- The Definition of Ready (§2) is checked before a test case is automated or run. It is entry criterion EN-01 in TST-001 §8.1.
- The Definition of Done (§3) is checked before a test case's result is reported or counted.
- "Applies from" says when a check is first answered. Day 3 checks can be answered from the written test case. Day 4 checks need automated test code, which is written from Day 4 (TST-001 §3). Before Day 4 they are not applicable and are not answered.
- A check is answered "yes" only when the source shows it. If the source is silent, the answer is "no".
- TST-004 and TST-005 are not written yet. Until they exist, no test case can pass DOD-02, and the checks that read TST-004 are answered when its draft is ready.

## 2. Definition of Ready

| Check ID | Question | Answer from | Applies from |
|---|---|---|---|
| DOR-01 | Is the acceptance criterion under test testable through the UI, that is, not listed as a Not_Testable_AC in TST-004 §6 and not marked "Not testable in MVP 1" in TST-001 or a DEC (for example US-022 AC3, DEC-013)? | TST-004 §6; TST-001 §2 and §3; DEC list in Exploratory Session 01 | Day 3 |
| DOR-02 | Does every expected result in the test case's "Then" field cite a "US-nnn ACn" in PB-001 v0.3 or a "DEC-nnn", with no text tagged `[PO-pending]`, no OB-nn item, no QA finding and no observed behaviour used as its source? | TST-004 (the test case's "Then" field); PB-001 v0.3; DEC list in Exploratory Session 01 | Day 3 |
| DOR-03 | Does the test case use as test data only the 6 Special_Test_Users and the Reference_Catalogue (US-008, DEC-007) named in TST-001 §6.3? | TST-004 (the test case's "Test user", "Given" and "When" fields); TST-001 §6.3; PB-001 v0.3 US-008 | Day 3 |
| DOR-04 | Is every OI-nn and OB-nn item that the expected result depends on resolved, that is, closed in the Backlog or decided by a DEC (for example, the test case does not depend on the open OI-07)? | PB-001 v0.3 open items table and observed-behaviour register; DEC list in Exploratory Session 01; TST-001 §9.5 and §10.2 | Day 3 |

Notes:

- DOR-01: a Not_Testable_AC is one whose outcome cannot be seen through the UI (CON-02). A test case that covers only the visible part of such a criterion (for example TC-030-xx for US-030 AC4) passes DOR-01 when its "Covers" field and expected results name only the visible part.
- DOR-02: observed behaviour may appear in the test case's own "Observed behaviour" field (TST-004 §1). It must never appear in "Then".
- DOR-04: at Backlog v0.3, OI-07 (the lockout message confirms the password is correct, US-002 AC2 against US-004 AC1) is open. Any test case whose expected result depends on it answers "no". OB-01 to OB-08 are all decided (DEC-007), so no test case fails DOR-04 because of an OB-nn item at v0.3.

## 3. Definition of Done

| Check ID | Question | Answer from | Applies from |
|---|---|---|---|
| DOD-01 | Has the Human_Owner, Ayushi Singh, reviewed the test case, with the review and its date recorded in TST-004? | TST-004 | Day 3 |
| DOD-02 | Does the test case ID appear in at least one TST-005 row linked to its story and to each acceptance criterion in its "Covers" field? | TST-005; TST-004 (the test case's "Covers" field) | Day 3 |
| DOD-03 | Does the test case's "Known defects" field cite by DEF ID every Known_Defect that Exploratory Session 01 logs against the acceptance criteria it covers, or record "none" when there is none? | TST-004 (the test case's "Known defects" field); Exploratory Session 01 defect list | Day 3 |
| DOD-04 | Does the test case, and every retry of it, start in a fresh browser context with no cookies, local storage or session storage carried over from any earlier test case or run? | TST-001 §7 (fresh browser context rule); TST-004 (the test case's "Given" field and its results record, TST-004 §9) | Day 4 |
| DOD-05 | Does every wait in the test case name its condition (element visible, URL changed or count reached) and a maximum wait time, with no fixed delay? | TST-001 §7 (condition waits rule); TST-004 (the test case and its results record, TST-004 §9) | Day 4 |
| DOD-06 | Does the test case give the same result when run alone, in any order, or after any other test case fails, without using data, login state or results from another test case? | TST-001 §7 (independence rule); TST-004 (the test case and its results record, TST-004 §9) | Day 4 |

Notes:

- DOD-04 to DOD-06 are the three reliability rules of TST-001 §7, one per check. They apply from Day 4 because they can only be answered once automated test code exists. The answer for each test case is recorded in TST-004 §9.
- DOD-05: for TC-035-03 and TC-035-04 (US-035 AC2), the idle period is the condition under test, not a wait for the page, so it is not a fixed delay (TST-001 §7). The other waits in those test cases must still meet DOD-05.
- DOD-06 applies QA-TST-06 Unconfirmed (OI-08) as input only, through the TST-001 §7 independence rule.

## 4. When a check fails

**A Definition of Ready check is "no".**

- The test case's status in TST-004 is "Not ready: DOR-nn", listing every failed check, for example "Not ready: DOR-02, DOR-04".
- The test case is not automated.
- Entry criterion EN-01 (TST-001 §8.1) is "no", so the test case is not run.
- Because it is not run, it has no result and is in no pass count.
- When the failure is that a PO decision is missing (DOR-04, or DOR-02 when no acceptance criterion or DEC defines the expected result), TST-001 §9.5 also applies. The status is "Blocked: needs PO decision; Not ready: DOR-nn", and the test case is listed in TST-004 §8 as an open PO question.
- The status returns to "Ready" only when every check in §2 is "yes".

**An applicable Definition of Done check is "no".**

- The test case's result is marked "Not done: DOD-nn" in TST-004 §9, listing every failed check, for example "Not done: DOD-01, DOD-05".
- The result is excluded from every reported pass count. It is reported separately as "Not done", not as a pass, a fail or a defect.
- A test case whose Definition of Ready has also lapsed (for example, a DEC changes its source) is treated as "Not ready" first, as above.
- The mark is removed only when every applicable check in §3 is "yes".

**What does not change.** A failed check never changes an expected result, a story or a defect severity. Those belong to the Human_Owner (TST-001 §10.1).
