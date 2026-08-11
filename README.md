# E2E with Multiple Agents — Playwright

An AI-powered end-to-end testing workflow that combines **Playwright, MCP, and multiple AI agents** to streamline the QA lifecycle from user story analysis to automated test execution and reporting.

## 🚀 Workflow

```text
User Story
    ↓
Test Planning
    ↓
Exploratory Testing
    ↓
Test Generation
    ↓
Test Execution & Healing
    ↓
Test Reporting
    ↓
Git Integration
```

## 🤖 AI Agent Workflow

The project uses specialized agents for different QA activities:

| Agent | Responsibility |
|---|---|
| **Test Planner** | Analyzes user stories and creates comprehensive test plans |
| **Exploratory Tester** | Explores the application using Playwright MCP |
| **Test Generator** | Creates Playwright automation from the test plan and exploration results |
| **Test Healer** | Analyzes and resolves automation failures |
| **Test Reporter** | Generates test execution and coverage reports |
| **Git Agent** | Manages test artifacts and repository changes |

## 🧪 Technology Stack

- **Playwright**
- **TypeScript**
- **Playwright MCP**
- **AI Agents**
- **Node.js**
- **Git / GitHub**

## 📁 Project Structure

```text
E2E-with-multiple-agents-playwright/
│
├── .github/
│
├── specs/
│   └── Test plans and specifications
│
├── tests/
│   └── Playwright automated tests
│
├── user-stories/
│   └── User stories and requirements
│
├── e2ePrompt.md
├── playwright.config.ts
├── package.json
├── package-lock.json
└── .gitignore
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/momoaftabi/E2E-with-multiple-agents-playwright.git
cd E2E-with-multiple-agents-playwright
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## ▶️ Run Tests

Run all Playwright tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test:

```bash
npx playwright test tests/example.spec.ts
```

View the HTML report:

```bash
npx playwright show-report
```

## 📝 End-to-End AI Workflow

The main workflow is defined in:

```text
e2ePrompt.md
```

The process starts with a user story:

```text
user-stories/
```

The AI agents then:

1. Read and analyze the requirements.
2. Create a comprehensive test plan.
3. Explore the application using Playwright MCP.
4. Generate Playwright automation scripts.
5. Execute the automated tests.
6. Analyze and heal failures.
7. Generate a test execution report.
8. Commit the resulting artifacts to Git.

## 🎯 Project Goal

The goal of this project is to demonstrate how **multiple AI agents can collaborate with Playwright MCP to automate the end-to-end QA workflow**, reducing repetitive testing effort while maintaining structured test planning, execution, reporting, and traceability.

## 📌 Key Benefits

- AI-assisted test planning
- Natural-language-driven QA workflow
- Real application exploration using Playwright MCP
- Automated Playwright test generation
- Automated failure analysis and healing
- Structured test reporting
- End-to-end QA lifecycle automation
- Reusable and scalable Playwright architecture
