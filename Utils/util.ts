import { Expect,test,Page } from "@playwright/test";
import {PIMPage} from '../Pages/PIM/PIM.page'
import {EmployeeList} from '../Pages/PIM/EmployeeList.page'
import {AddEmployee} from '../Pages/PIM/AddEmployee.page'
import { employee,employee1,users } from "../test-Data/testData";
import {leavesPage} from '../Pages/Leaves/Leaves.page'
import { DashBoardPage } from "../Pages/DashBoard.page";
import { LogInPage } from "../Pages/LogIn.page";
import { AddEntitlementPage } from "../Pages/Leaves/AddEntitlements.page";


export class Util{


    constructor(){
        
    }

    async createAndDisplayEMPRow(page:Page) {
        
    const pimpage= new PIMPage(page);
    const employeeDetails = new EmployeeList(page);
    const addEmployee = new AddEmployee(page);
        
    // Search the EmployeeID first if not found add New EMP
    await pimpage.navigateToPIMPage();
    // await pimpage.addEmployeeClick();
    // await addEmployee.addEmployeewithEmpId(employee.employeeId);
    
    await pimpage.employeeListClick();
    await employeeDetails.searchByEmpoyeeID(employee.employeeId);
    const isRowFound = await employeeDetails.rowCountMatchingUsreName();
            
    if(!isRowFound){
        await pimpage.addEmployeeClick();
        await addEmployee.addEmployeewithEmpId(employee.employeeId);
        await pimpage.employeeListClick();
        await employeeDetails.searchByEmpoyeeID(employee.employeeId);            
    }  

    }

    
    async createemployee1withLogIn(page:Page){
    
    const pimpage= new PIMPage(page);
    const dashPage = new DashBoardPage(page);
    const employeeDetails = new EmployeeList(page);
    const addEmployee = new AddEmployee(page);
        
    // Search the EmployeeID first if not found add New EMP
    await pimpage.navigateToPIMPage();

    await pimpage.addEmployeeClick();
    await addEmployee.addEmployee1WithLogIn(employee1.firstName, employee1.middleName, employee1.LastName, employee1.employeeId, employee1.userName,employee1.password);

    await dashPage.logOut();

    }

    async employeeAddEntitlements(page:Page){
        
        const pimpage= new PIMPage(page);
        const dashPage = new DashBoardPage(page);
        const employeeDetails = new EmployeeList(page);
        const addEmployee = new AddEmployee(page);
        const leavePage = new leavesPage(page);
        const addEntPage = new AddEntitlementPage(page)

        await leavePage.navigateToleavesPage();
        await leavePage.goToAddEntitleMents();

        await addEntPage.headerValidations();
        await addEntPage.addEntititlements(employee1.firstName, 'CAN - Personal', '5');

        await page.waitForTimeout(3000);
        await addEntPage.validateRowLeaveType('CAN - Personal');
        await dashPage.logOut();


    }

}