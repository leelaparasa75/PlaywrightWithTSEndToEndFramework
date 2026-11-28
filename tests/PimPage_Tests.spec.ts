import {test} from '../Fixtures/Hooks.fixtures'
import { expect } from '@playwright/test';
import data from '../Test-data/data.json';

test('verify Adding new Employee By clicking on Add Button in Pim page',{
    tag:['@Regression','@smoke'],
    annotation:{
        type:'Test case link',
        description:'https://dev.env.com'
    }
},async({gotourl,dashBoardPage,pimPage})=>{
    await test.step('Clicking the pimpage link',async()=>{
        await dashBoardPage.clickpageLink(dashBoardPage.pimpagelink);
    })
    await test.step('Add Employee and save the added Employee',async()=>{
        await pimPage.clickSaveEmp(data['first-name'],data['middle-name'],data['last-name']);
        await expect(pimPage.addedEmployeeNameVerify).toHaveText(`${data['first-name']} ${data['last-name']}`);
    })
})