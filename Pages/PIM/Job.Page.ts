import { expect, Expect,Locator,Page } from "@playwright/test";

export class JobPage{

    private readonly page:Page;
    private readonly headerTitle:Locator;
    private readonly jobTitleDropDown:Locator;
    private readonly jobTitleOptions:Locator;
    private readonly subUnitDropDown:Locator;
    private readonly subUnitOptions:Locator;
    private readonly employmentStatusDropDown:Locator;
    private readonly employmentOptions:Locator;
    private readonly saveButton:Locator;

    constructor(page:Page){
        this.page =page;
        this.headerTitle= page.getByRole('heading',{name:'Job Details',level:6});
        this.jobTitleDropDown = page.locator('.oxd-input-group').filter({ has: page.locator('label.oxd-label', { hasText: /^Job Title$/ }) })
                                                                .locator('.oxd-select-text');
        this.jobTitleOptions = page.getByRole('option',{name:'QA Lead', exact:true});
        this.subUnitDropDown = page.locator('.oxd-input-group').filter({has:page.locator('.oxd-label', {hasText: /^Sub Unit$/})})
                                                                .locator('.oxd-select-text-input');
        this.subUnitOptions= page.getByRole('option',{name:'Quality Assurance', exact:true});
        this.employmentOptions = page.getByRole('option',{name:'Full-Time Contract', exact:true});
        this.employmentStatusDropDown = page.locator('.oxd-input-group').filter({ has: page.locator('label.oxd-label', { hasText: /^Employment Status$/ }) })
                                                                .locator('.oxd-select-text');
        this.saveButton = page.getByRole('button',{name:' Save '})
    }

    async vaidateHeaderTitle(){
        await this.page.waitForLoadState('domcontentloaded');
        await expect(this.headerTitle).toBeVisible();
        console.log('Validating Job Details title')
        await expect(this.headerTitle).toHaveText('Job Details');
    }

    async updateJobTitle(jobTitle:string){                  //  'QA Lead'
        await this.jobTitleDropDown.click();
        await this.page.getByRole('option',{name:jobTitle, exact:true}).click();
    }

    async updateSubUnit(subUnit:string){                  //  'Quality Assurance'
        await this.subUnitDropDown.click();
        await this.page.getByRole('option',{name:subUnit, exact:true}).click();
    }

    async updateemploymentStatus(empStatus:string){                  //  'Full-Time Contract'
        await this.employmentStatusDropDown.click();
        await this.page.getByRole('option',{name:empStatus, exact:true}).click();
    }

    async save(){
        await this.saveButton.click();
    }

    async validateJobTitle(jobTitle:string){
        await expect(this.jobTitleDropDown).toHaveText(jobTitle);
    }

    async validateSubUnit(subUnit:string){
        await expect(this.subUnitDropDown).toHaveText(subUnit);
    }

    async validateEmploymentStatus(status:string){
        await expect(this.employmentStatusDropDown).toHaveText(status);
    }
}