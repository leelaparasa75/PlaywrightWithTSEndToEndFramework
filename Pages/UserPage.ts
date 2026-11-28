import { Locator, Page } from "@playwright/test";


export class UserPage{
    readonly page:Page;
    readonly userlogoutsign:Locator;
    readonly userlogout:Locator;


    constructor(page:Page){
        this.page=page;
        this.userlogoutsign=page.locator("//i[contains(@class,'userdropdown-icon')]");
        this.userlogout=page.getByRole('menuitem',{name:'Logout'});
    }
/**
 * To click logout from the appliation
 */
    async clicklogout(){
        await this.userlogoutsign.click();
        await this.userlogout.click();
    }
}