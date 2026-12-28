import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';
test('naye user ka signup form khulna chahiye', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const email = `test${Date.now()}@test.com`;

  await loginPage.open();
    await loginPage.signup('Test User', email);
  await expect(page.getByText('Enter Account Information')).toBeVisible();

  const accountPage = new AccountPage(page);
  await accountPage.createAccount('Test@123');
  await expect(page.getByText('Account Created!')).toBeVisible();
});
