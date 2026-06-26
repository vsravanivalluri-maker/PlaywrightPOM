const {test, expect} = require('@playwright/test');
import {LoginPage} from '../Pages/loginPage.js';

test('POM TEST', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goToLoginPage();
    await loginPage.login('standard_user', 'secret_sauce');
//    await page.goto('https://www.saucedemo.com/');
//     await page.locator('[data-test="username"]').fill('standard_user');
//     await page.locator('[data-test="password"]').click();
//     await page.locator('[data-test="password"]').fill('secret_sauce');
//     await page.locator('[data-test="login-button"]').click();
//     await page.waitForURL('https://www.saucedemo.com/inventory.html');
});