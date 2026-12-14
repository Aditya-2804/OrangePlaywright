import { expect, Expect, Locator, Page } from "@playwright/test";

export class DashBoardPage{

    private readonly page: Page;
    private readonly adminLink:Locator;
    private readonly PIMLink:Locator;
    private readonly leavesLink:Locator;
    private readonly timeLink:Locator;
    private readonly dashBoardLink:Locator;
    private readonly searchInput:Locator;
    private readonly profileDropdown:Locator;
    private readonly logoutOption:Locator;       //href="/web/index.php/auth/logout"
    private readonly headerTitle:Locator;

    constructor(page:Page){
        this.page = page;

        this.adminLink = page.getByRole('link',{name:'Admin'});
        this.PIMLink = page.getByRole('link',{name:'PIM'});
        this.leavesLink = page.getByRole('link',{name:'Leave'});
        this.timeLink = page.getByRole('link',{name:'Time'});
        this.dashBoardLink = page.getByRole('link',{name:'Dashboard'});
        this.searchInput = page.getByPlaceholder('Search');
        this.profileDropdown = page.getByAltText('profile picture').first();
        // this.logoutOption = page.getByRole('link',{name:'Logout'});
        this.logoutOption = page.getByRole('menuitem').filter({hasText:'Logout'});
        this.headerTitle = page.locator('h6').filter({hasText:'Dashboard'})
    }

    async navigateToPIM(){
        console.log("DashBoard Page");
        await this.PIMLink.click();
        console.log("Navigating to PIM Page");
        await this.page.waitForURL('**/pim/**');
    }

    async navigateToAdmin(){
        console.log("DashBoard Page");
        await this.adminLink.click();
        console.log("Navigating to Admin Page")
    }

    async navigateToLeaves(){
        console.log("DashBoard Page");
        await this.leavesLink.click();
        console.log("Navigating to Leaves Page")
    }

    async navigateToTime(){
        console.log("DashBoard Page");
        await this.timeLink.click();
        console.log("Navigating to Time Page")
    }

    async logOut(){
        console.log("DashBoard Page");
        await this.profileDropdown.waitFor({state:'visible'});
        await this.profileDropdown.click();
        await this.logoutOption.waitFor({state:'visible'})
        await this.logoutOption.click();
        console.log("Logging Out");
    }

    async dashBoardHeaderTitle():Promise<string>{
        await this.headerTitle.waitFor({ state: 'visible' });
        const title = await this.headerTitle.textContent();
        return (title ?? '').trim();
    }




}