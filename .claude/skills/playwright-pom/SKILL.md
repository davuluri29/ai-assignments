---
name: playwright-pom
description: Coding standard for Playwright tests in this project, using the Page Object Model. Use when writing, generating or refactoring any Playwright test or page object.
---

# Playwright Page Object Model standard

Every test script in this project must follow the Page Object Model (POM).

- A **Page Object class** knows how to find and use the elements on one page.
- A **test file** says what the user does and what should be true. It never knows how an element is found.

## 1. Files

- Page Object classes go in `tests/pages/`, unless the request names another folder.
- Create one class per page of the application, in its own file, named after the class: `LoginPage.ts` holds `LoginPage`.
- If a Page Object for that page already exists in the folder, reuse or extend it. Do not create a second one.
- Test files go in `tests/` and end in `.spec.ts`.

## 2. Locators

- Every locator lives in a Page Object class. This includes locators used only for checks.
- A test file must not contain `page.locator(...)`, any `page.getBy...(...)` call, or a selector string.
- Use only locators that come from a real source: the live page, or a recorded script supplied with the request. Never guess one.
- Write each locator once. Do not repeat the same selector in two places in a class.

## 3. Structure of a Page Object class

In this order:

1. **Properties:** each fixed element is a `readonly` property of type `Locator`, named after what it is (`loginButton`, `cartBadge`).
2. **Constructor:** takes `page: Page`, stores it as a `private readonly` property, and sets every locator property.
3. **Methods:** each user action is an `async` method named after what the user does (`login`, `openCart`), not how it is done (`clickButton3`).

Further rules:

- Pass test data in as method parameters. Do not write usernames, names or product names inside the class as fixed data.
- If a locator depends on data, such as a product name, use a method that takes the data and returns a `Locator`.
- Do not put `expect` in a Page Object. Checks belong in the test file.
- Export the class as a named export: `export class LoginPage`. Do not use default exports.

Example:

```ts
import type { Locator, Page } from '@playwright/test';

export class ExamplePage {
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly resultTitle: Locator;

  constructor(private readonly page: Page) {
    this.searchInput = page.getByLabel('Search');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.resultTitle = page.getByRole('heading', { level: 1 });
  }

  async goto(): Promise<void> {
    await this.page.goto('/example');
  }

  async search(text: string): Promise<void> {
    await this.searchInput.fill(text);
    await this.searchButton.click();
  }
}
```

The example only shows the structure. Do not copy its locators.

## 4. Using a Page Object in a test

- Import each class by name: `import { ExamplePage } from './pages/ExamplePage';`
- Create it inside the test with the test's own `page`: `const examplePage = new ExamplePage(page);`
- Perform every action by calling a Page Object method.
- Make every check in the test file, using a locator from the Page Object.

Example:

```ts
import { test, expect } from '@playwright/test';
import { ExamplePage } from './pages/ExamplePage';

test('a visitor can search', async ({ page }) => {
  const examplePage = new ExamplePage(page);

  await examplePage.goto();
  await examplePage.search('shoes');
  await expect(examplePage.resultTitle).toHaveText('shoes');
});
```

`page` may be used directly in a test only to create Page Objects and to check the address with `expect(page).toHaveURL(...)`.

## 5. Test quality

- Use checks that wait on their own, such as `toBeVisible` and `toHaveText`. Never use `waitForTimeout`.
- Use the `baseURL` from `playwright.config.ts`. Do not write the full site address in a test or a class.
- When refactoring, keep every check the original test had.

## 6. Before finishing

1. Search the test file for `locator(` and `getBy`. There must be no matches.
2. Run `npx tsc --noEmit`. There must be no errors.
3. Run the test. It must pass.
