import {test,expect} from '@playwright/test'
import { AddProducts } from '../pages/AddProducts'
import { LoginPage } from '../pages/LoginPage';

test.describe('Shopping after login',()=>{
test.beforeEach(async({page})=>{
    const loginPage=new LoginPage(page);
    await loginPage.navigateToLogin();
    await loginPage.login(process.env.TEST_USER_EMAIL, process.env.TEST_USER_PASSWORD);
    await expect(loginPage.logoutLink).toBeVisible();
})


test('Add product to cart', async({page})=>{
    const addProducts = new AddProducts(page);
    //await addProducts.navigateToHome();
    await addProducts.searchProduct('Smartphone');
    await addProducts.addToCart();
    await addProducts.navigateToCart();
    await page.screenshot({path : 'screenshots/productadded.png'})
})
});