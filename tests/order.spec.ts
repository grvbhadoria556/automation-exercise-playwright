import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AccountPage } from '../pages/AccountPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test('signup se order tak poora flow', async ({ page }) => {
  test.setTimeout(120000);
  const loginPage = new LoginPage(page);
  const accountPage = new AccountPage(page);
  const productsPage = new ProductsPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.open();
  await loginPage.signup('Test User', `test${Date.now()}@test.com`);
  await accountPage.createAccount('Test@123');
  await expect(page.getByText('Account Created!')).toBeVisible();

  await productsPage.open();
  await productsPage.addBlueTopToCart();

  await checkoutPage.placeOrder();
  await checkoutPage.pay();
  await expect(page.locator('[data-qa="order-placed"]')).toBeVisible();
});