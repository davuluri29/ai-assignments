# Assignment 1: MCP Driven Test Generation

**Test case:** a customer can buy one product on SauceDemo.

The agent was given the manual steps in [the prompt](../prompts/assignment-01.md), with no locators. It ran them one at a time in a live browser through the Playwright MCP server, and wrote [the test](../tests/assignment01-checkout.spec.ts) only after all 8 steps had passed.

## Locators the agent found

| Step | Action or check | Locator |
|---|---|---|
| 1 | Open the application | None (`page.goto('/')`) |
| 2 | Enter username | `[data-test="username"]` |
| 2 | Enter password | `[data-test="password"]` |
| 2 | Log in | `[data-test="login-button"]` |
| 2 | Check "Products" is shown | `[data-test="title"]` |
| 3 | Add the backpack to the cart | `[data-test="add-to-cart-sauce-labs-backpack"]` |
| 3 | Check the cart shows 1 | `[data-test="shopping-cart-badge"]` |
| 4 | Open the cart | `[data-test="shopping-cart-link"]` |
| 4 | Check the backpack is listed | `[data-test="inventory-item-name"]` |
| 5 | Start the checkout | `[data-test="checkout"]` |
| 6 | Enter first name | `[data-test="firstName"]` |
| 6 | Enter last name | `[data-test="lastName"]` |
| 6 | Enter postal code | `[data-test="postalCode"]` |
| 6 | Continue | `[data-test="continue"]` |
| 7 | Check the backpack is on the overview | `[data-test="inventory-item-name"]` |
| 7 | Finish the order | `[data-test="finish"]` |
| 8 | Check "Thank you for your order!" | `getByRole('heading', { name: 'Thank you for your order!' })` |

The agent also added two URL checks, for the cart and overview pages.

## Result

The generated test passed on its first run, with no fixes. It then passed 3 out of 3 repeat runs.
