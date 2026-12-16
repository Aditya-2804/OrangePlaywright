import {expect, Locator, Page} from '@playwright/test'

export class MyPleavesPage{

    private readonly page:Page;
    private readonly  headerTitle:Locator;
    private readonly  fromDateInput:Locator;
    private readonly  toDateInput:Locator;
    private readonly  leaveTypeDropDown:Locator;
    private readonly  leaveTypeOption:Locator;
    private readonly  searchButton:Locator;
    private readonly  leaveStatusDD:Locator;
    private readonly  leaveStatusOptions:Locator;
    private readonly  rowFirst:Locator;
    private readonly  rowDays:Locator;
    private readonly  rowStatus:Locator;




    constructor(page:Page){
        this.page = page;
        this.headerTitle = page.getByRole('heading',{name:'My Leave List',level:5});
        this.fromDateInput= page.getByPlaceholder('yyyy-dd-mm').first();
        this.toDateInput= page.getByPlaceholder('yyyy-dd-mm').last();
        this.leaveTypeDropDown = page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:'Leave Type'})})
                                        .locator('.oxd-select-text');
        this.leaveTypeOption =page.getByRole('option',{name:''});
        this.searchButton = page.getByRole('button',{name:' Search '});
        this.leaveStatusDD = page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:'Show Leave with Status'})})
                                        .locator('.oxd-select-text');
        this.leaveStatusOptions = page.getByRole('option',{name:''});
        this.rowFirst = page.locator('.oxd-table-body').getByRole('row').first();
        this.rowDays = page.locator('.oxd-table-body').getByRole('row').nth(0).getByRole('cell').nth(5);
        this.rowStatus = page.locator('.oxd-table-body').getByRole('row').nth(0).getByRole('cell').nth(6);
    }

    async headerTitleValidation(){
        await expect(this.headerTitle).toBeVisible()
    }

    async fillFromToDates(fromDate:string, toDate:string){
        await expect(this.fromDateInput).toBeVisible();
        await this.fromDateInput.fill(fromDate);
        await this.toDateInput.fill(toDate);
    }

    async selectLeaveType(leaveType:string){
        await expect(this.leaveTypeDropDown).toBeVisible();
        await this.leaveTypeDropDown.click();
        await this.page.getByRole('option',{name:leaveType}).click();
    }

    async selectLeaveStatus(leaveStatus:string){
        await expect(this.leaveStatusDD).toBeVisible();
        await this.leaveStatusDD.click();
        await this.page.getByRole('option',{name:leaveStatus}).click();
    }

    async search(){
        await expect(this.searchButton).toBeVisible();
        await this.searchButton.click();
    }

    async searchLeaveList(fromDate:string, toDate:string, leaveType:string, leaveStatus:string){

         await expect(this.fromDateInput).toBeVisible();
        await this.fromDateInput.fill(fromDate);
        await this.toDateInput.fill(toDate);

        await this.leaveTypeDropDown.click();
        await this.page.getByRole('option',{name:leaveType}).click();  
        
        await this.leaveStatusDD.click();
        await this.page.getByRole('option',{name:leaveStatus}).click();

        await this.searchButton.click();
    }

}