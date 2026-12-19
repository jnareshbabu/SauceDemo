// linear scripting

/*
Our test scenario is:
1. Open SauceDemo
2. Log in 
3. Verify products page
3. Add a product to the cart 
4. Open the cart 
5. Verify the product 
6. Proceed to checkout
*/

// Linear code

import { test, expect } from '@playwright/test'

test("Purchase product without POM", async ({page})=>{

// Step 1. Open application

await page.goto('https://www.saucedemo.com/')

// Step 2. Login

await page.locator('#user-name').fill('standard_user')

await page.locator('#password').fill('secret_sauce')

await page.locator('#login-button').click()

// Step 3. Verify products page

// await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html')
await expect(page).toHaveURL(/inventory/)

// Step 4. Add a product to the cart 

await page.locator('#add-to-cart-sauce-labs-backpack').click()

// Step 5. Open the cart 

await page.locator('.shopping_cart_link').click()

// Step 6. Verify the product 

await expect(page.getByText('Sauce Labs Backpack')).toBeVisible()

// Step 7. Click checkout

await page.getByRole('button', {name: 'Checkout'}).click()
// await page.getByRole('button', {name: 'Get started'}).click()

// Step 8. Verify checkout page

await expect(page).toHaveURL(/checkout-step-one/)

})


test("Purchase product without POM", async ({page})=>{
})
