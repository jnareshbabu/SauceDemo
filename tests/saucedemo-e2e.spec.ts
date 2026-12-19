import { test, expect } from '@playwright/test'

test ('Complete SauceDemo purchase flow', async ({page})=>{
  
  
    // Step 1: Launch the application

    await page.goto('https://www.saucedemo.com/')
    
    // Step 2: Login

   
    await page.locator('#user-name').fill('standard_user')
  
    await page.locator('#password').fill('secret_sauce')
 
    await page.locator('#login-button').click()

    // Step 3: 

    // await page.locator('.inventory_item_name').first().click()

    // await page.locator('.inventory_item_name').last().click()

    // await page.locator('.inventory_item_name').nth(2).click()

//    await page.locator('.inventory_item_name').nth(4).click()

    await page.locator('.inventory_item_name').nth(0).click()

    await page.locator('#add-to-cart').click()

    await page.locator('.shopping_cart_link').click()

    await page.locator('#checkout').click()

    await page.locator('#first-name').fill('Naresh')

    await page.locator('#last-name').fill("babu")

    await page.locator('#postal-code').fill('111111')

    await page.locator('#continue').click()

    await page.locator('#finish').click()

}
)