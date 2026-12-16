import { expect, Expect, Locator, Page, test } from "@playwright/test"; 
import {PIMPage} from '../Pages/PIM/PIM.page'
import {EmployeeList} from '../Pages/PIM/EmployeeList.page'
import {AddEmployee} from '../Pages/PIM/AddEmployee.page'
import { employee } from "../test-Data/testData";


test('Search employee by Employee ID and verify grid result',async({page})=>{

        const pimpage= new PIMPage(page);
        const employeeDetails = new EmployeeList(page);
        const addEmployee = new AddEmployee(page);
    
        // Search the EmployeeID first if not found add New EMP
        await pimpage.navigateToPIMPage();
        await pimpage.addEmployeeClick();
        await addEmployee.addEmployeewithEmpId(employee.employeeId);

        await pimpage.employeeListClick();
        await employeeDetails.searchByEmpoyeeID(employee.employeeId);
        const employeeId = await employeeDetails.getFirstRowEmpID();
        await expect(employeeId).toEqual(employee.employeeId)

})

test('Search with a non-existent Employee ID',async({page})=> {

})

test('Search Employee ID with leading/trailing whitespace',async({page})=> {

})

test('Search employee by Employee Name autocomplete and reset filters',async({page})=>{
        const pimpage= new PIMPage(page);
        const employeeDetails = new EmployeeList(page);
        const addEmployee = new AddEmployee(page);
    
        // Search the EmployeeID first if not found add New EMP
        await pimpage.navigateToPIMPage();
        // await pimpage.addEmployeeClick();
        // await addEmployee.addEmployeewithEmpId(employee.employeeId);

        await pimpage.employeeListClick();
        await employeeDetails.searchByEmpoyeeName(employee.firstName);
        const isRowFound = await employeeDetails.rowCountMatchingUsreName();
        
        if(!isRowFound){
            await pimpage.addEmployeeClick();
            await addEmployee.addEmployeewithEmpId(employee.employeeId);
            await pimpage.employeeListClick();
            await employeeDetails.searchByEmpoyeeName(employee.firstName);
            
        }

        await page.waitForTimeout(2000);
        await expect(await employeeDetails.getrowEmpNameLocator()).toContainText(employee.firstName);

        // const employeeId = await employeeDetails.getFirstRowEmpID();
        // await expect(employeeId).toEqual(employee.employeeId);
        await employeeDetails.resetButtonClick();
        const employeeNameInput:Locator = await employeeDetails.getemployeeNameInputLocator();
        await expect(employeeNameInput).toHaveText('');

})