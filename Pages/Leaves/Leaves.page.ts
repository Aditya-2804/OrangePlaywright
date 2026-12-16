import {expect,Locator,Page} from '@playwright/test'
import {LogInPage} from '../LogIn.page'
import {DashBoardPage} from '../DashBoard.page'
import { users } from '../../test-Data/testData';

export class leavesPage{

    private readonly page:Page;
    private readonly entitlements:Locator;
    private readonly addEntitlement:Locator;
    private readonly employmentEntitlement:Locator;
    private readonly myEntitlement:Locator;
    private readonly apply:Locator;
    private readonly leaveList:Locator;
    private readonly myLeaves:Locator;
    private readonly headerTitle:Locator;

    constructor(page:Page){
        this.page = page;
        this.entitlements = page.locator('.oxd-topbar-body-nav-tab',{hasText:'Entitlements'});
        // this.entitlements = page.getByRole('listitem',{name:'Entitlements'});

        this.apply= page.getByRole('link',{name:'Apply'});
        // this.apply= page.getByRole('listitem',{name:'Apply'});

        this.leaveList= page.getByRole('link',{name:'Leave List'});
        this.myLeaves= page.getByRole('link',{name:'My Leave'});
        this.addEntitlement = page.getByRole('menuitem').filter({hasText:'Add Entitlements'});
        this.employmentEntitlement = page.getByRole('menuitem').filter({hasText:'Employee Entitlements'});
        this.myEntitlement = page.getByRole('menuitem').filter({hasText:'My Entitlements'});
        this.headerTitle = page.getByRole('heading',{name:'Leave',level:6})
    }

    async navigateToleavesPage(){
        const logInPage = new LogInPage(this.page);
        await logInPage.navigateToLogin();
        // await logInPage.logIn(users.valid.username,users.valid.password);
        const dashBoardPage = new DashBoardPage(this.page);
        const dashBoardTitle = await dashBoardPage.dashBoardHeaderTitle();
        await expect(dashBoardTitle).toEqual('Dashboard');
        await dashBoardPage.navigateToLeaves();
        await expect(this.headerTitle).toBeVisible();
    }

    async headerTitleValidation(){
        await expect(this.headerTitle).toBeVisible();
        await expect(this.headerTitle).toContainText('Leave')
    }

    async goToAddEntitleMents(){
        await this.entitlements.click();
        await this.addEntitlement.click();
    }

    async goToEmpEntitleMents(){
        await this.entitlements.click();
        await this.employmentEntitlement.click();
    }

    async goToMyEntitleMents(){
        await this.entitlements.click();
        await this.myEntitlement.click();
    }

    async goToApply(){
        await expect(this.apply).toBeVisible();
        await this.apply.click();
    }

    async goToLeaveList(){
        await this.leaveList.click();
    }

    async goToMyLeave(){
        await this.myLeaves.click();
    }
}
