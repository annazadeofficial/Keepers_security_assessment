import { BasePage } from "./base.page";
import { expect } from "@playwright/test";

export class LogoutPage extends BasePage {
  private logoutLink = 'a[href*="logout.htm"]';
  private loginPanel = "#loginPanel"; // appears again after logout

  async performLogout() {
    await this.page.click(this.logoutLink, { force: true });
    await this.waitForElement(this.loginPanel);
  }

  async assertLogoutSuccessful() {
    await expect(this.page.locator(this.loginPanel)).toBeVisible();
    await expect(this.page).toHaveURL(/index\.htm|login/i);
  }
}
