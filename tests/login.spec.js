import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/LoginPage';

test('login to demowebshop', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLogin();
  await loginPage.login(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD); 
  await expect(loginPage.logoutLink).toBeVisible();
  await page.screenshot({path : 'screenshots/login.png'})
})
