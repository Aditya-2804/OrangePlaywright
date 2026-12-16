import { Expect,Page,test } from "@playwright/test";
import {leavesPage} from '../Pages/Leaves/Leaves.page'
import {AddEntitlementPage} from '../Pages/Leaves/AddEntitlements.page'
import { employee } from "../test-Data/testData";
import {DashBoardPage} from '../Pages/DashBoard.page'
import { Util } from "../Utils/util";


test('Assign Leave Entitlements in OrangeHRM', async({page}) => {

    const leavePage = new leavesPage(page);
    const addEntititlementPage = new AddEntitlementPage(page);
    const dashBoardPage = new DashBoardPage(page);
    const util = new Util();

    await util.createAndDisplayEMPRow(page);
    await dashBoardPage.navigateToLeaves();

    await leavePage.headerTitleValidation();
    await leavePage.goToAddEntitleMents();

    const leaveType = 'CAN - Personal';
    const days='10'

    await addEntititlementPage.headerValidations();
    await addEntititlementPage.addEntititlements(employee.firstName,leaveType,days);

    await addEntititlementPage.validateRowDays(days);
    await addEntititlementPage.validateRowLeaveType(leaveType);
})

test('Add entitlement to an existing balance (Accumulation)', async({page}) => {

    const leavePage = new leavesPage(page);
    const addEntititlementPage = new AddEntitlementPage(page);
    const dashBoardPage = new DashBoardPage(page);
    const util = new Util();
    const leaveType = 'CAN - Personal';
    const days='10'
    const daysNext='5'

    await util.createAndDisplayEMPRow(page);
    await dashBoardPage.navigateToLeaves();
    // await leavePage.navigateToleavesPage();
    
    await leavePage.headerTitleValidation();
    await leavePage.goToEmpEntitleMents();
    await addEntititlementPage.searchEmpEntitlements(leaveType);
    await addEntititlementPage.deleteMatchingRows();
    // await leavePage.goToAddEntitleMents();


    

    // await addEntititlementPage.headerValidations();
    await leavePage.goToAddEntitleMents();
    await addEntititlementPage.addEntititlements(employee.firstName,leaveType,days);

    await page.waitForTimeout(3000);
    await leavePage.goToAddEntitleMents();
    await addEntititlementPage.addEntititlements(employee.firstName,leaveType,daysNext);


    await addEntititlementPage.validateRowDays('15');
    await addEntititlementPage.validateRowLeaveType(leaveType);
// })

// test('Submit form with all required fields blank', async({page}) => {

//     const leavePage = new leavesPage(page);
//     const addEntititlementPage = new AddEntitlementPage(page);
//     const dashBoardPage = new DashBoardPage(page);
//     const util = new Util();

//     await util.createAndDisplayEMPRow(page);
//     await dashBoardPage.navigateToLeaves();

//     await leavePage.headerTitleValidation();
//     await leavePage.goToAddEntitleMents();

//     await addEntititlementPage.headerValidations();
//     await addEntititlementPage.saveEntitlement();

//     await addEntititlementPage.validateEmpNameErrorMessage('Required');
//     await addEntititlementPage.validateEntitilementErrorMessage('Required');
//     await addEntititlementPage.validateLeaveTypeErrorMessage('Required');

})

test('Non-numeric characters in Entitlement field', async({page}) => {

    const leavePage = new leavesPage(page);
    const addEntititlementPage = new AddEntitlementPage(page);
    const dashBoardPage = new DashBoardPage(page);
    const util = new Util();

    await util.createAndDisplayEMPRow(page);
    await dashBoardPage.navigateToLeaves();

    await leavePage.headerTitleValidation();
    await leavePage.goToAddEntitleMents();

    await addEntititlementPage.headerValidations();
    await addEntititlementPage.fillEntitlement('asde34');

    await addEntititlementPage.validateEntitilementErrorMessage('Should be a number with upto 2 decimal places');

    
})