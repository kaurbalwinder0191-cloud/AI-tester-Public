# Functional Test Plan: VWO Login Module

| Field | Value |
|---|---|
| **Test Plan ID** | TP-VWO-LOGIN-001 |
| **Title** | Functional Test Plan for the VWO Login Module |
| **Application URL** | https://app.vwo.com/ |
| **Version** | 1.0 (Draft) |
| **Prepared by** | QA Engineer |
| **Date** | _[Add date]_ |

> **Note:** This plan is based only on the four approved requirements below. Anything not covered by them is marked as a **Recommendation** or listed under **Open Questions**.

### Approved Requirements (Baseline)

| Req ID | Requirement |
|---|---|
| REQ-01 | Registered users can log in with valid credentials. |
| REQ-02 | Invalid credentials must not grant access. |
| REQ-03 | Email and password are mandatory. |
| REQ-04 | Successful login opens the authenticated dashboard. |

---

## 1. Objective

Check that the VWO login module works as the approved requirements describe:

- Registered users with valid credentials can log in (REQ-01).
- Invalid credentials never grant access (REQ-02).
- The system enforces that email and password are mandatory (REQ-03).
- A successful login takes the user to the authenticated dashboard (REQ-04).

---

## 2. Scope

### 2.1 In Scope (Inclusions)

