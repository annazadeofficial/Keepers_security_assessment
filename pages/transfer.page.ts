import { BasePage } from "./base.page";
import { expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

export class TransferPage extends BasePage {
  private transferLink = 'a[href*="transfer.htm"]';
  private amountInput = "#amount";
  private transferButton = 'input[type="submit"][value="Transfer"]';
  private successTitle = "#showResult h1.title";
  private successMessage = "#showResult p";

  async navigateToTransferPage() {
    await this.page.click(this.transferLink);
    await this.waitForElement(this.amountInput);
  }

  generateFakeAmount(): string {
    return faker.finance.amount({ min: 10, max: 50, dec: 2 }); // ✅ new syntax
  }
  

  async transferFunds(amount: string) {
    await this.page.fill(this.amountInput, amount);
    await this.page.waitForTimeout(1000);
    await this.page.click(this.transferButton, { force: true });
  }

  async assertTransferSuccess(amount: string) {
    await expect(this.page.locator(this.successTitle)).toHaveText("Transfer Complete!");
    await expect(this.page.locator(this.successMessage).first())
      .toContainText(`$${amount} has been transferred`);
  }
}
