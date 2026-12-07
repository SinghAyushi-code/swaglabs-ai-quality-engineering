# Release Readiness Report — MVP 1 (Day 7)

| Field | Value |
|---|---|
| Date | 2026-12-08 |
| Prepared by | Kiro, for Ayushi Singh (QA Lead / PO role) |
| Scope | MVP 1 as defined in Business-Vision.md §7 and Product-Backlog.md v0.3 |
| Status | Draft — awaiting the Human_Owner's Go/No-Go decision (§5) |

This report answers one question: **is Swag Labs (SauceDemo, treated as our own store) ready to release MVP 1?** It restates the exit criteria and SC-07 defect gate from TST-001 Test_Strategy, brings them up to date with everything found since (Day 4 and Day 5 automation, DEF-022), and presents the evidence. The decision itself belongs to the Human_Owner (DEC rule, `.kiro/steering/ai-working-agreement.md`), not to the AI.

## 1. What was actually tested

| Area | Method | Result |
|---|---|---|
| Requirements | 35 user stories drafted, reviewed, and revised against 6 Decisions (DEC-001 to DEC-024) | Approved, Product-Backlog.md v0.3 |
| Exploratory testing | One real-browser pass per special test user, plus the core journey, by Kiro driving Playwright MCP | 22 defects found (Exploratory-Session-01.md) |
| Test strategy, DoR/DoD, test-user matrix | TST-001, TST-002, TST-003 | Approved v1.0 |
| Test case set (TST-004) | 134 of 140 planned test cases written (23 High-priority stories + all 63 cart-total combinations) | **Still Draft** — §4 (end-to-end journeys), §6 (not-testable ACs), §7 (known-defect coverage table), §8 (open PO questions) and §9 (results record) were not completed; paused 2026-11-16 by a time-boxed decision (see PROGRESS.md "Day 3 pause") |
| Traceability matrix (TST-005) | Requirement → story → test case mapping | **Not started** |
| Automated regression | 142 Playwright tests: full core journey (login, access control, products, cart, checkout, order confirmation) plus the 63-row cart-arithmetic suite | **136 pass, 6 fail on purpose** (see §3) |
| CI/CD | GitHub Actions, runs the full suite on every push | Confirmed reproducing the same result as local runs |
| Defect tracking | All 22 defects entered in Jira (project SWAG, issues SWAG-7 to SWAG-28) | Done |

**What this means:** the core purchase journey is automated and green. The full 140-case test design from Day 3 was not finished or formally reviewed, so some planned coverage (end-to-end journeys for the 4 special users beyond the one exploratory pass each, a handful of individual story test cases) was never executed as a discrete, reviewed test case — though the automated suite exercises most of the same behaviour in practice.

## 2. Defect summary

22 defects found. Severity uses the "we own this shop" framing (Exploratory-Session-01.md):

| Severity | Count | IDs |
|---|---|---|
| Critical | 6 | DEF-004, DEF-007, DEF-010, DEF-013, DEF-015, DEF-016, DEF-022 (7 — see note) |
| Major | 10 | DEF-001, DEF-002, DEF-006, DEF-008, DEF-009, DEF-011, DEF-014, DEF-019, DEF-021 (9 — see note) |
| Minor | 6 | DEF-003, DEF-005, DEF-012, DEF-017, DEF-018, DEF-020 |

*Note: the README and earlier severity counts (6/10/6) predate DEF-022, found during Day 4 automation on 2026-11-24. With DEF-022 (Critical) included, the accurate current split is 7 Critical / 9 Major / 6 Minor = 22. This report uses the corrected split; the README's "6 Critical, 10 Major, 6 Minor" line should be corrected in the next edit.*

All 22 are tracked as Jira issues (SWAG-7 to SWAG-28) with severity, linked story and the originating decision recorded in each issue description.

## 3. Automated test results (current run, 2026-12-08)

```
136 passed, 6 failed (2.2m)
```

The 6 failures are all the same confirmed defect, **DEF-008** (item total displayed with a floating-point error, e.g. "$119.94999999999999"), on cart combinations TC-027-C23, C29, C55, C59, C61, C62:

| Test case | Cart contents |
|---|---|
| TC-027-C23 | Bike Light, Bolt T-Shirt, Onesie, Backpack |
| TC-027-C29 | Bike Light, Onesie, Test.allTheThings() T-Shirt, Backpack |
| TC-027-C55 | Bike Light, Bolt T-Shirt, Onesie, Backpack, Fleece Jacket |
| TC-027-C59 | Bike Light, Bolt T-Shirt, Test.allTheThings() T-Shirt, Backpack, Fleece Jacket |
| TC-027-C61 | Bike Light, Onesie, Test.allTheThings() T-Shirt, Backpack, Fleece Jacket |
| TC-027-C62 | Bolt T-Shirt, Onesie, Test.allTheThings() T-Shirt, Backpack, Fleece Jacket |

