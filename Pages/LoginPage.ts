import { Locator, Page } from "@playwright/test";

export class LoginPage{
    readonly page:Page;
    readonly userNameInput:Locator;
    readonly passwordNameInput:Locator;
    readonly loginButton:Locator;
    readonly loginErrorMessage:Locator;


   
    constructor(page:Page){
        this.page=page;
        this.userNameInput=page.getByRole('textbox', { name: 'Username' })
        this.passwordNameInput=page.getByRole('textbox',{ name: 'Password'});
        this.loginButton=page.getByRole('button');
        this.loginErrorMessage=page.getByText('Invalid credentials');

    }
    /**
     * To click login button using username and password
     * @param username 
     * @param password 
     */
async clickLogin( username:string,password:string){
    
    await this.userNameInput.fill(username);
    await this.passwordNameInput.fill(password);
    await this.loginButton.click();
}/**
 * To go to URL
 */
async gotolink()
{
     await this.page.goto(process.env.BASE_URL!);
}

   
}