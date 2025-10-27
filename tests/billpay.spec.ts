import { test } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { BillPayPage } from "../pages/bills.page";
import { LogoutPage } from "../pages/logout.page";

test.describe("Bill Payment functionality", () => {
  test("should successfully send a random bill payment", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const billPayPage = new BillPayPage(page);
    const logoutPage = new LogoutPage(page);

    // Step 1: Login
    await loginPage.openLoginPage();
    await loginPage.login();
    await loginPage.assertLoginSuccessful();

    // Step 2: Navigate to Bill Pay
    await billPayPage.navigateToBillPayPage();

    // Step 3: Generate fake data using Faker
    const fakeData = billPayPage.generateFakeBillData();
    console.log(`💳 Paying $${fakeData.amount} to ${fakeData.payeeName} from account ${fakeData.account}`);

    // Step 4: Fill and send payment
    await billPayPage.fillBillPaymentForm(
      fakeData.payeeName,
      fakeData.address,
      fakeData.city,
      fakeData.state,
      fakeData.zip,
      fakeData.phone,
      fakeData.account,
      fakeData.amount
    );

    // Step 5: Assert success message
    await billPayPage.assertPaymentSuccess(fakeData.payeeName, fakeData.amount);

    // Step 6: Logout
    await logoutPage.performLogout();
    await logoutPage.assertLogoutSuccessful();
  });
});
