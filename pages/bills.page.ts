import { BasePage } from "./base.page";
import { expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

export class BillPayPage extends BasePage {
  // Locators
  private billPayLink = 'a[href*="billpay.htm"]';
  private payeeNameInput = 'input[name="payee.name"]';
  private addressInput = 'input[name="payee.address.street"]';
  private cityInput = 'input[name="payee.address.city"]';
  private stateInput = 'input[name="payee.address.state"]';
  private zipCodeInput = 'input[name="payee.address.zipCode"]';
  private phoneInput = 'input[name="payee.phoneNumber"]';
  private accountInput = 'input[name="payee.accountNumber"]';
  private verifyAccountInput = 'input[name="verifyAccount"]';
  private amountInput = 'input[name="amount"]';
  private sendPaymentButton = '[value="Send Payment"]';

  async navigateToBillPayPage() {
    await this.page.click(this.billPayLink);
    await this.waitForElement(this.payeeNameInput);
  }

  // Generate realistic fake data
  generateFakeBillData() {
    return {
      payeeName: faker.person.fullName(),
      address: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state(),
      zip: faker.location.zipCode(),
      phone: faker.phone.number(),
      account: faker.finance.accountNumber(6),
      amount: faker.finance.amount({ min: 10, max: 50, dec: 2 })

    };
  }

  async fillBillPaymentForm(
    payeeName: string,
    address: string,
    city: string,
    state: string,
    zip: string,
    phone: string,
    account: string,
    amount: string
  ) {
    await this.page.fill(this.payeeNameInput, payeeName);
    await this.page.fill(this.addressInput, address);
    await this.page.fill(this.cityInput, city);
    await this.page.fill(this.stateInput, state);
    await this.page.fill(this.zipCodeInput, zip);
    await this.page.fill(this.phoneInput, phone);
    await this.page.fill(this.accountInput, account);
    await this.page.fill(this.verifyAccountInput, account);
    await this.page.fill(this.amountInput, amount);

    await this.page.waitForTimeout(1000);
    await this.page.click(this.sendPaymentButton, { force: true });
  }

  async assertPaymentSuccess(payeeName: string, amount: string) {
    await this.page.waitForTimeout(2000);

    const successTitle = this.page.locator("#billpayResult h1.title");
    const successMessage = this.page.locator("#billpayResult p").first();

    await expect(successTitle).toHaveText("Bill Payment Complete");
    await expect(successMessage).toContainText(
      `Bill Payment to ${payeeName} in the amount of $${amount}`
    );
    await expect(successMessage).toContainText("was successful");
  }
}
