import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage';

test('product search karne par result dikhna chahiye', async ({ page }) => {   // line 4
  test.setTimeout(90000);                                                      // line 5
  const productsPage = new ProductsPage(page);

  await productsPage.open();
  await productsPage.search('Blue Top');

  await expect(page.getByText('Searched Products')).toBeVisible();
  await expect(page.locator('.productinfo p')).toContainText(['Blue Top']);
});