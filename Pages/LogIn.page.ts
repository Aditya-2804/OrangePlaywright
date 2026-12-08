import {Page, test, expect, Locator} from '@playwright/test'

export class LogInPage{

    private readonly page:Page;
    private readonly userNameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly logInButton: Locator;
    private readonly invalidCredentialLabel:Locator;
    private readonly usernameRequiredLabel:Locator;
    private readonly passwordRequiredLabel:Locator;


    constructor(page:Page){
        this.page = page;
        this.userNameInput = page.getByRole('textbox',{name:'username'});
        this.passwordInput = page.getByRole('textbox',{name: 'password'});
        this.logInButton = page.getByRole('button',{name: " Login "});
        this.invalidCredentialLabel = page.getByText('Invalid credentials');
        this.usernameRequiredLabel = page.getByText('Required').first();
        this.passwordRequiredLabel = page.getByText('Required').last();
    }

    async navigateToLogin(){
        console.log("Opening Browser URL");
        await this.page.goto("/");
    }

    async logIn(userName:string, password: string){
        console.log("Log In Page");
        await this.userNameInput.fill(userName);
        await this.passwordInput.fill(password);
        console.log("Filled the credentials for userName: "+userName);
        await this.logInButton.click();

    }

    async logInWithIvalidCredentials(userName:string, password: string){
        console.log("Log In Page");
        await this.userNameInput.fill(userName);
        await this.passwordInput.fill(password);
        console.log("Filled the credentials for userName: "+userName);
        await this.logInButton.click();

    }

    async logInButtonClick(){
        await this.logInButton.click();
    }

    async expectedErrorMessage(errorMessage: string):Promise<void>{
        await expect(this.invalidCredentialLabel).toHaveText(errorMessage);
    }

    async errormessageVisible():Promise<void>{
        await expect(this.invalidCredentialLabel).toBeVisible();
    }

    async usernameRequiredErrorVisible():Promise<void>{
        await expect(this.usernameRequiredLabel).toBeVisible();
    }

    async passwordRequiredErrorVisible():Promise<void>{
        await expect(this.passwordRequiredLabel).toBeVisible();
    }


}