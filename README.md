# 🧪 ParaBank Playwright Automation Suite

This project automates **ParaBank Web Application** workflows using **Playwright + TypeScript**, covering login, transfer, bill pay, loan request, and logout — enhanced with **Faker.js** for generating realistic test data.

---

## 🔐 Environment Setup (.env Required)

Before running any tests, create a `.env` file in your project root and add your valid ParaBank credentials:

```bash
BASE_URL=https://parabank.parasoft.com/parabank/index.htm
USERNAME=<your_username>
PASSWORD=<your_password>
```

⚠️ **Note:** ParaBank demo credentials can expire, so ensure you update them regularly.  
All tests use these environment variables dynamically via `process.env`.

---

## ⚙️ Project Setup

### 1️⃣ Clone the Repository
```bash
git clone <your-repo-url>
cd <repo-folder>
```

### 2️⃣ Install Dependencies
```bash
npm install
```

### 3️⃣ Install Playwright Browsers
```bash
npx playwright install
```

---

## 🧰 Environment & Libraries

Ensure you have the following installed:
- **Node.js** ≥ 18.x
- **npm** ≥ 8.x

### Install Faker.js
```bash
npm install @faker-js/faker --save-dev
```

**Faker.js** is used throughout the tests to generate random, realistic data such as:
- Payee name, address, and phone number in **Bill Pay**
- Loan amount and down payment in **Loan Request**
- Randomized account numbers and amounts in **Funds Transfer**

---

## 🧪 Test Scenarios Overview

### ✅ Login Flow
- Logs in using credentials from `.env`
- Verifies successful login redirection

### 💸 Transfer Funds
- Navigates to **Transfer Funds**
- Uses Faker to generate random transfer amount
- Asserts transaction success message

### 💳 Bill Payment
- Fills payee form with Faker-generated name, address, and contact details
- Randomizes account number and amount
- Verifies transaction confirmation

### 🏦 Loan Request
- Uses Faker to create dynamic loan + down payment values
- Submits loan form and checks **Approved** status
- Verifies new account creation

### 🚪 Logout
- Performs logout and ensures login page is shown

---

## ▶️ Running Tests

### 1️⃣ Run All Tests (Headless)
```bash
npx playwright test
```

### 2️⃣ Run Tests in Headed Mode (Visible Browser)
```bash
npx playwright test --headed
```

### 3️⃣ Run a Specific Test File
```bash
npx playwright test tests/loan.spec.ts
```

### 4️⃣ Launch Playwright UI Mode
```bash
npx playwright test --ui
```

---

## 📊 View Reports

After execution:
```bash
npx playwright show-report
```
This opens the Playwright HTML report with step details, screenshots, and trace logs.

---

## ⚠️ Notes

- Ensure `.env` credentials are **valid** before executing tests.
- Faker data ensures **unique randomized runs**, reducing data collisions.
- Use `--headed` mode for debugging UI interactions visually.

---

## ✅ Summary

| Feature | Description |
|----------|--------------|
| **Framework** | Playwright (TypeScript) |
| **Environment Config** | `.env` for credentials |
| **Dynamic Data** | @faker-js/faker |
| **Reports** | Playwright HTML Reporter |
| **Scenarios** | Login, Transfer, Bill Pay, Loan Request, Logout |
| **CI/CD Ready** | GitHub Actions & Azure DevOps compatible |

---

👨‍💻 **Author:** QA Automation Engineer  
📅 **Last Updated:** October 2025
