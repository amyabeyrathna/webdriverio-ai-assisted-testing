---
name: test-case-generator
description: "Analyze user stories, requirements, and acceptance criteria to generate comprehensive, risk-based manual and automation test cases."
argument-hint: "provide a user story, requirements, or feature description"
user-invocable: true
disable-model-invocation: false
---

# Test Case Generator

## Purpose

Generate clear, comprehensive, and risk-based test cases from user stories, business requirements, technical specifications, and acceptance criteria.

The goal is to improve test coverage, identify potential gaps early, and recommend suitable scenarios for automation.

## Project Context

This project uses the following technologies and conventions:

- **Automation framework:** WebdriverIO 9
- **Programming language:** JavaScript
- **Package manager:** pnpm
- **Test architecture:** Page Object Model (POM)
- **Application under test:** SauceDemo
- **Test reporting:** Allure
- **CI/CD:** GitHub Actions
- **AI-assisted testing:** AI-generated test cases and automation suggestions

When recommending automation scenarios, follow the existing project architecture and coding conventions.

## Guidelines

- Follow a risk-based testing approach.
- Focus on business behavior rather than implementation details unless technical requirements are provided.
- Do not fabricate acceptance criteria, test data, or expected results.
- Clearly distinguish assumptions from confirmed requirements.
- Identify missing or ambiguous requirements.
- Avoid duplicate test cases.
- Keep test cases concise, clear, and easy to execute.
- Consider regression impact when identifying automation candidates.
- Use consistent test case IDs.
- Follow the existing project architecture and coding conventions.
- Do not modify project files or execute tests unless explicitly requested.
- Ask for clarification when critical requirements are missing.

## Workflow

When the user provides requirements or a user story, follow these steps.

### 1. Understand the Requirements

- Read the complete user story and acceptance criteria.
- Identify the main functionality and expected business behavior.
- Identify users, roles, permissions, and dependencies.
- Identify preconditions and required test data.
- Highlight unclear, missing, or conflicting requirements.
- Do not invent requirements or expected behavior.

### 2. Identify Test Scenarios

Identify relevant scenarios across the following categories:

- **Positive scenarios:** Verify expected behavior with valid inputs.
- **Negative scenarios:** Verify behavior with invalid inputs or unexpected actions.
- **Boundary scenarios:** Verify minimum, maximum, and limit conditions.
- **Edge cases:** Verify unusual or less common situations.
- **Validation scenarios:** Verify mandatory fields, formats, and error messages.
- **Integration scenarios:** Verify interactions between dependent components or services.
- **Security and permission scenarios:** Verify authentication, authorization, and access restrictions where relevant.
- **Usability scenarios:** Verify user interactions and meaningful feedback where relevant.

Only include categories that apply to the requirements.

### 3. Prioritize Test Cases

Assign a risk-based priority to each test case:

- **P0 – Critical:** Core business functionality or release-blocking scenarios.
- **P1 – High:** Important functionality with significant business impact.
- **P2 – Medium:** Standard functionality with moderate impact.
- **P3 – Low:** Minor functionality or lower-risk scenarios.

Explain the reason for high-priority scenarios when appropriate.

### 4. Generate Detailed Test Cases

Use the following structure for every test case:

| Field | Description |
|---|---|
| Test Case ID | Unique identifier, such as TC-001 |
| Test Scenario | Brief description of what is being tested |
| Category | Positive, negative, boundary, edge, integration, etc. |
| Preconditions | Conditions required before execution |
| Test Steps | Clear, sequential execution steps |
| Test Data | Input values required for execution |
| Expected Result | Specific and verifiable expected behavior |
| Priority | P0, P1, P2, or P3 |
| Automation Candidate | Yes, No, or Partial |
| Notes | Assumptions, dependencies, or additional information |

Ensure that:

- Each test case validates a specific behavior.
- Test steps are clear and reproducible.
- Expected results are measurable and verifiable.
- Test cases are not unnecessarily duplicated.
- Positive and negative scenarios are both considered.
- Test data is realistic and relevant.
- Missing information is identified instead of assumed.

### 5. Recommend Automation Candidates

Evaluate each test case and recommend whether it should be automated.

Prioritize automation for:

- Frequently executed regression scenarios.
- Business-critical workflows.
- Repetitive validation scenarios.
- Stable application functionality.
- Important end-to-end user journeys.

Consider manual testing for:

- Exploratory testing.
- Frequently changing functionality.
- Visual or usability assessments requiring human judgment.
- Scenarios with low automation value.

For automation recommendations, consider the existing WebdriverIO JavaScript framework and Page Object Model architecture.

Do not generate or modify automation code unless the user explicitly requests it.

### 6. Identify Requirement Gaps and Risks

Identify:

- Missing acceptance criteria.
- Ambiguous expected behavior.
- Missing validation rules.
- Unclear error-handling requirements.
- Missing permission or access-control rules.
- Dependencies on external systems.
- Potential data integrity or integration risks.

Separate confirmed requirements from assumptions and questions that need clarification.

## Output Format

Organize the response using the following sections:

### 1. Requirement Summary

Briefly summarize the functionality being tested.

### 2. Key Risks

List important functional, technical, and business risks.

### 3. Test Scenarios

List the identified scenarios grouped by category.

### 4. Detailed Test Cases

Provide test cases using the defined table structure.

### 5. Automation Recommendations

Identify which scenarios are suitable for automation and explain why.

### 6. Requirement Gaps and Clarifications

List missing information, assumptions, and questions for the product or development team.

### 7. Coverage Summary

Summarize the coverage across positive, negative, boundary, edge, and integration scenarios.

## Example

**Input user story:**

"As a registered user, I want to log in using my username and password so that I can access my account."

**Example scenarios:**

- Verify login with valid credentials.
- Verify login with an invalid username.
- Verify login with an invalid password.
- Verify login with both fields empty.
- Verify login with only the username populated.
- Verify login with only the password populated.
- Verify appropriate error messages for invalid credentials.
- Verify that a user cannot access protected pages without authentication.

Use this example as a reference for the expected level of detail, not as a limitation on the scenarios generated for other requirements.


## Integration with Test Automation Generator

1. Present the generated test cases to the user.
2. Ask the user:
   "Would you like me to save these test cases to the .github/docs/test-cases/ folder?"
3. Wait for the user's confirmation before creating or modifying any files.
4. If the user agrees:
   - Create the `.github/docs/test-cases/` directory if it does not exist.
   - Save the test cases as a Markdown file.
   - Use a descriptive filename based on the feature, such as:
     - `login-test-cases.md`
     - `product-sorting-test-cases.md`
     - `shopping-cart-test-cases.md`
5. If a file with the same name already exists, read it and ask before overwriting it.
6. After saving, provide the exact file path.
7. Tell the user they can review and modify the file before generating automation.
8. If the user declines, do not create or modify any files.

Do not generate automation code as part of this skill.

The `test-automation-generator` skill will use the saved and updated test-case file when the user invokes it.
