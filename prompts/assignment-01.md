Use the Playwright MCP server to run the manual test case below in a live browser, then generate a Playwright test from what you did.

Application: https://www.saucedemo.com
Login (public demo account shown on the site's login page): standard_user / secret_sauce

Manual test case: a customer can buy one product

1. Open the application.
2. Enter the username and password, and log in. Check that the Products page is shown.
3. Add "Sauce Labs Backpack" to the cart. Check that the cart shows 1 item.
4. Open the cart. Check that "Sauce Labs Backpack" is listed.
5. Start the checkout.
6. Enter first name "Test", last name "User" and postal code "12345", then continue.
7. On the overview page, check that "Sauce Labs Backpack" is listed, then finish the order.
8. Check that the order confirmation message "Thank you for your order!" is shown.

Rules:

- Run the steps one at a time through the Playwright MCP browser tools. After each step, look at the page before doing the next one.
- Do not write any test code until all 8 steps have passed in the live browser.
- Find every locator yourself from the live page. Do not guess locators or use ones you remember for this site.
- If a step does not behave as described, stop and tell me.

When all the steps have passed:

1. Show me a table of each step and the locator you found for it.
2. Create tests/assignment01-checkout.spec.ts in TypeScript with @playwright/test, using only those locators and including every check above. Use the baseURL from playwright.config.ts and do not use fixed waits.
3. Run it with: npx playwright test tests/assignment01-checkout.spec.ts
4. If it fails, inspect the live page again through MCP to fix it. Then show me the final result.
