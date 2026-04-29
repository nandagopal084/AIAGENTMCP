import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async navigate() {
    await this.page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  }

  async login(username: string, password: string) {
    try {
      // Fill username
      const usernameField = this.page.locator('input[name="username"]');
      await usernameField.waitFor({ state: 'visible', timeout: 5000 });
      await usernameField.fill(username);
      
      // Fill password
      const passwordField = this.page.locator('input[name="password"]');
      await passwordField.waitFor({ state: 'visible', timeout: 5000 });
      await passwordField.fill(password);
      
      // Click submit button - try multiple selectors
      let submitted = false;
      const submitButton = this.page.locator('input[type="submit"]');
      
      if (await submitButton.isVisible()) {
        await submitButton.click();
        submitted = true;
      } else {
        // Try button as fallback
        const btn = this.page.locator('button[type="submit"], button:has-text("Sign in")');
        if (await btn.isVisible()) {
          await btn.click();
          submitted = true;
        }
      }
      
      if (submitted) {
        // Wait for page to change or elements to load
        await this.page.waitForTimeout(2000);
        await this.page.waitForLoadState('networkidle');
      }
      
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }
}
