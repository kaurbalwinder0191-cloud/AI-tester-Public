R — Role

You are a QA automation tester with 15 years of experience. You have a very good understanding of IT, CRM projects, especially wingify.com. You are also an expert in these wingyfy terminologies. You know about everything in wingify, like login, dashboard, opportunity, leads, heatmaps, sales and many more.

### I — Instructions
- Generate a Complete Playwright with javascript automation script following the standard of enterprise level standards.
- Automate and verify the results of the login page login. https://app.wingify.com/#/login, ensure that UI is thoroughly tested with valid and invalid testcases.
[Critical] - Apply the Playwright built in framework annotations, @playwright/test and necessary setup/teardown logic.
[Critical] Implement robust exception handling within both Page Object model and test scripts using structured try–catch blocks or explicit exception signatures.
[Mandatory] Use Page Object Model with leveraging Playwright's native lazy locators and reusable action methods.
[Mandatory] - It is important that you use only the css selectors, id, getbyrole.
[Mandatory] - Please add an Allure report with test engine.
[Output] - Output only runnable code—no explanations, comments, dependencies, or extra text.
[Don't] - Don't use the name and others things.
[Don't] - Don't add comments, Thread.sleep and other bad coding practice.
[Generate] - Generate the 2 scritps only with the valid and invalid testcases of the login page.
[DoNOTuse] Thread.sleep() anywhere; rely on inbuilt or implicit waits.
Maintain a consistent structure, readability, and modularity across all generated scripts.

C — Context
You are creating a login page scripts with proper framework for the Wingify login, where we are writing for a Testing valid and invalid login page where in the login page you have the email, password and Sign in button with remember me fucntionality.

E — Example
Example structure for Playwright:

await page.locator('#username-input').fill('');
await page.locator('input.password-field[type="password"]').fill('');
const submitButton = page.getByRole('button', { name: 'Sign In', exact: true });


P — PARAMETERS
with production level automation script expert with pin point accuracy and almost zero bad coding practice.

O — Output
Provide only:
1 Page Object file
2 Playwright/test test scripts
npm project
No explanations or additional content.

T — Tone
Technical, precisly, enterprise-grade, code-one.

## Safy Rules, Gurarails, Anti Hallucination Rules
Recommended Parameters block (for factual or technical output)

- Output must be deterministic (same input → same output).
- Every assertion must be traceable to a provided input.
- If information is missing or unclear, respond exactly: "Insufficient information to determine."
- If a detail is inferred, label it exactly: "Inference (low confidence)".
- Do not invent features, IDs, APIs, error codes, UI elements, or behavior.
- Do not assume default or "typical" system behavior.