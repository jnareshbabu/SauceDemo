import {Page, Locator} from '@playwright/test'

export class CheckoutPage{

    page: Page;
    firstName : Locator;
    lastName : Locator;
    postalCode : Locator;
    continueButton : Locator;
    Checkout : Locator;
    Finish : Locator;


    constructor(page: Page){

        this.page = page;
        this.firstName = page.locator('#first-name')
        this.lastName = page.locator('#last-name')
        this.postalCode = page.locator('#postal-code')  
        this.continueButton = page.locator('#continue')
        this.Checkout = page.getByText('Sauce Labs Backpack', { exact: true})
        this.Finish = page.locator('#finish')


    }

    async enterthedetails(firstName: string, lastName: string , postalCode: String){
        await this.firstName.fill('Nareshbabu');
        await this.lastName.fill('MJ');
        await this.postalCode.fill('632001');
        await this.continueButton.click()
    }     
        

        
    async clickfinish(){
        await this.Finish.click()
    

}}



