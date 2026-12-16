import {expect,Locator,Page} from '@playwright/test'
import {LogInPage} from '../LogIn.page'
import {DashBoardPage} from '../DashBoard.page'
import { employee, users } from '../../test-Data/testData';

export class AddEntitlementPage{

    private readonly page:Page;
    private readonly headerTitle:Locator;
    private readonly indEmpRadio:Locator;
    private readonly mulEmpRadio:Locator;
    private readonly empNameInput:Locator;
    private readonly leaveTypeDropDown:Locator;
    // private readonly leaveTypeOption:Locator;
    private readonly entitilementsInput:Locator;
    private readonly saveButton:Locator;
    private readonly cancelButton:Locator;
    private readonly rowLeaveType:Locator;
    private readonly rowDays:Locator;
    private readonly rowEntitlement:Locator;
    private readonly cnfButton:Locator;
    private readonly cancelUpdateButton:Locator;
    private readonly leaveTypeErrorMessage:Locator;
    private readonly entitilementsErrorMessage:Locator;
    private readonly empNameErroMessage:Locator;
    private readonly rowDelete:Locator;
    private readonly rowCNFDelete:Locator;










    constructor(page:Page){
        this.page = page;
        this.headerTitle = page.locator('.oxd-text').filter({hasText:'Add Leave Entitlement'});
        this.indEmpRadio = page.locator('.oxd-radio-wrapper').filter({hasText:'Individual Employee'});

        this.mulEmpRadio = page.getByLabel('Multiple Employees');
        this.empNameInput = page.getByPlaceholder('Type for hints...');
        this.empNameErroMessage = page.locator('.oxd-input-group').filter({has:page.getByPlaceholder('Type for hints...')})
                                        .locator('.oxd-input-field-error-message');
        this.leaveTypeDropDown = page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:/^Leave Type$/})})
                                        .locator('.oxd-select-text');
        this.leaveTypeErrorMessage = page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:/^Leave Type$/})})
                                        .locator('.oxd-input-field-error-message');
        this.entitilementsInput = page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:'Entitlement'})})
                                        .locator('.oxd-input');
        this.entitilementsErrorMessage = page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:'Entitlement'})})
                                        .locator('.oxd-input-field-error-message');
        this.saveButton = page.getByRole('button',{name:' Save '});
        this.cancelButton = page.getByRole('button',{name:' Cancel '});
        this.rowLeaveType=page.getByRole('row').getByRole('cell').nth(1);
        this.rowDays=page.getByRole('row').getByRole('cell').nth(5);
        this.rowDelete =page.getByRole('row').getByRole('cell').last().getByRole('button').first();
        this.rowEntitlement = page.getByRole('row').first();
        this.cnfButton = page.getByRole('button',{name:' Confirm '});
        this.rowCNFDelete = page.getByRole('button',{name:' Yes, Delete '});

        this.cancelUpdateButton = page.getByRole('button',{name:'  Cancel  '});

    }

    async addEntititlements(empName:string, leaveOption:string,entitlements:string){

        await expect(this.indEmpRadio).toBeVisible();
        await this.indEmpRadio.click();
        await this.empNameInput.fill(empName);
        await this.page.waitForTimeout(3000);
        await this.empNameInput.press('ArrowDown');
        await this.empNameInput.press('Enter');
        await this.selectleavetype(leaveOption);
        await this.fillEntitlement(entitlements);
        await this.saveEntitlement();
        await expect(this.cnfButton).toBeVisible();
        await this.cnfButton.click();
    }

    async fillEntitlement(entitilements:string){                    //  10
        await this.entitilementsInput.fill(entitilements);
    }

    async selectleavetype(leaveOption:string){                     //  CAN - Personal
        await expect(this.leaveTypeDropDown).toBeVisible();
        await this.leaveTypeDropDown.click();
        const leaveTypeOption = this.page.getByRole('option',{name:leaveOption});
        await leaveTypeOption.click();
    }

    async validateRowLeaveType(leaveType:string){
        await expect(this.rowEntitlement).toBeVisible();
        await expect(this.rowLeaveType).toBeVisible();
        await expect(this.rowLeaveType).toHaveText(leaveType);
    }

    async validateRowDays(days:string){
        await expect(this.rowEntitlement).toBeVisible();
        await expect(this.rowDays).toBeVisible();
        await expect(this.rowDays).toHaveText(days);
    }
    async headerValidations(){
        await expect(this.headerTitle).toBeVisible();
        await expect(this.headerTitle).toHaveText('Add Leave Entitlement')
    }

    async saveEntitlement(){
        await this.saveButton.click();
    }

    async validateEmpNameErrorMessage(errorMessage:string){
        await expect(this.empNameErroMessage).toBeVisible();
        await expect(this.empNameErroMessage).toHaveText(errorMessage);
    }

    async validateLeaveTypeErrorMessage(errorMessage:string){
        await expect(this.leaveTypeErrorMessage).toBeVisible();
        await expect(this.leaveTypeErrorMessage).toHaveText(errorMessage);
    }

    async validateEntitilementErrorMessage(errorMessage:string){
        await expect(this.entitilementsErrorMessage).toBeVisible();
        await expect(this.entitilementsErrorMessage).toHaveText(errorMessage);
    }

    async searchEmpEntitlements(leavetype:string){
        await this.empNameInput.fill(employee.firstName);
        await this.page.waitForTimeout(3000);
        await this.empNameInput.press('ArrowDown');
        await this.empNameInput.press('Enter');

        await this.selectleavetype(leavetype);

        await this.page.getByRole('button',{name:' Search '}).click();

        // await expect(this.rowDays).toBeVisible();
        await this.page.waitForTimeout(3000);
    }

    async deleteMatchingRows(){

        const rowCount = await this.rowDays.count();
        if(rowCount > 0){
            await this.rowDelete.click();
            await this.rowCNFDelete.click();
        }
    }

    async getRowmatching():Promise<boolean>{
        await expect(this.rowDays).toBeVisible();
        return await this.rowDays.count() > 0;
    }

    async getrowDaysLocator():Promise<number>{
        const resultFound = await this.getRowmatching();
        if(resultFound){
            return await Number(this.rowDays.textContent());
        }
        return 0;
    }



}