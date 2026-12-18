# Playwright Junior Prep – Live Coding Lab

This package contains the Live Coding Lab from the course: a local **Sandbox App**, the
**exercise** files you edit, the reference **solutions**, a **grader** that checks your code
and a ready **GitHub Actions** workflow (`.github/workflows/lab-ci.yml`, used on Day 13).

## Requirements

- **Node.js 22, 24 or 26** (the versions Playwright 1.65 supports; it no longer tests on Node.js 20).
- npm (installed with Node.js)

## Setup

```bash
npm install
npx playwright install chromium
# Linux only, if the browser is missing system libraries:
npx playwright install chromium --with-deps
```

## Commands

| Command | What it does |
|---|---|
| `npm run lab:app` | Starts the Sandbox App at http://127.0.0.1:4173 (open it to explore the pages). |
| `npm run lab:exercises` | Runs your exercise files (`tests/exercises/`) against the Sandbox App. |
| `npm run lab:solutions` | Runs the reference solutions (`tests/solutions/`). |
| `npm run lab:ui` | Opens Playwright UI Mode for the exercises. |
| `npm run lab:grade` | Static check of your exercise files against the task rules. Add `-- --run` to also run Playwright. |
| `npm run lab:grade:solutions` | The same check for the reference solutions. |

The Playwright commands start the Sandbox App automatically (`webServer` in `playwright.config.ts`),
so you do not need to run `lab:app` first. To run a single task, add its file name, for example:

```bash
npm run lab:exercises -- 05-network-mock-empty
```

## Tasks

1. `01-first-locator-refactor.spec.ts` — `/shop-jr`
2. `02-form-checkbox-select.spec.ts` — `/register-form`
3. `03-table-search-filter.spec.ts` — `/users-list`
4. `04-web-first-assertions.spec.ts` — `/async-banner`
5. `05-network-mock-empty.spec.ts` — `/tasks-board`
6. `06-api-request-crud.spec.ts` — `/api/books` & `/books`
7. `07-login-storage-state.spec.ts` — `/jr-login` & `/jr-dashboard`
8. `08-basic-pom.spec.ts` — `/contact-page`
9. `09-popup-promise-all.spec.ts` — `/docs-portal` & `/terms-popup`

## Structure

```
lab/server.ts                  Sandbox App (Express, port 4173)
tests/exercises/               Files you edit – one per task
tests/solutions/               Reference solutions
scripts/run-lab.ts             Runs exercises or solutions
scripts/grade-lab.ts           Grader (uses content/codingChallenges.ts and src/data/labTasks.ts)
playwright.config.ts           Playwright config for the lab (same as playwright.lab.config.ts)
.github/workflows/lab-ci.yml   GitHub Actions workflow that runs the lab in CI
```

## Troubleshooting

- **Port 4173 is busy:** stop the other process, or close a previous `npm run lab:app`.
- **`browserType.launch: Executable doesn't exist`:** run `npx playwright install chromium`.
