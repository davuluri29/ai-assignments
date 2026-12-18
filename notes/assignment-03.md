# Assignment 3: codegen compared with MCP

**Test case:** the same as Assignments 1 and 2, a customer can buy one product on SauceDemo.

The flow was recorded by hand with Playwright codegen, saved unedited as [the raw recording](../recordings/assignment03-codegen-raw.ts), and refactored by the agent from [the prompt](../prompts/assignment-03.md) using the Assignment 2 [skill file](../.claude/skills/playwright-pom/SKILL.md), unchanged.

Command used:

```
npx playwright codegen --target=playwright-test --output=recordings/assignment03-codegen-raw.ts https://www.saucedemo.com
```

## Summary

| | MCP (Assignments 1 and 2) | Codegen (Assignment 3) |
|---|---|---|
| Who drove the browser | The agent | A person |
| Locator quality | Good. The agent could choose between `data-test` and role and name | Good. All 12 were `data-test` |
| Locators missing | None | 3, all needed only for checks |
| Checks captured | All of them | None |
| Agent effort | High: 26 browser tool calls in the Assignment 2 run | Low: no browser tool calls |
| Human effort | Write the manual steps | Record the flow, twice |
| Clean-up | None to the Assignment 1 test | 6 of 18 recorded actions removed, every check added |

## Locator quality

- Codegen recorded 12 different locators. All were `data-test` attributes, which are unique and do not depend on styling. All 12 work in the final test.
- One was tied to a single product: `add-to-cart-sauce-labs-backpack`. It became a method that takes the product name.
- The recording had no locator for the cart badge, the product name in the cart, or the confirmation message. These came from the live page, inspected through MCP during Assignment 2.
- With MCP the agent saw the whole page, including roles and names. Assignment 2 uses these for form fields and most buttons, and `data-test` where the name is not stable (the cart link changes from "Cart, empty" to "Cart, 1 items").

## Agent effort

- **MCP:** the agent ran each step and inspected the page after it. This is slower and reads much more page content, but it also proves each step works before any code is written.
- **Codegen:** the agent only read a 22-line file. The work moved to the person recording.

## Manual clean-up

- **Removed:** 4 clicks on fields before typing, 1 Tab key press, and 1 click on the "Products" title that was meant to be a check.
- **Added:** every check in the manual test case, plus the two address checks from Assignment 1.
- **Corrected:** the last name was recorded as `user`. The test uses `User`, as in the manual test case. The full site address was replaced by `baseURL`.
- **Recorded twice:** the first recording bought the wrong product, so it was replaced.

## Conclusion

Codegen is quicker for capturing actions and gives reliable locators on a site with `data-test` attributes. MCP needs more agent work but produced a complete test, checks included. For this flow, codegen alone would have given a script that clicks through the shop without checking anything.

## Result

The refactored test passed on its first run. The tests from Assignments 1 and 2 passed in the same run.
