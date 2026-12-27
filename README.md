# Task Management - Playwright Practice Project

A small local website and Playwright TypeScript automation project. It is designed for practising Git, GitHub, GitHub Actions, `.gitignore`, and repository secrets without using a company application.

## Project structure

```text
Task-Management-Playwright-Practice/
├── .github/workflows/playwright.yml
├── app/
│   ├── public/index.html
│   └── server.js
├── locators/
│   ├── login.locators.ts
│   └── tasks.locators.ts
├── pages/
│   ├── loginpage.ts
│   └── taskspage.ts
├── test-data/
│   ├── login.data.ts
│   └── tasks.data.ts
├── tests/tasks.spec.ts
├── .env.example
├── .gitignore
├── package.json
└── playwright.config.ts
```

## 1. Install dependencies

```cmd
npm install
npx playwright install chromium
```

## 2. Create your local environment file

In Windows Command Prompt:

```cmd
copy .env.example .env
```

The example file contains dummy practice credentials. Do not put real credentials in this project.

## 3. Run the website

Open Command Prompt in the project folder:

```cmd
npm start
```

Open `http://127.0.0.1:3000` in your browser. Keep this terminal open while checking the website manually. Playwright can also start the website automatically through `webServer` in the config.

## 4. Run the Playwright tests

Open a second Command Prompt in the project folder:

```cmd
npx playwright test tests/tasks.spec.ts --project=chromium --workers=1 --headed
```

For headless execution:

```cmd
npx playwright test tests/tasks.spec.ts --project=chromium --workers=1
```

## 5. Practise GitHub repository secrets

The workflow expects these **repository secrets**:

- `PRACTICE_USERNAME`
- `PRACTICE_PASSWORD`

Use the same dummy values from `.env.example` when creating the secrets in your own private practice repository. Never upload `.env`; it is ignored by `.gitignore`.

The workflow passes these secrets to both the Playwright process and the local dummy website process. The test data file throws a clear error if either value is missing.

## 6. Push to GitHub

Create an empty private repository, then follow your normal Git steps:

```cmd
git init
git add .
git commit -m "Initial Task Management Playwright practice project"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_REPOSITORY_URL` with your own repository URL. Add the two repository secrets before running the workflow.

## What the module covers

- Verify default task rows
- Add a task
- Search for a task
- Verify the empty search state
- Filter by status
- Complete a task
- Delete a task

## Important

This is a deliberately simple practice application. Its login and in-memory task API are for learning automation and CI workflows only; they are not production authentication or security examples. No external website, database, Cloudflare challenge, or company credentials are involved.
