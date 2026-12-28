import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('galat password par error dikhna chahiye', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.open();
  await loginPage.login('wrong@test.com', 'wrong123');

  await expect(page.getByText('Your email or password is incorrect!')).toBeVisible();
});