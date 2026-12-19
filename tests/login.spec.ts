import { test, expect } from '@playwright/test'

import { LoginPage } from '../pages/LoginPage';

// page - playwright fixture provided by the test runner

test('Verify SauceDemo Login Page', async ({page})=>{

    

    const loginPage = new LoginPage(page);

    await loginPage.navigate();
    await expect(page).toHaveTitle('Swag Labs')
    await expect(page).toHaveTitle('Swag Labs')
    await loginPage.login("standard_user", "secret_sauce");

    



})





