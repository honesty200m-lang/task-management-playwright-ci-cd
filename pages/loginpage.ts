import { Page, expect } from '@playwright/test';
import { login_locators } from '../locators/login.locators';
import { loginData } from '../test-data/login.data';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
  }

  async login() {
    await this.page.locator(login_locators.username).fill(loginData.validUser.email);
    await this.page.locator(login_locators.password).fill(loginData.validUser.password);
    await this.page.locator(login_locators.login_button).click();
    await expect(this.page.locator('#app-section')).toBeVisible();
  }
}