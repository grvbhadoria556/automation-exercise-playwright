import { Page } from '@playwright/test';

export class AccountPage {
  constructor(private page: Page) {}

  async createAccount(password: string) {
    await this.page.locator('[data-qa="password"]').fill(password);
    await this.page.locator('[data-qa="first_name"]').fill('Test');
    await this.page.locator('[data-qa="last_name"]').fill('User');
    await this.page.locator('[data-qa="address"]').fill('MG Road');
    await this.page.locator('[data-qa="country"]').selectOption('India');
    await this.page.locator('[data-qa="state"]').fill('MP');
    await this.page.locator('[data-qa="city"]').fill('Indore');
    await this.page.locator('[data-qa="zipcode"]').fill('452001');
    await this.page.locator('[data-qa="mobile_number"]').fill('9999999999');
    await this.page.locator('[data-qa="create-account"]').click();
  }
}