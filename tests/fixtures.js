import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { AddProducts } from '../pages/AddProducts';
import { ProceedToCheckout } from '../pages/ProceedToCheckout';
import userData from '../test-data/userData.json';

// Extend Playwright's base test with custom fixtures
export const test = base.extend({

  // ──────────────────────────────────────────────
  // Page Object fixtures (lazy, on-demand)
  // ──────────────────────────────────────────────

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page);
    await use(registerPage);
  },

  addProducts: async ({ page }, use) => {
    const addProducts = new AddProducts(page);
    await use(addProducts);
  },

  checkout: async ({ page }, use) => {
    const checkout = new ProceedToCheckout(page);
    await use(checkout);
  },

  // ──────────────────────────────────────────────
  // Composite fixture: logged-in state
  // Performs login once, then hands the page to the test
  // ──────────────────────────────────────────────

  loggedInPage: async ({ page, loginPage }, use) => {
    await loginPage.navigateToLogin();
    await loginPage.login(
      process.env.TEST_USER_EMAIL,
      process.env.TEST_USER_PASSWORD
    );
    await expect(loginPage.logoutLink).toBeVisible();
    await use(page);
  },

  // ──────────────────────────────────────────────
  // Test data fixture
  // ──────────────────────────────────────────────

  testData: async ({}, use) => {
    await use(userData);
  },
});

// Re-export expect so tests only import from one place
export { expect } from '@playwright/test';
