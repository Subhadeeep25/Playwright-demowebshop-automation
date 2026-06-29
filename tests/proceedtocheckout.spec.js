import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { AddProducts } from '../pages/AddProducts';
import { ProceedToCheckout } from '../pages/ProceedToCheckout';
import userData from '../test-data/userData.json';

const { ProductName } = userData;

test.describe('Proceed to Checkout', () => {
    // This E2E flow has 30+ actions; with slowMo:1000, default 30s timeout is too short
    test.setTimeout(120_000);

    test('Login -> Add product -> Checkout', async ({ page }) => {
        // Step 1: Login
        const loginPage = new LoginPage(page);
        await loginPage.navigateToLogin();
        await loginPage.login(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
        await expect(loginPage.logoutLink).toBeVisible();

        // Step 2: Search and add product to cart
        const addProducts = new AddProducts(page);
        await addProducts.searchProduct(ProductName);
        await addProducts.addToCart();
        await addProducts.navigateToCart();

        // Step 3: Proceed to checkout
        const checkout = new ProceedToCheckout(page);
        await checkout.proceedToCheckout();

        // Step 4: Verify order placed successfully
        await expect(checkout.orderSuccess).toBeVisible();
        await page.screenshot({ path: 'screenshots/order_success.png' });
    });
});