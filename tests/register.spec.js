import {test, expect} from '@playwright/test'
import { RegisterPage } from '../pages/RegisterPage'

test('Register at DemoWebShop', async({page})=>{ 
  const registerPage = new RegisterPage(page);
  await registerPage.navigateToRegister();
  await registerPage.register(process.env.TEST_USER_FIRST_NAME, process.env.TEST_USER_LAST_NAME, process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
  await expect(registerPage.logoutLink).toBeVisible();
  await page.screenshot({path: 'screenshots/register.png'});
})