import { BasePage } from "./base.page";
import { expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

export class LoanPage extends BasePage {
  private requestLoanLink = 'a[href*="requestloan.htm"]';
  private loanAmountInput = "#amount";
  private downPaymentInput = "#downPayment";
  private applyNowButton = '[value="Apply Now"]';
  private successContainer = "#requestLoanResult";
  private successTitle = "#requestLoanResult h1.title";
  private loanProvider = "#requestLoanResult table.form tr:nth-child(1) td:nth-child(2)";
  private responseDate = "#responseDate";
  private loanStatus = "#requestLoanResult table.form tr:nth-child(3) td:nth-child(2)";
  private newAccountNumber = "#requestLoanResult p b";

  async navigateToLoanRequestPage() {
    await this.page.click(this.requestLoanLink);
    await this.waitForElement(this.loanAmountInput);
  }

  generateFakeLoanData() {
    return {
      loanAmount: faker.finance.amount({ min: 100, max: 500, dec: 2 }),
      downPayment: faker.finance.amount({ min: 10, max: 100, dec: 2 })
    };
  }
  
  
  
  
  async fillLoanRequestForm(loanAmount: string, downPayment: string) {
    await this.page.fill(this.loanAmountInput, loanAmount);
    await this.page.fill(this.downPaymentInput, downPayment);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.applyNowButton, { force: true });
  }

  async assertLoanApproved() {
    await this.page.waitForSelector(this.successContainer, { state: "visible" });

    const title = this.page.locator(this.successTitle);
    const provider = this.page.locator(this.loanProvider);
    const date = this.page.locator(this.responseDate);
    const status = this.page.locator(this.loanStatus);
    const approvalMessage = this.page.locator(
      '#requestLoanResult p:not(.error)',
      { hasText: "Congratulations" }
    );
    const newAccount = this.page.locator(this.newAccountNumber);

    await expect(title).toHaveText("Loan Request Processed");
    await expect(provider).toContainText("Wealth Securities Dynamic Loans");
    await expect(date).toBeVisible();
    await expect(status).toHaveText("Approved");
    await expect(approvalMessage).toContainText("Congratulations, your loan has been approved.");
    await expect(newAccount).toBeVisible();

    console.log("✅ Loan approved successfully and new account number displayed.");
  }
}
