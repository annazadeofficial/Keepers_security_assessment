import { test } from "@playwright/test";
import { LoginPage } from "../pages/login.page";

test.describe("Login functionality", () => {
  
  test("should log in successfully with valid credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openLoginPage();
    await loginPage.login();
    await loginPage.assertLoginSuccessful();
  });

  test("should show error with invalid credentials", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.openLoginPage();
    await loginPage.login("invalidUser", "wrongPass");
    await loginPage.assertLoginFailed();
  });
});
