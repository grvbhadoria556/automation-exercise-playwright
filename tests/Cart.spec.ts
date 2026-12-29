import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test('product cart mein add hona chahiye', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  await productsPage.open();
  await productsPage.addBlueTopToCart();

  await expect(page.locator('.cart_description')).toContainText('Blue Top');
});