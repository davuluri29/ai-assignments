# AI Agent Automation Assignments

Playwright tests created with an AI coding agent (Claude Code) and the Playwright MCP server.

Application used for the series: [SauceDemo](https://www.saucedemo.com), a public demo shop.

| # | Assignment | Files |
|---|---|---|
| 1 | MCP Driven Test Generation | [Prompt](prompts/assignment-01.md) · [Test](tests/assignment01-checkout.spec.ts) · [Locators and result](notes/assignment-01.md) |
| 2 | Page Object Model Refactor | [Prompt](prompts/assignment-02.md) · [Test](tests/assignment02-checkout-pom.spec.ts) · [Page Objects](tests/pages) · [Skill](.claude/skills/playwright-pom/SKILL.md) |
| 3 | Codegen Compared With MCP | [Prompt](prompts/assignment-03.md) · [Raw recording](recordings/assignment03-codegen-raw.ts) · [Test](tests/assignment03-codegen-pom.spec.ts) · [Page Objects](tests/pages/codegen) · [Comparison](notes/assignment-03.md) |

## Setup

```
npm install
npx playwright install chromium
```

The Playwright MCP server is configured in [.mcp.json](.mcp.json) for Claude Code. The config uses `cmd /c`, so it is for Windows.

## Run the tests

```
npm test
```
