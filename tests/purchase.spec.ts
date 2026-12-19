import { test, expect } from '@playwright/test'

import { LoginPage } from '../pages/LoginPage'

import { ProductsPage } from '../pages/ProductsPage'

import { CartPage } from '../pages/CartPage'

import { CheckoutPage } from '../pages/CheckoutPage'

test("Purchase product without POM", async ({page})=>{

// Create page objects

const loginPage = new LoginPage(page);

const productsPage = new ProductsPage(page);

const cartPage = new CartPage(page);

const checkoutPage = new CheckoutPage(page);

// Step 1. Open application

await loginPage.navigate()

// Step 2. Login

await loginPage.login('standard_user','secret_sauce')

// Step 3. Verify products page

// await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
await expect(page).toHaveURL(/inventory/)

// Step 4. Add a product to the cart 

await productsPage.addBackpackToCart()

// Step 5. Open the cart 

await productsPage.openCart()

// Step 6. Verify the product 

await expect(cartPage.backpack).toBeVisible()

// Step 7. Click checkout

await cartPage.clickCheckout()

// Step 8. enterthedetails and clickfinish

await checkoutPage.enterthedetails(
        '','',''
        //  'Nareshbabu',
        // 'MJ',
        // '630101'
    );

await expect(checkoutPage.Checkout).toBeVisible();

    // Step 10. Click Finish

    await checkoutPage.clickfinish();


})
// test('Empty Username and Password', async({page})=>{



// test('Empty Username and Password', async({page})=>{

//     // await page.locator('').fill('')
//     // await page.locator('').fill('')
//     // await page.locator('').click()

//     const loginPage = new LoginPage(page)
//     await loginPage.navigate()
//     await loginPage.login('','')
//     await expect(loginPage.errorMessage).toBeVisible()
//     await expect(loginPage.errorMessage).toContainText('Username is required')

// })

// test('Invalid Password', async({page})=>{

//     // await page.locator('').fill('')
//     // await page.locator('').fill('')
//     // await page.locator('').click()

//     const loginPage = new LoginPage(page)

//     await loginPage.navigate()
//     await loginPage.login('standard_user','admin123')
//     await expect(loginPage.errorMessage).toBeVisible()
//     await expect(loginPage.errorMessage).toContainText('Username and password do not match')

// })
