import { test, expect } from '@playwright/test';
import { LandingPage } from '../pages/LandingPage';
import { LoginPage } from '../pages/LoginPage';

// These are the demo credentials displayed on the site's login page.
const validEmail = 'admin@gmail.com';
const validPassword = '123456';
const invalidEmail = 'invalid@example.com';
const invalidPassword = 'wrong-password';
const required = 'Password is required.';
const invalidFormat = 'Please enter a valid email address.';

test.beforeEach(async ({ page }) => {
  // Each test has a fresh browser context, so login state cannot leak between cases.
  await new LoginPage(page).open();
});

// hellow 
test('logs in with a valid email and password', async ({ page }) => {
  await new LoginPage(page).submit(validEmail, validPassword);
  await new LandingPage(page).expectLoggedInAs(validEmail);
  await expect.poll(() => page.evaluate(() => localStorage.getItem('isAdminLoggedIn'))).toBe('true');
});

test('rejects an invalid email and invalid password', async ({ page }) => {
  const login = new LoginPage(page);
  await login.submit(invalidEmail, invalidPassword);
  await login.expectInvalidCredentials();
});

test('requires a password for an invalid email with an empty password', async ({ page }) => {
  const login = new LoginPage(page);
  await login.submit(invalidEmail, '');
  await login.expectValidation('', required);
});

test('treats a space only password as empty', async ({ page }) => {
  const login = new LoginPage(page);
  await login.submit(invalidEmail, '   ');
  await login.expectValidation('', required);
});

test('rejects a valid email with an invalid password', async ({ page }) => {
  const login = new LoginPage(page);
  await login.submit(validEmail, invalidPassword);
  await login.expectInvalidCredentials();
});

test('rejects an invalid email with the valid password', async ({ page }) => {
  const login = new LoginPage(page);
  await login.submit(invalidEmail, validPassword);
  await login.expectInvalidCredentials();
});

test('requires both fields when they are empty', async ({ page }) => {
  const login = new LoginPage(page);
  await login.submit('', '');
  await login.expectValidation('Email is required.', required);
});

test('treats a space only email as empty', async ({ page }) => {
  const login = new LoginPage(page);
  await login.submit('   ', validPassword);
  await login.expectValidation('Email is required.', '');
});

test('rejects a malformed email address', async ({ page }) => {
  const login = new LoginPage(page);
  await login.submit('invalid-email', validPassword);
  await login.expectValidation(invalidFormat, '');
});

test('shows both errors for a malformed email and space only password', async ({ page }) => {
  const login = new LoginPage(page);
  await login.submit('invalid-email', '   ');
  await login.expectValidation(invalidFormat, required);
});

test('logs out after a successful login', async ({ page }) => {
  await new LoginPage(page).submit(validEmail, validPassword);
  const landing = new LandingPage(page);
  await landing.expectLoggedInAs(validEmail);
  await landing.logout();
  await expect.poll(() => page.evaluate(() => localStorage.getItem('isAdminLoggedIn'))).toBeNull();
});
