import { expect, Expect, Locator, Page } from "@playwright/test";
import { employee,employee1 } from "../../test-Data/testData";

export class AddEmployee{

    private readonly page:Page;
    private readonly fName:Locator;
    private readonly mName:Locator;
    private readonly lName:Locator;
    private readonly employeeId:Locator;
    private readonly saveButton:Locator;
    private readonly headerTitle:Locator;
    private readonly cancelbutton:Locator;
    private readonly createLoginToggle:Locator;
    private readonly usernameInput:Locator;
    private readonly passwordinput:Locator;
    private readonly confirmPasswordInput:Locator;
    private readonly addEmployeeLabel:Locator;
    private readonly userIdErrorMsg:Locator;

    constructor(page:Page){
        this.page = page;
        this.fName= page.getByPlaceholder('First Name');
        this.mName = page.getByPlaceholder('Middle Name');
        this.lName = page.getByPlaceholder('Last Name');
        this.employeeId = page.locator('.oxd-input-group').filter({ has: page.locator('label', { hasText: 'Employee Id' }) })
                                                            .locator('input');
        this.saveButton  = page.getByRole('button',{name: ' Save '});
        this.cancelbutton = page.getByRole('button',{name:' Cancel '});
        this.createLoginToggle = page.locator('.oxd-switch-wrapper');
        this.usernameInput = page.locator('.oxd-input-group').filter({ has: page.locator('label', { hasText: /^Username$/ }) })
                                                                .getByRole('textbox');
        this.passwordinput = page.locator('.oxd-input-group').filter({ has: page.locator('label', { hasText: /^Password$/ }) })
                                                                .getByRole('textbox');
        this.confirmPasswordInput = page.locator('.oxd-input-group').filter({ has: page.locator('label', { hasText: /^Confirm Password$/ }) })
                                                                .getByRole('textbox');
        this.addEmployeeLabel = page.getByRole('heading', {name:'Add Employee'});
        this.headerTitle = page.getByRole('heading',{name:'Add Employee'});
        this.userIdErrorMsg = page.locator('span.oxd-input-field-error-message', {
                                    hasText: 'Employee Id already exists',});;
    }

    async addEmployeewithoutLogIn(){
        await expect(this.addEmployeeLabel).toBeVisible();
        console.log("Adding Information for UserName: "+employee.firstName);
        await this.fName.fill(employee.firstName);
        await this.mName.fill(employee.middleName);
        await this.lName.fill(employee.LastName);
        console.log('Clicking Save button')
        await this.saveButton.click();
        console.log('Saving Usre Information without logIn')
        // await this.page.waitForLoadState('load');
    }

    async addEmployeewithEmpId(empId:string){
        await expect(this.addEmployeeLabel).toBeVisible();
        console.log("Adding Information for UserName: "+employee.firstName);
        await this.fName.fill(employee.firstName);
        await this.mName.fill(employee.middleName);
        await this.employeeId.fill(empId);
        await this.lName.fill(employee.LastName);
        console.log('Clicking Save button')
        await this.saveButton.click();
        console.log('Saving Usre Information without logIn');
        await this.page.waitForTimeout(3000);
    }

    async validateEmpIdErrorMessage(){
        await this.page.waitForTimeout(2000);
        console.log('Validating for the duplicate Employee Id')
        await expect(this.userIdErrorMsg).toBeVisible();
        await expect(this.userIdErrorMsg).toHaveText('Employee Id already exists');
    }

     async addEmployeewithBlankValues(){
        await expect(this.addEmployeeLabel).toBeVisible();
        console.log("Adding Information for UserName: "+employee.firstName+" with Blank Last name");
        await this.fName.fill(employee.firstName);
        await this.mName.fill(employee.middleName);
        await this.lName.fill(" ");
        console.log('Clicking Save button')
        await this.saveButton.click();
        console.log('Saving Usre Information without logIn')
        
        // await this.page.waitForLoadState('load');
    }

    async headerTitleValidation(){
        console.log('Validating the Header Title To be : Add Employee ')
        await expect(this.headerTitle).toBeVisible();
    }

    async addEmployeeWithLogIn(){
        await expect(this.addEmployeeLabel).toBeVisible();

        console.log('Filling Employee Details for Employee: '+employee.firstName);
        await this.fName.fill(employee.firstName);
        await this.mName.fill(employee.middleName);
        await this.lName.fill(employee.LastName);
        await this.employeeId.fill(employee.employeeId);

        await this.createLoginToggle.click();
        console.log('Create Login Details clicked');

        await expect(this.usernameInput).toBeVisible();

        console.log('Filling credentials for username: '+employee.userName);
        await this.usernameInput.fill(employee.userName);
        await this.passwordinput.fill(employee.password);
        await this.confirmPasswordInput.fill(employee.password);
        const currentUrl = await this.page.url();

        await this.saveButton.click();
        console.log('Save button clicked')

        await this.page.waitForTimeout(5000);
        await expect(this.page).not.toHaveURL(currentUrl);
    }

       async addEmployee1WithLogIn(firstName:string, middleName:string, LastName:string,employeeId:string,userName:string,password:string){
        await expect(this.addEmployeeLabel).toBeVisible();

        console.log('Filling Employee Details for Employee: '+firstName);
        await this.fName.fill(firstName);
        await this.mName.fill(middleName);
        await this.lName.fill(LastName);
        await this.employeeId.fill(employeeId);

        await this.createLoginToggle.click();
        console.log('Create Login Details clicked');

        await expect(this.usernameInput).toBeVisible();

        console.log('Filling credentials for username: '+userName);
        await this.usernameInput.fill(userName);
        await this.passwordinput.fill(password);
        await this.confirmPasswordInput.fill(password);
        const currentUrl = await this.page.url();

        await this.saveButton.click();
        console.log('Save button clicked')

        await this.page.waitForTimeout(5000);
        // await expect(this.page).not.toHaveURL(currentUrl);
    }

    async createEmployeeWithUnmatchedPass(){

        await expect(this.addEmployeeLabel).toBeVisible();
        console.log('Filling Employee Details for Employee: '+employee.firstName);
        await this.fName.fill(employee.firstName);
        await this.mName.fill(employee.middleName);
        await this.lName.fill(employee.LastName);

        await this.createLoginToggle.click();
        console.log('Create Login Details clicked');

        await expect(this.usernameInput).toBeVisible();
        console.log('Adding mismatched Passwordsfor username: '+employee.userName);
        await this.usernameInput.fill(employee.userName);
        await this.passwordinput.fill(employee.password);
        await this.confirmPasswordInput.fill(employee.userName);

        const currentUrl = await this.page.url();
        await this.saveButton.click();
        console.log('Save button clicked');

        await this.page.waitForTimeout(5000);
        await expect(this.page).not.toHaveURL(currentUrl);

    }

    async getEmployeeID():Promise<string>{
        return await this.employeeId.inputValue() ?? '';
    }

}