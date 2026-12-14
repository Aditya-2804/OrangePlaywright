import {expect, Locator, Page} from '@playwright/test'
import {LogInPage} from '../LogIn.page'
import {DashBoardPage} from '../DashBoard.page'
import { users } from '../../test-Data/testData';

export class PIMPage{

    private readonly page: Page;
    private readonly addEmployeeLink:Locator;
    private readonly employeeListLink:Locator;
    private readonly headerTitle:Locator;

    constructor(page:Page){
        this.page = page;
        this.addEmployeeLink=page.getByRole('link',{name:'Add Employee'});
        this.employeeListLink = page.getByRole('link',{name:'Employee List'});
        this.headerTitle = page.getByRole('heading',{name:'PIM'});
    }

    async navigateToPIMPage(){
        const logInPage = new LogInPage(this.page);
        await logInPage.navigateToLogin();
        await logInPage.logIn(users.valid.username,users.valid.password);
        const dashBoardPage = new DashBoardPage(this.page);
        const dashBoardTitle = await dashBoardPage.dashBoardHeaderTitle();
        await expect(dashBoardTitle).toEqual('Dashboard');
        await dashBoardPage.navigateToPIM();
        await expect(this.headerTitle).toBeVisible();

    } 

    async PIMHeaderTitle(){

    }

    async addEmployeeClick(){
        await this.addEmployeeLink.click();
        console.log('Add Employee Clicked')
        await this.page.waitForLoadState('networkidle');
    }

    
    async employeeListClick(){
        await this.employeeListLink.click();
        console.log('Employee List Clicked')
        await this.page.waitForLoadState('networkidle');
        await expect(this.page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');

    }
}