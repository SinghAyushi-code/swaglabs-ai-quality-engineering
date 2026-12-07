# Swag Labs: AI-Assisted Quality Engineering

A 7-day portfolio project showing how a QA / SDET Lead can use an AI assistant ([Kiro](https://kiro.dev)) across the whole software lifecycle: requirements, test strategy, test automation, CI/CD and release readiness — and how the AI's work was checked and governed at every step.

The system under test is [SauceDemo](https://www.saucedemo.com), a public demo shop owned by Sauce Labs. It is treated here as the "Swag Labs" store that we own, so behaviour a practice site would call intended (e.g. `problem_user`'s broken images) counts as a defect for us. This project is not affiliated with Sauce Labs.

## Progress

| Day | Phase | Status |
|---|---|---|
| 1 | Requirements and early exploratory testing | ✅ Done |
| 2 | Repository setup and AI guardrails (Kiro steering) | ✅ Done |
| 3 | Test strategy and test design | ✅ Core approved (v1.0); test case set (TST-004) left in Draft by a time-boxed decision — see [Where to look](#where-to-look) |
| 4 | Playwright + TypeScript automation framework | ✅ Core user journey automated (scope decision, Option B) |
| 5 | Agent hooks and extended test coverage | ✅ Done |
| 6 | CI/CD pipeline and defect tracking (GitHub Actions, Jira) | ✅ Done |
| 7 | Release readiness report | ✅ Done |

## Findings so far

- **35 user stories** in 5 areas (login, catalogue, cart, checkout, order confirmation), reverse-engineered by AI and reviewed by a human acting as QA Lead and Product Owner.
- **22 defects** found through exploratory testing and automation (6 rated Critical, 10 Major, 6 Minor), all tracked as issues in a personal Jira project. Examples: the checkout overview page can be opened directly without ever submitting checkout details (DEF-022, Critical); a different user on the same browser inherits the previous user's cart after logout (DEF-006, Major).
- **142 automated Playwright tests** covering the core user journey (login, access control, products, cart, checkout, order confirmation) plus a 63-row data-driven check of cart arithmetic. **136 pass, 6 fail on purpose** — the 6 failures are a confirmed pricing-display defect (DEF-008, floating-point item totals) left failing deliberately rather than quietly edited to pass, because the underlying test case document hasn't had its formal review yet.
- **28 AI Usage Log entries**, recording where the AI was right, where it was corrected, and where its own way of working caused a problem (including one instance of a work credential being briefly exposed in chat and immediately rotated).
- Runs automatically in **GitHub Actions** on every push, with the same honest result as local runs.

The exploratory testing was carried out by Kiro driving a real browser (Playwright MCP). The decisions were made by a human: what counted as a defect, the severities, the priorities and the requirement changes.

## Tech stack

- **Automation:** Playwright Test + TypeScript, page object model, fixtures for auth and test data.
- **CI/CD:** GitHub Actions, running the full suite on every push with credentials from GitHub Secrets.
- **Defect tracking:** Jira (personal instance), one issue per defect, linked to its source story.
- **AI tooling:** Kiro (specs, steering rules, agent hooks, MCP integrations for GitHub, Jira and Playwright).

## Running the tests locally

```bash
cd tests
npm ci
npx playwright install chromium
cp .env.example .env   # fill in real values; never commit .env
npx playwright test
```

See `tests/.env.example` for the required environment variables (test usernames and the shared SauceDemo password — public information, but still read from environment variables rather than hardcoded).

## Where to look

| What | File |
|---|---|
| Project goal | [docs/project-charter.md](docs/project-charter.md) |
| User stories | [docs/01-requirements/Product-Backlog.md](docs/01-requirements/Product-Backlog.md) |
| Exploratory testing results and defects | [docs/01-requirements/Exploratory-Session-01.md](docs/01-requirements/Exploratory-Session-01.md) |
| QA review of the requirements | [docs/01-requirements/Product-Backlog-QA-Review.md](docs/01-requirements/Product-Backlog-QA-Review.md) |
| Test strategy, DoR/DoD, test-user matrix | [docs/02-test-strategy/](docs/02-test-strategy/), [docs/03-test-design/](docs/03-test-design/) |
| Automated tests | [tests/specs/](tests/specs/) |
| CI pipeline | [.github/workflows/playwright.yml](.github/workflows/playwright.yml) |
| Release readiness report | [docs/04-release/Release-Readiness-Report.md](docs/04-release/Release-Readiness-Report.md) |
| How the AI was checked | [docs/00-ai-governance/AI-Usage-Log.md](docs/00-ai-governance/AI-Usage-Log.md) |
| Standing rules for the AI | [.kiro/steering/](.kiro/steering/) |

## Author

Ayushi Singh
