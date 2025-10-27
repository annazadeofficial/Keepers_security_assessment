import { expect } from "@playwright/test";
import { BasePage } from "./base.page";
import * as dotenv from "dotenv";
dotenv.config();

export class LoginPage extends BasePage {
  private usernameInput = "[name='username']";
  private passwordInput = "[name='password']";
  private loginButton = "[value='Log In']";
  private errorMsg = "#rightPanel";
  private overviewTitle = ".title";

  async openLoginPage() {
    await this.navigateTo(process.env.BASE_URL!);
  }

  async login(username?: string, password?: string) {
    await this.page.fill(this.usernameInput, username || process.env.USERNAME!);
    await this.page.fill(this.passwordInput, password || process.env.PASSWORD!);
    await this.page.click(this.loginButton);
  }

  async assertLoginFailed() {
    await this.waitForElement(this.errorMsg);
    const error = await this.page.textContent(this.errorMsg);
    expect(error?.trim()).toContain("The username and password could not be verified.");
  }
  async assertLoginSuccessful() {
    await this.page.waitForURL("**/overview.htm");
    await expect(this.page).toHaveURL("https://parabank.parasoft.com/parabank/overview.htm");
    await this.waitForElement(this.overviewTitle);
    const titleText = await this.page.textContent(this.overviewTitle);
    expect(titleText?.trim()).toBe("Accounts Overview");
  }
}
