# Playwright Junior Prep: Live Coding Lab (demo)

The free demo of the Live Coding Lab from the **Playwright Interview Prep: Junior & Mid QA** course.
This repository contains:

- the local **Sandbox App** with all 9 lab pages,
- **Task 1** (Day 2, resilient locators): the **exercise** file you edit and the reference **solution**,
- a **grader** that checks your code against the task rules.

Tasks 2 to 9 are part of the full course (see [What the full course adds](#what-the-full-course-adds)).
The free course demo, with the Day 2 lesson this task comes from:
https://assertioncraft.com/courses/playwright-interview-prep-junior/?utm_source=github&utm_campaign=junior-lab-demo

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

## Task 1: fix a brittle locator (Day 2)

- **Page:** `/shop-jr`, a small Computer Store with two products and two identical "Add to cart" buttons.
- **File you edit:** `tests/exercises/01-first-locator-refactor.spec.ts`

The starter test is green on purpose. It clicks the second card by its position
(`article:nth-child(2) button`), waits with `waitForTimeout` and reads the cart badge by hand.
It works today and breaks as soon as the product order or the timing changes. Rewrite it so that it:

1. finds the product card with `getByRole('article').filter({ hasText: 'Mechanical Keyboard' })`
   and clicks the Add to cart button inside that card,
2. has no `page.waitForTimeout(...)` calls,
3. checks the counter with `await expect(page.getByTestId('cart-count')).toHaveText('1')`.

Check your work:

```bash
npm run lab:grade        # static check: the starter file passes 0 of 4 rules
npm run lab:exercises    # runs your file against the Sandbox App
```

When the grader shows `4/4 rules passed` and the test is still green, compare your code with
`tests/solutions/01-first-locator-refactor.spec.ts`.

## Commands

| Command | What it does |
|---|---|
| `npm run lab:app` | Starts the Sandbox App at http://127.0.0.1:4173 (open it to explore the pages). |
| `npm run lab:exercises` | Runs your exercise file (`tests/exercises/`) against the Sandbox App. |
| `npm run lab:solutions` | Runs the reference solution (`tests/solutions/`). |
| `npm run lab:ui` | Opens Playwright UI Mode for the exercises. |
| `npm run lab:grade` | Static check of your exercise file against the task rules. Add `-- --run` to also run Playwright. |
| `npm run lab:grade:solutions` | The same check for the reference solution. |

The Playwright commands start the Sandbox App automatically (`webServer` in `playwright.config.ts`),
so you do not need to run `lab:app` first. To run one file, add its name, for example:

```bash
npm run lab:exercises -- 01-first-locator-refactor
```

## What the full course adds

The Sandbox App already serves the pages for all 9 tasks, so you can open and explore them.
The exercise files, solutions and grader rules for tasks 2 to 9 come with the full course:

| # | Task | Page | Day |
|---|---|---|---|
| 2 | Inputs, a select and a checkbox | `/register-form` | 3 |
| 3 | Search box and a table with rows | `/users-list` | 3 |
| 4 | Web-first assertions vs `isVisible()` | `/async-banner` | 4 |
| 5 | Mocking an empty list with `page.route` | `/tasks-board` | 6 |
| 6 | REST API tests and UI verification | `/api/books`, `/books` | 7 |
| 7 | Saving the session with `storageState` | `/jr-login`, `/jr-dashboard` | 8 |
| 8 | Refactoring to a Page Object Model | `/contact-page` | 9 |
| 9 | Handling a popup window with `Promise.all` | `/docs-portal`, `/terms-popup` | 10 |

## Structure

```
lab/server.ts                  Sandbox App (Express, port 4173)
tests/exercises/               The file you edit (Task 1)
tests/solutions/               Reference solution (Task 1)
scripts/run-lab.ts             Runs exercises or solutions
scripts/grade-lab.ts           Grader (uses content/codingChallenges.ts and src/data/labTasks.ts)
playwright.config.ts           Playwright config for the lab (same as playwright.lab.config.ts)
```

## Troubleshooting

- **Port 4173 is busy:** stop the other process, or close a previous `npm run lab:app`.
- **`browserType.launch: Executable doesn't exist`:** run `npx playwright install chromium`.
