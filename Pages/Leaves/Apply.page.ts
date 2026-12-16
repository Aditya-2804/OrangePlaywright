import {expect,Locator,Page} from '@playwright/test'
import {LogInPage} from '../LogIn.page'
import {DashBoardPage} from '../DashBoard.page'
import { users } from '../../test-Data/testData';

export class AppplyLeavePage{


    private readonly page:Page;
    private readonly headerTitle:Locator;
    private readonly leaveTypeDropDown:Locator;
    private readonly leaveTypeOption:Locator;
    private readonly fromDateInput:Locator;
    private readonly toDateInput:Locator;
    private readonly commentInput:Locator;
    private readonly leaveBalanceText:Locator;
    private readonly applyButton:Locator;


    constructor(page:Page){
        this.page = page;
        this.headerTitle = page.getByRole('heading',{name:'Apply Leave',level:6})
        this.leaveTypeDropDown = page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:'Leave Type'})})
                                        .locator('.oxd-select-text');
        this.leaveTypeOption =page.getByRole('option',{name:''});       
        this.fromDateInput= page.getByPlaceholder('yyyy-dd-mm').first();
        this.toDateInput= page.getByPlaceholder('yyyy-dd-mm').last();
        this.commentInput = page.locator('.oxd-textarea');
        this.leaveBalanceText = page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:'Leave Balance'})})
                                        .locator('.oxd-text');
        this.applyButton = page.getByRole('button',{name:' Apply '})
    }

    async selectLeaveType(leaveType:string){                //  US - Vacation
        await expect(this.leaveTypeDropDown).toBeVisible();
        await this.leaveTypeDropDown.click();
        await this.page.getByRole('option',{name:leaveType}).click(); 
    }

    async headervalidation(){
        await expect(this.headerTitle).toBeVisible();
        await expect(this.headerTitle).toHaveText('Apply Leave');
    }

    async addFromToDates(fromDate:string, toDate:string){
        await expect(this.fromDateInput).toBeVisible();

        await this.fromDateInput.fill(fromDate);
        await this.toDateInput.fill(toDate);
    }

    async addComment(comment:string){
        await expect(this.commentInput).toBeVisible();

        await this.commentInput.fill(comment);
    }

    async getLeveBalanceTest(){
        await expect(this.leaveBalanceText).toBeVisible();

        return this.leaveBalanceText.textContent();
        
    }

    async applyClick(){
        await expect(this.applyButton).toBeVisible();
        await this.applyButton.click()
    }

    async ApplyLeave(leaveType:string,fromDate:string, toDate:string, comment:string ){

        await expect(this.leaveTypeDropDown).toBeVisible();
        await this.leaveTypeDropDown.click();
        await this.page.getByRole('option',{name:leaveType}).click(); 
        await this.fromDateInput.fill(fromDate);
        await this.toDateInput.fill(toDate);
        await this.toDateInput.clear();
        await this.toDateInput.fill(toDate);
        await this.commentInput.fill(comment);

        await this.applyButton.click()
    }

}