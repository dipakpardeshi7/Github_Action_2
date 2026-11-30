import { expect, type Locator, type Page } from '@playwright/test';

/** The login form and its user-visible validation messages. */
export class LoginPage {
  readonly email: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly emailError: Locator;
  readonly passwordError: Locator;
  readonly formMessage: Locator;

  constructor(private readonly page: Page) {
    this.email = page.getByRole('textbox', { name: 'Email' });
    this.password = page.getByLabel('Password');
    this.loginButton = page.getByRole('button', { name: 'Login-button' });
    this.emailError = page.locator('#emailError');
    this.passwordError = page.locator('#passwordError');
    this.formMessage = page.locator('#formMessage');
  }

  async open(): Promise<void> {
    await this.page.goto('./');
    await expect(this.page.getByRole('heading', { name: 'Login to Continue' })).toBeVisible();
  }

  async submit(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async expectValidation(emailError: string, passwordError: string): Promise<void> {
    await expect(this.emailError).toHaveText(emailError);
    await expect(this.passwordError).toHaveText(passwordError);
    await expect(this.formMessage).toHaveText('Please fix the errors before logging in.');
  }

  async expectInvalidCredentials(): Promise<void> {
    await expect(this.emailError).toBeEmpty();
    await expect(this.passwordError).toBeEmpty();
    await expect(this.formMessage).toHaveText('Invalid email or password');
    await expect(this.page).toHaveURL(/\/$/);
  }
}
