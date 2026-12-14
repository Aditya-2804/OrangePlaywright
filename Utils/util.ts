import { Expect,test,Page } from "@playwright/test";
import {PIMPage} from '../Pages/PIM/PIM.page'
import {EmployeeList} from '../Pages/PIM/EmployeeList.page'
import {AddEmployee} from '../Pages/PIM/AddEmployee.page'
import { employee } from "../test-Data/testData";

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
}