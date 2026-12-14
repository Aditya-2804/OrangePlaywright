import { Expect, test, Page, expect } from "@playwright/test";
import { PIMPage } from "../Pages/PIM/PIM.page";
import { AddEmployee } from "../Pages/PIM/AddEmployee.page";
import {EmployeeList} from "../Pages/PIM/EmployeeList.page";
import { employee, users } from "../test-Data/testData";
import { DashBoardPage } from "../Pages/DashBoard.page";
import { LogInPage } from "../Pages/LogIn.page";



test('Create a new employee with login credentials enable', async({page}) => {
    
    const pimpage= new PIMPage(page);
    await pimpage.navigateToPIMPage();
    await pimpage.addEmployeeClick();
    const addEmployee = new AddEmployee(page);
    await addEmployee.headerTitleValidation();
    await addEmployee.addEmployeeWithLogIn();

})

test('Reject duplicate Employee ID or mismatched passwords', async({page}) => {

    const pimpage= new PIMPage(page);
    await pimpage.navigateToPIMPage();
    await pimpage.addEmployeeClick();
    const addEmployee = new AddEmployee(page);
    await addEmployee.headerTitleValidation();
    const employeeId = await addEmployee.getEmployeeID();
    await addEmployee.createEmployeeWithUnmatchedPass();    //Do some validations(Error) 
    
})

test('Create employee without login details enabled', async({page}) => {
    const pimpage= new PIMPage(page);
    await pimpage.navigateToPIMPage();
    await pimpage.addEmployeeClick();
    const addEmployee = new AddEmployee(page);
    await addEmployee.headerTitleValidation();
    await addEmployee.addEmployeewithoutLogIn();
    const employeeDetails = new EmployeeList(page);
    await page.waitForTimeout(10000);
    await employeeDetails.validateUserNameFromDetails(employee.firstName);
})


test('Verify newly created user can log in when Status is Enabled', async({page}) => {
    
    const dashBoard= new DashBoardPage(page);
    const logIn = new LogInPage(page);    
    const pimpage= new PIMPage(page);
    const addEmployee = new AddEmployee(page);

    await pimpage.navigateToPIMPage();
    await pimpage.addEmployeeClick();
    await addEmployee.headerTitleValidation();
    await addEmployee.addEmployeeWithLogIn();
    await dashBoard.logOut();
    await logIn.logIn(employee.userName,employee.password);
    await expect(dashBoard.dashBoardHeaderTitle()).toEqual('Dashboard');

})


test('Reject submission with duplicate Employee ID', async({page}) => {
    // Getting the Employee ID from the row
    
    const pimpage= new PIMPage(page);
    const employeeDetails = new EmployeeList(page);
    const addEmployee = new AddEmployee(page);

    await pimpage.navigateToPIMPage();
    await pimpage.employeeListClick();
    const employeeId = await employeeDetails.getFirstRowEmpID();

    await pimpage.addEmployeeClick();
    await addEmployee.addEmployeewithEmpId(employeeId);
    await addEmployee.validateEmpIdErrorMessage();

})

test('Reject submission when mandatory fields are blank',async({page}) => {

     const pimpage= new PIMPage(page);
    await pimpage.navigateToPIMPage();
    await pimpage.addEmployeeClick();
    const addEmployee = new AddEmployee(page);
    await addEmployee.headerTitleValidation();
    // const employeeId = await addEmployee.getEmployeeID();
    await addEmployee.addEmployeewithBlankValues();
    await page.waitForTimeout(2000);
    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/pim/addEmployee');
    
})
