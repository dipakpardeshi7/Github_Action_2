import { expect, type Page } from '@playwright/test';

/** The page shown after successful authentication. */
export class LandingPage {
  constructor(private readonly page: Page) {}

  async expectLoggedInAs(email: string): Promise<void> {
    await expect(this.page).toHaveURL(/\/landing\.html$/);
    await expect(this.page.getByRole('heading', { name: 'Welcome Admin' })).toBeVisible();
    await expect(this.page.locator('#userInfo')).toHaveText(`Logged in as: ${email}`);
  }

  async logout(): Promise<void> {
    await this.page.getByRole('link', { name: 'Logout' }).click();
    await expect(this.page).toHaveURL(/\/index\.html$/);
  }
}
