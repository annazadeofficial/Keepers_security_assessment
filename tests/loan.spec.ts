import { test } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { LoanPage } from "../pages/loan.page";
import { LogoutPage } from "../pages/logout.page";

test.describe("Loan Request Flow", () => {
  test("should request a new loan and verify approval", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const loanPage = new LoanPage(page);
    const logoutPage = new LogoutPage(page);

    // Step 1: Login
    await loginPage.openLoginPage();
    await loginPage.login();
    await loginPage.assertLoginSuccessful();

    // Step 2: Navigate to Loan Request
    await loanPage.navigateToLoanRequestPage();

    // Step 3: Generate fake loan data using Faker
    const loanData = loanPage.generateFakeLoanData();
    console.log(`🏦 Requesting loan of $${loanData.loanAmount} with down payment $${loanData.downPayment}`);

    // Step 4: Submit Loan Request
    await loanPage.fillLoanRequestForm(loanData.loanAmount, loanData.downPayment);

    // Step 5: Validate loan approval
    await loanPage.assertLoanApproved();

    // Step 6: Logout
    await logoutPage.performLogout();
    await logoutPage.assertLogoutSuccessful();
  });
});
