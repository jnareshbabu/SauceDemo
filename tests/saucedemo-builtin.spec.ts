import { test, expect } from '@playwright/test'

test('Complete SauceDemo End to End Flow Using Built-in Locators', async ({page})=>{

    await page.goto('https://www.saucedemo.com/')

    await page.getByPlaceholder('Username').fill('standard_user')

    await page.getByPlaceholder('Password').fill('secret_sauce')

    await page.getByRole('button', {name: 'Login'}).click()

    // Verify successful login

    await expect(page.getByText('Products', {exact: true})).toBeVisible()

    await page.getByRole('button', {name: 'Add to cart'}).first().click()

    await page.getByRole('button', {name: 'Add to cart'}).nth(0).click()

    // Verif cart count

    await expect(page.getByText('2', {exact: true})).toBeVisible()

    await page.getByTestId('shopping-cart-link').click()

    // // Verify cart page

    await expect(page.getByText('Your Cart', {exact: true})).toBeVisible()
    await expect(page.getByText('Your Cart', {exact: true})).toBeVisible()

    await expect(page.getByText('Sauce Labs Backpack', {exact: true})).toBeVisible()

    await expect(page.getByText('Sauce Labs Bike Light', {exact: true})).toBeVisible()

    // // Remove the product from Cart pageE //

    await page.getByRole('button', {name: 'Remove'}).first().click()

    // // Verify that the selected product is removed or not:

    // await expect(page.getByText('Sauce Labs Backpack', {exact: true})).not.toBeVisible()

    // await page.getByRole('button', {name: 'Checkout'}).click()


    // await page.getByPlaceholder('First Name').fill('Hassain')

    // await page.getByPlaceholder('Last Name').fill('Basha')

    // await page.getByPlaceholder('Zip/Postal Code').fill('600028')

    // await page.getByTestId('continue').click()

    // // Verify checkout overview

    // await expect(page.getByText('Payment Information:')).toBeVisible()

    // await expect(page.getByText('Shipping Information:')).toBeVisible()

    // await page.getByRole('button', {name: 'Finish'}).click()

    // // Verify successful order

    // await expect(page.getByText('Thank you for your order!', {exact: true})).toBeVisible()







})