import { expect } from '@playwright/test';
import {test} from '../Fixtures/Hooks.fixtures';

test('Global setup',async({page,loginPage,dashBoardPage,gotourl})=>{
    await loginPage.clickLogin(process.env.USERNAME!,process.env.PASSWORD!);
    console.log(process.env.USERNAME!);
    console.log(process.env.PASSWORD!)
    //await expect(page.getByRole('heading',{name:'Dashboard'})).toHaveText("Dashboard");
    await page.context().storageState({
        path:'./Sessionstorage/.auth/auth.json'
    });

})