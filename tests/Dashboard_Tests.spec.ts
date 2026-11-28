import { log } from 'node:console';
import {test} from '../Fixtures/Hooks.fixtures'
import { expect } from '@playwright/test'
test.use({storageState:{
    cookies:[],
    origins:[]
}
})
test('Verify valid Login credentials and lefthandpanel using visual testing',{
    tag:['@VISUALTESTING'],
    annotation:{
        type:'Visual Test case',
        description:'Asserting visually'
    }
},async({gotourl,loginPage,dashBoardPage})=>{
const username=process.env.USERNAME!;
const password=process.env.PASSWORD!;
await loginPage.clickLogin(username,password);
await test.step('verifying the logo and left hand panel visually using the screen shot',async()=>{
    await expect(dashBoardPage.hrmlogo).toHaveScreenshot('OrangeHRMLogo.png');
    await expect(dashBoardPage.leftNavPanel).toHaveScreenshot('LeftNavPanel.png');
})

})