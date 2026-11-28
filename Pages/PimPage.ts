import { Locator, Page } from "@playwright/test";

export class PimPage{
    page:Page;
    readonly addPimButton:Locator
    readonly firstname:Locator;
    readonly middleName:Locator;
    readonly LastName:Locator;
    readonly saveButton:Locator;
    readonly addedEmployeeNameVerify:Locator;

    constructor(page:Page){
        this.page=page;
        this.addPimButton=page.getByRole('button',{name:'Add'});
        this.firstname=page.getByRole('textbox',{name:'First Name'});
        this.middleName=page.getByRole('textbox',{name:'Middle Name'});
        this.LastName=page.getByRole('textbox',{name:'Last Name'});
        this.saveButton=page.getByRole('button',{name:'save'});
        this.addedEmployeeNameVerify=page.locator(".orangehrm-edit-employee-name")
    }

    async clickSaveEmp(firstname:string,middlename:string,lastname:string){
        await this.addPimButton.click();
        await this.firstname.fill(firstname);
        await this.middleName.fill(middlename);
        await this.LastName.fill(lastname);
        await this.saveButton.click();
    }
}