| # | Area | Linked Req |
|---|---|---|
| 1 | Login with a valid registered email and password | REQ-01 |
| 2 | Login attempts with an invalid email, an invalid password, or both | REQ-02 |
| 3 | Login with an unregistered email | REQ-02 |
| 4 | Login with an empty email, an empty password, or both empty | REQ-03 |
| 5 | Redirect to the authenticated dashboard after successful login | REQ-04 |
| 6 | Confirm that the dashboard can't be reached without logging in | REQ-02, REQ-04 |
| 7 | Error or validation messages shown for failed attempts (presence only, since the exact wording isn't specified) | REQ-02, REQ-03 |

### 2.2 Out of Scope

| # | Area | Reason |
|---|---|---|
| 1 | Forgot / reset password | Not in the approved requirements |
| 2 | Sign up / registration | Not in the approved requirements |
| 3 | SSO, Google, or other third-party login | Not in the approved requirements |
| 4 | Two-factor authentication (2FA) | Not in the approved requirements |
| 5 | Account lockout after repeated failures | Not specified (see Open Questions) |
| 6 | "Remember me" and session timeout behavior | Not specified |
| 7 | Performance, load, and security / penetration testing | Non-functional; needs a separate plan |
| 8 | Dashboard features beyond confirming it loads | Separate module |

---

## 3. Test Environments

| Item | Details |
|---|---|
| **Environment** | QA / Staging (recommended); production only for smoke checks if approved |
| **URL** | https://app.vwo.com/ (or the staging equivalent) |
| **Operating systems** | Windows 11, macOS (latest) |
| **Browsers** | Chrome (latest), Firefox (latest), Edge (latest), Safari (latest, macOS) |
| **Devices** | Desktop (primary); mobile browser (Recommendation: one round on Android Chrome / iOS Safari) |
| **Network** | Stable internet connection |

---

## 4. Test Data

| Data ID | Email | Password | Purpose |
|---|---|---|---|
| TD-01 | Valid registered email | Correct password | Positive login |
| TD-02 | Valid registered email | Wrong password | Invalid password |
| TD-03 | Unregistered email (e.g. `notregistered@test.com`) | Any password | Unknown user |
| TD-04 | Badly formatted email (e.g. `user@`, `user.com`) | Any password | Invalid email format |
| TD-05 | Empty | Correct password | Missing email |
| TD-06 | Valid registered email | Empty | Missing password |
| TD-07 | Empty | Empty | Both fields missing |
| TD-08 | Spaces only (`"   "`) | Spaces only (`"   "`) | Whitespace treated as empty |
| TD-09 | Valid email in different letter case (e.g. `USER@Test.com`) | Correct password | Email case handling |
| TD-10 | Valid registered email | Correct password in the wrong case | Password case sensitivity |

> Test accounts should be created by QA or the admin team before testing starts. Don't use real customer accounts.

---

## 5. Test Strategy / Test Approach

| Aspect | Approach |
|---|---|
| **Test type** | Functional black-box testing |
| **Techniques** | Equivalence partitioning (valid / invalid / empty inputs), boundary checks where the requirements support them, error guessing |
| **Test levels** | System testing; smoke test on each new build |
| **Execution** | Manual first. Automate the stable positive and negative cases with Playwright (Recommendation) |
| **Regression** | Re-run all login cases after any fix or change to the login module |
| **Traceability** | Every test scenario maps to a Req ID (see Section 6) |

---

## 6. Test Scenarios

### 6.1 Positive Scenarios

| TS ID | Scenario | Test Data | Expected Result | Req |
|---|---|---|---|---|
| TS-01 | Log in with a valid email and password | TD-01 | Login succeeds | REQ-01 |
| TS-02 | After a successful login, the user lands on the dashboard | TD-01 | Authenticated dashboard is shown | REQ-04 |
| TS-03 | Log in by pressing the Enter key instead of clicking the button | TD-01 | Login succeeds and the dashboard opens | REQ-01, REQ-04 |
| TS-04 | Log in with the email in a different letter case | TD-09 | _To confirm:_ expected to succeed (emails are usually case-insensitive) | REQ-01 |

### 6.2 Negative Scenarios

| TS ID | Scenario | Test Data | Expected Result | Req |
|---|---|---|---|---|
| TS-05 | Valid email + wrong password | TD-02 | Access denied; error message shown; user stays on the login page | REQ-02 |
| TS-06 | Unregistered email | TD-03 | Access denied; error message shown | REQ-02 |
| TS-07 | Badly formatted email | TD-04 | Validation error or access denied | REQ-02 |
| TS-08 | Correct password in the wrong case | TD-10 | Access denied (password is case-sensitive) | REQ-02 |
| TS-09 | Open the dashboard URL directly without logging in | None | User is redirected to the login page; dashboard isn't shown | REQ-02, REQ-04 |
| TS-10 | Press the browser Back button after a failed login | TD-02 | No access to the dashboard | REQ-02 |

### 6.3 Mandatory Field (Empty) Scenarios

| TS ID | Scenario | Test Data | Expected Result | Req |
|---|---|---|---|---|
| TS-11 | Email empty, password filled | TD-05 | Login blocked; "email required" message shown | REQ-03 |
| TS-12 | Email filled, password empty | TD-06 | Login blocked; "password required" message shown | REQ-03 |
| TS-13 | Both fields empty | TD-07 | Login blocked; required messages shown for both fields | REQ-03 |

### 6.4 Boundary / Edge Scenarios

> The requirements don't define field lengths or character rules, so these are limited to what the requirements support. Length-based boundary tests are listed under Open Questions.

| TS ID | Scenario | Test Data | Expected Result | Req |
|---|---|---|---|---|
| TS-14 | Only spaces in both fields | TD-08 | Treated as empty; login blocked | REQ-03 |
| TS-15 | Valid email with spaces before or after it | `" user@test.com "` + correct password | _To confirm:_ spaces are trimmed and login succeeds, **or** a validation error is shown. Access must never be granted to the wrong account. | REQ-01, REQ-02 |
| TS-16 | Single-character email and password | `a` / `a` | Access denied or validation error | REQ-02 |

---

## 7. Defect Reporting Procedure

| Step | Details |
|---|---|
| **Tool** | JIRA (or the team's defect tracker) |
| **Report contents** | Title, steps to reproduce, test data, expected vs. actual result, browser/OS, screenshot or video, linked TS ID and Req ID |
| **Severity levels** | Critical / High / Medium / Low |
| **Priority levels** | P1 / P2 / P3 / P4 |
| **Workflow** | New → Assigned → In Progress → Fixed → Retest → Closed (or Reopened) |
| **Point of contact** | _[Dev lead / QA lead names]_ |

**Severity guide (Recommendation):**

| Severity | Example in the login module |
|---|---|
| Critical | Invalid credentials grant access; valid users can't log in at all |
| High | Dashboard reachable without logging in; mandatory-field check missing |
| Medium | Wrong or missing error message |
| Low | Cosmetic or alignment issue on the login page |

---

## 8. Test Schedule

| Activity | Duration (Recommendation) | Owner |
|---|---|---|
| Requirement review and test plan sign-off | 1 day | QA |
| Test scenario and test case design | 1 day | QA |
| Test data and environment setup | 0.5 day | QA / DevOps |
| Test execution (round 1) | 1 day | QA |
| Defect retesting and regression | 1 day | QA |
| Test summary report | 0.5 day | QA |
| **Total** | **About 5 working days** | |

_Adjust dates to fit the release plan._

---

## 9. Test Deliverables

| Deliverable | When |
|---|---|
| Test Plan (this document) | Before testing |
| Test Scenarios and Test Cases | Before execution |
| Test Data sheet | Before execution |
| Requirement Traceability Matrix (RTM) | Before and after execution |
| Defect Reports | During execution |
| Test Execution Report | After each round |
| Test Summary / Closure Report | At the end |
| Playwright automation scripts (Recommendation) | After manual testing is stable |

---

## 10. Entry and Exit Criteria

> All criteria below are **Recommendations** and should be confirmed with the team.

### 10.1 Test Planning / Design

| Entry Criteria | Exit Criteria |
|---|---|
| Approved requirements (REQ-01 to REQ-04) are available | Test plan reviewed and approved |
| Access to the application or design is confirmed | Test scenarios cover all four requirements (RTM complete) |

### 10.2 Test Execution

| Entry Criteria | Exit Criteria |
|---|---|
| Test plan and test cases are approved | 100% of planned test cases executed |
| Test environment is up and the login page is reachable | 100% of Critical and High test cases passed |
| Test accounts and test data are ready | No open Critical or High defects |
| Build passes a basic smoke test (login page loads) | Medium and Low defects reviewed and accepted, or deferred with sign-off |

### 10.3 Test Closure

| Entry Criteria | Exit Criteria |
|---|---|
| Test execution is complete | Test summary report is shared and signed off |
| All defects are fixed, deferred, or accepted | Test artifacts are stored in the shared location |
| Final regression round is done | Lessons learned are recorded |

---

## 11. Tools

| Purpose | Tool |
|---|---|
| Test case management | Excel / Google Sheets / TestRail (team choice) |
| Defect tracking | JIRA |
| Automation (Recommendation) | Playwright (JavaScript) |
| Screenshots / screen recording | Browser tools, Snipping Tool, Loom |
| Browser dev tools | Chrome DevTools (to check network calls and redirects) |
| Communication | Slack / Microsoft Teams / Email |

---

## 12. Risks and Mitigations

| # | Risk | Impact | Mitigation |
|---|---|---|---|
| R1 | Requirements are minimal (no rules for field length, lockout, or error text) | Gaps in coverage; disagreements over expected results | Raise the Open Questions below; get answers before execution |
| R2 | Test accounts aren't available or get locked | Testing is blocked | Prepare several test accounts in advance |
| R3 | Testing on the live site (app.vwo.com) may trigger bot protection, CAPTCHA, or rate limits | Unexpected failures; blocked IP | Use a staging environment; agree on test limits with the dev team |
| R4 | Unstable test environment | Delays and false failures | Run a smoke check before each session; keep an environment contact |
| R5 | Tight timeline | Incomplete coverage | Test Critical and High scenarios first (risk-based order) |
| R6 | Frequent UI changes break automation | Automation maintenance effort | Use stable locators (`data-testid`, roles); automate only after the UI is stable |

---

## 13. Open Questions

| # | Question | Why It Matters |
|---|---|---|
| Q1 | What are the minimum and maximum lengths for email and password? | Needed for proper boundary value tests |
| Q2 | Is there an account lockout after a number of failed attempts? | Affects negative testing and the risk of test accounts getting locked |
| Q3 | What exact error messages should appear for invalid credentials and empty fields? | Needed to write exact expected results |
| Q4 | Should the error message be generic (e.g. "Invalid email or password") so it doesn't reveal whether the email is registered? | Security best practice; affects TS-05 and TS-06 |
| Q5 | Are spaces before or after the email trimmed? | Expected result for TS-15 |
| Q6 | Is the email case-insensitive? | Expected result for TS-04 |
| Q7 | Is a CAPTCHA shown after failed attempts? | May block both manual and automated testing |
| Q8 | Is a staging environment available, or must testing run on production? | Affects R3 and the test data plan |
| Q9 | Which browsers and devices are officially supported? | Final browser matrix |

---

## 14. Approvals

| Role | Name | Signature | Date |
|---|---|---|---|
| QA Lead | | | |
| Development Lead | | | |
| Product Owner | | | |
| Project Manager | | | |
