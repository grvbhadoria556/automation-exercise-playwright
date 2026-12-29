import { Page } from '@playwright/test';

export class ProductsPage {
  constructor(private page: Page) {}

    async open() {
    await this.page.goto('https://automationexercise.com/', { waitUntil: 'domcontentloaded' });
    await this.page.locator('a[href="/products"]').click();
  }
  

  async search(product: string) {
    await this.page.locator('#search_product').fill(product);
    await this.page.locator('#submit_search').click();
  }  
    
    async addBlueTopToCart() {
    await this.page.locator('.productinfo a[data-product-id="1"]').click();
    await this.page.getByRole('link', { name: 'View Cart' }).click();
  }
  }
