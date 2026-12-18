import { CodingChallenge } from '../types';

// Demo edition: only the labs of the demo days.
export const CODING_CHALLENGES: CodingChallenge[] = [
{
  "id": "challenge-jr-locators",
  "title": "Task 1 (Day 2): Fixing a brittle CSS selector and waitForTimeout",
  "category": "Resilient Locators",
  "level": "Junior",
  "sprintDay": 2,
  "sprintDayTitle": "Day 2: User-Facing Locators",
  "estimatedTimeMinutes": 10,
  "description": "You have a simple test of the `/shop-jr` store that uses the brittle positional selector `nth-child(2)`, `page.waitForTimeout(2000)` and manually reading `textContent()`. Rewrite it to use `getByRole(\"article\").filter({ hasText: \"Mechanical Keyboard\" })` and the `toHaveText(\"1\")` assertion.",
  "interviewContext": "An absolute classic in Junior interviews: the interviewer wants to see whether you can get rid of sleeps and selectors that depend on the HTML layout.",
  "requirements": [
    "Remove the CSS selector `div.card:nth-child(2) > button` and replace it with `getByRole(\"article\").filter({ hasText: \"Mechanical Keyboard\" })`.",
    "Remove all `page.waitForTimeout(...)` calls.",
    "Check the cart counter with `await expect(page.getByTestId(\"cart-count\")).toHaveText(\"1\")`."
  ],
  "starterCode": "import { test, expect } from '@playwright/test';\n\n// TASK: Fix the brittle CSS selector, remove waitForTimeout and use a web-first assertion\ntest('adds the Mechanical Keyboard to the cart', async ({ page }) => {\n  await page.goto('/shop-jr');\n  await page.waitForTimeout(1500);\n\n  await page.locator('article:nth-child(2) button').click();\n  await page.waitForTimeout(1500);\n\n  const badge = await page.locator('#cart-count').textContent();\n  expect(badge?.trim()).toBe('1');\n});",
  "solutionCode": "import { test, expect } from '@playwright/test';\n\ntest('adds the Mechanical Keyboard to the cart', async ({ page }) => {\n  await page.goto('/shop-jr');\n\n  const productCard = page\n    .getByRole('article')\n    .filter({ hasText: 'Mechanical Keyboard' });\n\n  await productCard.getByRole('button', { name: 'Add to cart' }).click();\n\n  await expect(page.getByTestId('cart-count')).toHaveText('1');\n});",
  "solutionExplanation": "Why this code is better:\n1. `.filter({ hasText: \"Mechanical Keyboard\" })` works even when the order of products in the store changes.\n2. Removing the artificial `waitForTimeout(3000)` from this exercise saves those 3 seconds and removes guessing the response time.\n3. `await expect(...).toHaveText(\"1\")` automatically retries the check until the counter updates in the DOM.",
  "validationRules": [
    { id: "no-nth-child", label: "No positional nth-child / nth() selector", check: code=>({passed:!code.includes("nth-child")&&!/\.nth\s*\(/.test(code),feedback:'Remove the `nth-child` selector and use `.filter({ hasText: "Mechanical Keyboard" })`.'}) },
    { id: "no-wait-timeout", label: "No `waitForTimeout` calls", check: code=>{const clean=code.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g,"");return{passed:!/waitForTimeout\s*\(/.test(clean),feedback:"Remove all `page.waitForTimeout(...)` calls."}} },
    { id: "has-filter-role", label: "Using `getByRole(\"article\").filter({ hasText })`", check: code=>({passed:/getByRole\s*\(\s*['"]article['"]\s*\)\s*\.filter/i.test(code),feedback:'Find the card with `page.getByRole("article").filter({ hasText: "Mechanical Keyboard" })`.'}) },
    { id: "has-to-have-text", label: "The web-first assertion `toHaveText(\"1\")`", check: code=>({passed:/expect\s*\([\s\S]*?\)\.toHaveText\s*\(\s*['"]1['"]\s*\)/.test(code),feedback:'Replace the manual `textContent()` with the assertion `await expect(page.getByTestId("cart-count")).toHaveText("1")`.'}) }
  ]
}
];
