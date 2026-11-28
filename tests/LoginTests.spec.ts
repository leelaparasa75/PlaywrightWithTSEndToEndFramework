import {test} from '../Fixtures/Hooks.fixtures';
import { expect } from '@playwright/test';
import data from '../Test-data/data.json';


 test.describe('Verifying login credentials',{
    tag:['@LoginCredentailsVerfication'],
    annotation:{
        type:'Test case link',
        description:"https://rallly.com/US/34521"
    }
 },()=>{
    test.use({storageState:{
            cookies:[],
            origins:[]
        }})
    
    test('Verify Login with invalid password',{
    tag:['@sanity'],
     annotation:{
        type:'Test case link',
        description:'https:rally.com/US:13456'
     }
        
    }
    ,async({gotourl,loginPage})=>{
    const username=process.env.USERNAME!;
    const password=process.env.PASSWORD!;
    await loginPage.clickLogin(username,data['invalid-password']);
   //await expect(loginPage.loginErrorMessage).toHaveText("Invalid credentials");
     await expect(loginPage.loginErrorMessage).toHaveText("Invalidcredentials");
     await expect(loginPage.userNameInput).toBeVisible
    })
})
 test('Test with Hooks for login',async({page,gotourl,loginPage,dashBoardPage,logout})=>{
    await expect(dashBoardPage.dashbordTitle).toHaveText(/^dashboard$/i);
    })
