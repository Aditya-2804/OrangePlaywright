import { Expect,test,Page } from "@playwright/test";
import { Util } from "../Utils/util";
import { leavesPage } from "../Pages/Leaves/Leaves.page";
import {AppplyLeavePage} from '../Pages/Leaves/Apply.page'
import {LogInPage} from '../Pages/LogIn.page';
import { AddEntitlementPage } from "../Pages/Leaves/AddEntitlements.page";
import { employee1 } from "../test-Data/testData";
import { DashBoardPage } from "../Pages/DashBoard.page";


test('Apply for a leave', async({page}) => {
    
    const util = new Util();
    const leavePage = new leavesPage(page);
    const applyPage = new AppplyLeavePage(page);
    const logInPage = new LogInPage(page);
    const dashBoard = new DashBoardPage(page);
    const addEntititlements = new AddEntitlementPage(page);


    // create a user with LogIn credentials
    await util.createemployee1withLogIn(page);

    // add Entitlements to this account from Admin Account
    await util.employeeAddEntitlements(page);

    //Apply for leave
    await page.waitForTimeout(3000);
    await logInPage.logIn(employee1.userName,employee1.password);
    await dashBoard.dashBoardHeaderTitle();
    await dashBoard.navigateToLeaves();
    
    await leavePage.goToApply();

    await applyPage.headervalidation();
    await applyPage.ApplyLeave('CAN - Personal', '2027-01-01','2027-04-01','Visiting my family offshore for 20 days');
    await page.waitForTimeout(3000);

})

test('test', async({page}) => {
    const leavepage = new leavesPage(page);
    const applyleavepage = new AppplyLeavePage(page);

    
    await leavepage.navigateToleavesPage();
    await leavepage.goToApply();

    await applyleavepage.headervalidation();
    await applyleavepage.ApplyLeave('CAN - Personal', '2027-01-01','2027-04-01','Visiting my family offshore for 20 days');



})