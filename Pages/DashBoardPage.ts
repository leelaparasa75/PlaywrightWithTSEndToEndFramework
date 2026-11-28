import  { Locator, Page } from "@playwright/test";

export class DashBoard{
    readonly page:Page;
    readonly dashbordTitle:Locator;
    readonly pimpagelink:Locator;
    readonly hrmlogo:Locator;
    readonly leftNavPanel:Locator;

    constructor(page:Page){
        this.page=page;
        this.dashbordTitle=this.page.getByRole('heading',{name:'Dashboard'})
        this.pimpagelink=this.page.getByRole('link',{name:'PIM'});
        this.hrmlogo=this.page.getByAltText('client brand banner');
        this.leftNavPanel=this.page.locator('.oxd-sidepanel-body');
    }

    /**
     * To click links in Dashboard Page
     * @param pagelink 
     */
    async clickpageLink(pagelink:Locator){
         await pagelink.click();
    }

    
}