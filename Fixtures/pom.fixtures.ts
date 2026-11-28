import {test as BaseTest} from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import { DashBoard } from '../Pages/DashBoardPage';
import {  UserPage } from '../Pages/UserPage';
import { PimPage } from '../Pages/PimPage';

export type pomfixtures={
    loginPage:LoginPage;
    dashBoardPage:DashBoard;
    userPage:UserPage;
    linkPage:DashBoard;
    pimPage: PimPage;

}

export const test=BaseTest.extend<pomfixtures>({
    loginPage:async({page},use)=>{
        
        await use(new LoginPage(page));

    },
    dashBoardPage:async({page},use)=>{
        await use(new DashBoard(page));
    },

    userPage:async({page},use)=>{
        await use(new UserPage(page))
    },
    linkPage:async({dashBoardPage},use)=>{
        await use(dashBoardPage);
    },
    pimPage:async({page},use)=>{
        await use(new PimPage(page));

    }

})





    