These are left failing on purpose (Ayushi's decision, 2026-11-24, per `testing-standards.md`: never silently edit a test or source document to match observed site behaviour). TST-004/`cart-combinations.ts` currently document DEF-008 against only 1 of these 6 carts; reconciling that document is one of the Day 3 items still open.

## 4. Exit criteria status (TST-001 §8.2, updated)

| ID | Exit criterion | Status | What changed since TST-001 |
|---|---|---|---|
| EX-01 | Full purchase journey passes as standard_user | **Met** | `checkout.spec.ts`, `order-complete.spec.ts` now pass end-to-end |
| EX-02 | All 63 cart combinations show correct item total, tax and total | **Not met** | 57/63 pass; 6 fail on DEF-008 (now confirmed at 6 carts, not the 1 originally recorded) |
| EX-03 | Every protected page requires login; locked_out_user refused; DEF-007 still open | **Partially met** | `access-control.spec.ts` passes for redirect behaviour; DEF-007 (hand-set cookie bypass) remains unresolved by design — it's a defect, not something the automated suite can "fix" |
| EX-04 | Required-field checkout validation | **Met** for standard_user; **not met** for error_user (DEF-014) | `checkout.spec.ts` confirms standard_user; DEF-014 intentionally documented as a known defect, not hidden |
| EX-05 | Cart badge count correctness | **Met** | `cart.spec.ts`, `cart-totals.spec.ts` |
| EX-06 | Each special test user tested, defects logged | **Met for exploratory pass**; automated TC-E2E-02 to 05 (one full run per special user) **not built** | Exploratory Session 01 covers this manually; Day 4 scope decision (Option B) deferred the automated versions |
| EX-07 | No open Critical/Major defect on a Must item without written PO acceptance | **Not met** | Now 15 unaccepted Critical/Major defects on Must items (was 14 at TST-001; DEF-022 added since, also Critical, same Must item US-034) — see §5 |
| EX-08 | A-02, A-03, A-05 confirmed or accepted as residual risk | **Not met** | Assumption Validation Log says "Accepted"; Backlog OI-05 still says "Open" — the two sources still disagree |

## 5. SC-07 gate: defects without written acceptance

SC-07 ("no open Critical or Major defect on a Must item without written PO acceptance", DEC-009) blocks release by itself unless each listed defect gets a written acceptance decision. The TST-001 list (14 defects) plus DEF-022, found afterward on the same Must item (US-034) as DEF-004:

| DEF ID | Severity | Story | Must item? | Written acceptance? |
|---|---|---|---|---|
| DEF-002 | Major | US-022, US-023 | Yes | No |
| DEF-004 | Critical | US-034 | Yes | No |
| DEF-006 | Major | US-021 | Yes | No |
| DEF-007 | Critical | US-035 | Yes | No |
| DEF-008 | Major | US-027 | Yes | No |
| DEF-009 | Major | US-008 | Yes | No |
| DEF-010 | Critical | US-012 | Yes | No |
| DEF-011 | Major | US-014 | Yes | No |
| DEF-013 | Critical | US-022 | Yes | No |
| DEF-014 | Major | US-023 | Yes | No |
| DEF-015 | Critical | US-030 | Yes | No |
| DEF-016 | Critical | US-008, US-027 | Yes | No |
| DEF-019 | Major | US-035 | Yes | No |
| DEF-021 | Major (DEC-023) | US-007 | Yes | No |
| DEF-022 | Critical (DEC-024) | US-034 | Yes | No |

DEF-001 (Major, US-024) stays out of scope — US-024 is Medium priority, not a Must item (DEC-012).

**SC-07 status: Not met. 15 Critical/Major defects on Must items have no written PO acceptance.**

## 6. Go / No-Go position

Carried forward from BV-001 §7.4 and TST-001 §8.3, unchanged in substance:

- **Go** is defined only for a controlled release to existing customers, conditional on A-02 and A-03 being confirmed or formally accepted as residual risk.
- **No-Go** for any general public launch until OOS-04 (real payment, address, order number, confirmation email) is delivered and R-01 (credentials shown on the login page) is resolved.

| Condition | Status |
|---|---|
| A-02, A-03 confirmed or accepted as residual risk | Still disagreeing between sources (Assumption Log: Accepted; Backlog OI-05: Open) |
| OOS-04 delivered | No — explicitly out of scope for MVP 1, deferred to Release 2 |
| R-01 resolved | No — DEF-021/R-01 accepted only for the controlled MVP 1, not resolved |
| SC-07 met | No — 15 unaccepted Critical/Major defects on Must items |

**AI recommendation (not a decision):** based on the evidence above, a **No-Go** for general public launch is consistent with BV-001's own conditions, and a **conditional Go** for a controlled release would require the Human_Owner to formally accept, in writing, each of the 15 defects listed in §5, plus resolve the A-02/A-03 disagreement between the Assumption Validation Log and the Backlog. Neither has happened yet as of this report.

| Field | Value |
|---|---|
| Decision (Go / No-Go / Conditional Go) | *(blank — Human_Owner to complete)* |
| Conditions, if Conditional Go | |
| Date | |
| Decided by | |

## 7. What's incomplete, stated plainly

So this report doesn't overstate readiness, everything left unfinished from the 7-day plan:

- TST-004 (Test Case Set): still Draft. Missing end-to-end journey cases for the 4 special users, the not-testable-AC table, the known-defect coverage table, the open-PO-questions list, and its own results record.
- TST-005 (Traceability Matrix): not started.
- The 30-point consistency pass across all test strategy documents: not started.
- Automated end-to-end journeys for problem_user, error_user, visual_user, performance_glitch_user (TC-E2E-02 to 05): not built; each was tested once by hand in Exploratory Session 01 only.
- DEF-008's documented scope (`cart-combinations.ts`, TST-004) still says 1 affected cart; automation found 6. Not yet reconciled.
- A-02/A-03 residual-risk status disagrees between the Assumption Validation Log and the Backlog (OI-05, still Open).

## 8. Recommendation summary

The automated core journey is solid and genuinely green (136/142, with the 6 failures fully understood and intentional). The gap between that and a real release decision is entirely in the parts of Day 3 that were deliberately paused for time, and in defect acceptances that are the Human_Owner's call, not something testing alone can close. This report surfaces that gap rather than hiding it, consistent with how defects and scope decisions have been handled throughout this project.
