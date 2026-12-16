import {expect, Locator, Page} from "@playwright/test"
import {employee } from '../../test-Data/testData'
import {PIMPage} from "../PIM/PIM.page"
import {AddEmployee } from "../PIM/AddEmployee.page"


export class EmployeeList{

    private readonly page:Page;
    private readonly employeeNameInput:Locator;
    private readonly employeeIDInput:Locator;
    private readonly searchButton:Locator;
    private readonly resetButton:Locator;
    private readonly empRow:Locator
    private readonly rowEmpID:Locator;
    private readonly rowEmpName:Locator;
    private readonly rowEditButton:Locator;
    private readonly rowDeleteButton:Locator;
    private readonly rowdeleteCnf:Locator;
    private readonly userNameEMPDetails:Locator;

    constructor(page:Page){
        this.page = page;
        this.employeeNameInput = page.getByPlaceholder('Type for hints...').first();
        this.employeeIDInput = page.locator('.oxd-input-group')
                                    .filter({ has: page.locator('label', { hasText: 'Employee Id' }) })
                                    .locator('input');
        this.searchButton = page.getByRole('button',{name:' Search '});
        this.resetButton = page.getByRole('button',{name:' Reset '});
        this.rowEmpID = page.getByRole('row').nth(1).getByRole('cell').nth(1);
        this.rowEmpName = page.getByRole('row').nth(1).getByRole('cell').nth(2);
        // this.rowEmpName = page.getByRole('row').filter({has: page.getByRole('cell').nth(2)});
        this.rowEditButton = page.getByRole('row').filter({has:page.getByRole('button').nth(1)});
        // this.rowEditButton = page.getByRole('row').filter({has:page.getByRole('button').nth(1)});
        this.rowDeleteButton = page.getByRole('row').nth(1).getByRole('cell').last().getByRole('button').last();
        // this.rowDeleteButton = page.getByRole('row').filter({has:page.getByRole('button').last()});
        this.empRow = page.getByRole('row').nth(1);
        this.userNameEMPDetails = page.locator('.orangehrm-edit-employee-name').getByRole('heading',{level:6});
        this.rowdeleteCnf = page.getByRole('button',{name:' Yes, Delete '});
    }

    async searchByEmpoyeeID(employeeID:string){
        
        await expect(this.employeeNameInput).toBeVisible();
        // await this.employeeNameInput.fill(employee.firstName + employee.LastName);
        await this.employeeIDInput.fill(employeeID);
        await this.searchButton.click();
        // await expect(this.rowEmpName).toBeVisible();

    }

    async editEMPDetails(){
        await expect(this.empRow).toBeVisible();
        await this.rowEditButton.click();
    }

    async deleteEmployeeRow(){
        await expect(this.empRow).toBeVisible();
        await this.rowDeleteButton.click();
        await this.rowdeleteCnf.click();
        await this.page.waitForTimeout(2000);
    }

    getempRow():Locator{
        return this.empRow;
    }

    async resetButtonClick(){
        await this.resetButton.click();
    }

    async getemployeeNameInputLocator():Promise<Locator>{
        return this.employeeNameInput;
    }
    
    async getrowEmpNameLocator():Promise<Locator>{
        return this.rowEmpName;
    }

    async searchByEmpoyeeName(employeeName:string){
        
        await expect(this.employeeNameInput).toBeVisible();
        // await this.employeeNameInput.fill(employee.firstName + employee.LastName);
        await this.employeeNameInput.fill(employeeName);
        await this.searchButton.click();
        // await this.empRow.waitFor({state:'visible'});
        // await expect(this.empRow).toBeVisible();

    }

    async waitForRows(){
        await this.empRow.waitFor({state:'visible'});
        await expect(this.empRow).toBeVisible();
    }

    async rowCountMatchingUsreName():Promise<boolean>{
        await this.page.waitForTimeout(3000);
        return await this.rowEmpName.count() > 0;
    }

    async getFirstRowEmpID():Promise<string>{
        return (await this.rowEmpID.innerText()) ?? " ";
    }

    async getFirstRowEmpName():Promise<string>{
        return (await this.rowEmpName.innerText()) ?? " ";
    }

    async validateEmployee(employeeID:string){
        
        await expect(this.empRow).toBeVisible();
        await expect(this.rowEmpID.textContent()).toEqual(employeeID);
        await expect(this.rowEmpName.textContent).toContainEqual(employee.firstName);

    }

    async validateUserNameFromDetails(userName:string){
        await expect(this.userNameEMPDetails).toContainText(userName,{timeout:10000});
    }

    async addNewEmployee(){
         const pimpage= new PIMPage(this.page);
            await pimpage.navigateToPIMPage();
            await pimpage.addEmployeeClick();
            const addEmployee = new AddEmployee(this.page);
            await addEmployee.headerTitleValidation();
            await addEmployee.addEmployeewithoutLogIn();
            const employeeDetails = new EmployeeList(this.page);
            await this.page.waitForTimeout(7*1000);
    }
    

}