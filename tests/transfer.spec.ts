import { test } from "@playwright/test";
import { LoginPage } from "../pages/login.page";
import { TransferPage } from "../pages/transfer.page";
import { LogoutPage } from "../pages/logout.page";

test.describe("Transfer Funds functionality", () => {
  test("should transfer a random amount successfully", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const transferPage = new TransferPage(page);
    const logoutPage = new LogoutPage(page);

    // Step 1: Login
    await loginPage.openLoginPage();
    await loginPage.login();
    await loginPage.assertLoginSuccessful();

    // Step 2: Go to Transfer Funds page
    await transferPage.navigateToTransferPage();

    // Step 3: Generate fake transfer amount
    const amount = transferPage.generateFakeAmount();
    console.log(`🔢 Transferring random amount: $${amount}`);

    // Step 4: Perform transfer
    await transferPage.transferFunds(amount);

    // Step 5: Validate success message
    await transferPage.assertTransferSuccess(amount);

    // Step 6: Logout
    await logoutPage.performLogout();
    await logoutPage.assertLogoutSuccessful();
  });
});
