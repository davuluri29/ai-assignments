Read the skill file .claude/skills/playwright-pom/SKILL.md and follow it, unchanged, for all the code you write.

Refactor the Playwright codegen recording in recordings/assignment03-codegen-raw.ts to the standard in the skill file. Do not edit the recording.

Save the test as tests/assignment03-codegen-pom.spec.ts. Put its Page Object classes in tests/pages/codegen/, so that the locators codegen recorded can be compared with the Assignment 2 classes in tests/pages/.

Use the recorded locators. Remove recorded actions that the test does not need. The recording has no checks, so add every check from the manual test case in prompts/assignment-01.md, and take any locator the recording does not have from the live page.

Run the new test and report each check in the skill file's "Before finishing" section. Then write a short comparison with the MCP approach in notes/assignment-03.md, covering locator quality, agent effort and manual clean-up.
