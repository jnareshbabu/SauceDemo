import {Page, Locator} from '@playwright/test'

export class ProductsPage{

    page: Page;
    backpackButton : Locator;
    cartLink: Locator;

    constructor(page: Page){

        this.page = page;

        this.backpackButton = page.locator('#add-to-cart-sauce-labs-backpack')

        this.cartLink = page.locator('.shopping_cart_link')

    }

    async addBackpackToCart(){
        await this.backpackButton.click()
    }

    async openCart(){
        await this.cartLink.click()
    }



}