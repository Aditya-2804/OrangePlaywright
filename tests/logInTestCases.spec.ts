import { expect, Expect, Page, test } from "@playwright/test";
import { LogInPage } from '../Pages/LogIn.page'
import { DashBoardPage } from '../Pages/DashBoard.page'

import { users} from '../test-Data/testData'


test('Successful Admin login and Dashboard verification', async({page}) => {

    const logInPage = new LogInPage(page);

    await logInPage.navigateToLogin();
    await logInPage.logIn(users.valid.username, users.valid.password);

    await expect(page).toHaveTitle("OrangeHRM");

    const dashBoardPage = new DashBoardPage(page);
    await expect((await dashBoardPage.dashBoardHeaderTitle())).toEqual('Dashboard');
    


})

test('Successful logout from Dashboard', async({page}) => {

    const logInPage = new LogInPage(page);

    await logInPage.navigateToLogin();
    await logInPage.logIn(users.valid.username, users.valid.password);

    await expect(page).toHaveTitle("OrangeHRM");

    const dashBoardPage = new DashBoardPage(page);
    await expect((await dashBoardPage.dashBoardHeaderTitle())).toEqual('Dashboard');
    await page.waitForTimeout(2000);
    await dashBoardPage.logOut();

})

test('Prevent cached Dashboard access via browser Back button after logout', async({page}) => {

    const logInPage = new LogInPage(page);

    await logInPage.navigateToLogin();
    await logInPage.logIn(users.valid.username, users.valid.password);

    await expect(page).toHaveTitle("OrangeHRM");

    const dashBoardPage = new DashBoardPage(page);
    await expect((await dashBoardPage.dashBoardHeaderTitle())).toEqual('Dashboard');
    await page.waitForTimeout(2000);
    await dashBoardPage.logOut();
    await page.waitForTimeout(2000);
    await page.goBack();
    await page.reload();

    await expect(page).toHaveURL('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

})

test('Login rejected with invalid password', async({page}) => {

    const logInPage = new LogInPage(page);

    await logInPage.navigateToLogin();
    await logInPage.logInWithIvalidCredentials(users.inValid.username, users.inValid.password);

    await expect(page).toHaveTitle("OrangeHRM");

    await logInPage.errormessageVisible();
    await logInPage.expectedErrorMessage("Invalid credentials");
})

test('Login rejected with empty username or password', async({page}) =>{

    const logInPage = new LogInPage(page);

    await logInPage.navigateToLogin();
    await logInPage.logInButtonClick();

    await logInPage.usernameRequiredErrorVisible();
    await logInPage.passwordRequiredErrorVisible();
})

test('Concurrent session / protected route check after logout', async({page}) => {

})

