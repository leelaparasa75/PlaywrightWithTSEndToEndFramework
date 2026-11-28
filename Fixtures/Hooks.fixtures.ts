import {test as baseTest} from './pom.fixtures';


type Hooksfixtures={
    gotourl:void;
    logout:void;
    }

export const test=baseTest.extend< Hooksfixtures>({
        gotourl:async({loginPage},use)=>{
            await loginPage.gotolink();
            await use();
        },
        logout:async({userPage}, use)=>{
            await use();
            userPage.clicklogout();
        }
    }
)

