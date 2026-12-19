import {Page, Locator} from '@playwright/test';

export class LoginPage{

    page: Page;
    username : Locator;
    password : Locator;
    loginButton : Locator;

    constructor(page: Page){

        this.page = page;
        this.username = page.locator('#user-name');
        this.password = page.locator('#password');
        this.loginButton = page.locator('#login-button')

    }

    async navigate(){
        await this.page.goto('https://www.saucedemo.com/')
    }

    async login(username: string, password: string){
        // async login(){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }

}


//const LoginPage = new LoginPage()