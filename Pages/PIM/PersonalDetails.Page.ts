import {expect,Locator,Page} from '@playwright/test'

export class personalDetailsPage{

    private readonly page:Page;
    private readonly fNameInput: Locator;
    private readonly mNameInput: Locator;
    private readonly lNameInput: Locator;
    private readonly empIDInput: Locator;
    private readonly nationalityDropDown: Locator;
    private readonly nationalityOptions: Locator;
    private readonly maritalStatDropDown: Locator;
    private readonly maritalStatOptions: Locator;
    // private readonly genderRadioButton: Locator;
    private readonly dobDatePicker: Locator;
    private readonly jobLink:Locator;
    private readonly saveButton:Locator;
    private readonly headerTitle:Locator;
    private readonly dobErrormessage:Locator;

    constructor(page:Page){
        this.page= page;
        this.fNameInput = page.getByRole('textbox',{name:'firstName'});
        this.mNameInput = page.getByRole('textbox',{name:'middleName'});
        this.lNameInput = page.getByRole('textbox',{name:'lastName'});
        this.empIDInput = page.locator('.oxd-input-group').filter({has:page.locator('.oxd-input-group__label-wrapper',{hasText:'Employee Id'})}).locator('.oxd-input oxd-input--active');
        this.nationalityDropDown = page.locator('.oxd-input-group').filter({has:page.locator('.oxd-label',{hasText:'Nationality'})})
                                        .locator('.oxd-select-text');
        this.maritalStatDropDown=page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:'Marital Status'})})
                                        .locator('.oxd-select-text');
        this.dobDatePicker = page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:'Date of Birth'})})
                                        .locator('.oxd-input');
        this.jobLink= page.getByRole('link',{name:'Job'});
        this.saveButton = page.getByRole('button',{name:' Save '}).first();
        // this.genderRadioButton = page.
        this.headerTitle = page.getByRole('heading',{name:'Personal Details',level:6});
        this.dobErrormessage = page.locator('.oxd-input-group').filter({has:page.locator('label.oxd-label',{hasText:'Date of Birth'})})
                                        .locator('.oxd-input-field-error-message');
        this.nationalityOptions = page.getByRole('option',{name:''});
        this.maritalStatOptions = page.getByRole('option',{name:''});


    }

    async navigatetoJob(){
        await expect(this.headerTitle).toBeVisible();
        await expect(this.headerTitle).toHaveText('Personal Details');
        await this.jobLink.click();
        // await this.page.waitForEvent('load');
        await this.page.waitForTimeout(3000);
    }

    async updateNationality(nationality:string){        //  Indian
        await this.nationalityDropDown.click();
        await this.page.getByRole('option',{name:nationality}).click();
    }

    async updateMaritalStat(status:string){             //  Married
        await this.maritalStatDropDown.click();
        await this.page.getByRole('option',{name:status}).click();
    }

    async updateDOB(dob:string){      
        console.log('DOB: '+await this.dobDatePicker.inputValue());                  //  1999-07-18
        await this.dobDatePicker.fill(dob);
    }

    async validateDOBErrorMessage(error:string){
        await expect(this.dobErrormessage).toHaveText(error);
    }

    async saveDetails(){
        await this.saveButton.click();
        await this.page.waitForTimeout(2000);
    }

    async validateNationality(nationality:string){
        await expect(this.nationalityDropDown).toHaveText(nationality);
    }

    async validateMaritalStat(status:string){
        await expect(this.maritalStatDropDown).toHaveText(status);
    }

    async validateDOB(dob:string){
        await expect(this.dobDatePicker).toHaveValue(dob);
    }

    async validateHederTitle(){
        await expect(this.headerTitle).toBeVisible();
        await expect(this.headerTitle).toHaveText('Personal Details')
    }

    async getnationalityLocator():Promise<Locator>{
        return this.nationalityDropDown;
    }

    async getmaritalStatLocator():Promise<Locator>{
        return this.maritalStatDropDown;
    }

    async getdobDatePickerLocator():Promise<Locator>{
        return this.dobDatePicker;
    }
    

}