import { Expect,test,Page, expect } from "@playwright/test";
import {PIMPage} from '../Pages/PIM/PIM.page'
import {EmployeeList} from '../Pages/PIM/EmployeeList.page'
import {AddEmployee} from '../Pages/PIM/AddEmployee.page'
import {personalDetailsPage} from '../Pages/PIM/PersonalDetails.Page'
import {JobPage} from '../Pages/PIM/Job.Page'
import {Util} from '../Utils/util'

import { employee } from "../test-Data/testData";

test('Update Employee Personal Details',async({page})=>{

    const util = new Util();
    const pimpage= new PIMPage(page);
    const employeeDetails = new EmployeeList(page);
    const addEmployee = new AddEmployee(page);
    const personalDetail = new personalDetailsPage(page);
    const JobDetails  = new JobPage(page);

    await util.createAndDisplayEMPRow(page);

    const nationality = 'Indian';
    const maritalStat = 'Married';
    const dob= '1999-07-18';

    await employeeDetails.editEMPDetails();
    await personalDetail.validateHederTitle();
    await personalDetail.updateNationality(nationality);
    await personalDetail.updateMaritalStat(maritalStat);
    await personalDetail.updateDOB(dob);

    await personalDetail.saveDetails();

    await page.reload();

    await personalDetail.validateHederTitle();
    await personalDetail.validateNationality(nationality);
    await personalDetail.validateDOB(dob);
    await personalDetail.validateMaritalStat(maritalStat);
})

test('Reject invalid or malformed Date of Birth format',async({page})=>{

    const util = new Util();
    const pimpage= new PIMPage(page);
    const employeeDetails = new EmployeeList(page);
    const addEmployee = new AddEmployee(page);
    const personalDetail = new personalDetailsPage(page);
    const JobDetails  = new JobPage(page);

    await util.createAndDisplayEMPRow(page);

    const dob= '18-07-1992';

    await employeeDetails.editEMPDetails();
    await personalDetail.validateHederTitle();
    await personalDetail.updateDOB(dob);

    await personalDetail.saveDetails();

    await personalDetail.validateDOBErrorMessage('Should be a valid date in yyyy-dd-mm format')

})

test('Update Job Details and verify saved values', async({page}) => {
    
    const util = new Util();
    const pimpage= new PIMPage(page);
    const employeeDetails = new EmployeeList(page);
    const addEmployee = new AddEmployee(page);
    const personalDetail = new personalDetailsPage(page);
    const JobDetails  = new JobPage(page);

    await util.createAndDisplayEMPRow(page);

    const jobTitle = 'QA Lead';
    const subUnit = 'Quality Assurance';
    const employmentStatus= 'Full-Time Contract';

    await employeeDetails.editEMPDetails();
    await personalDetail.navigatetoJob();

    await JobDetails.vaidateHeaderTitle();
    await JobDetails.updateJobTitle(jobTitle);
    await JobDetails.updateSubUnit(subUnit);
    await JobDetails.updateemploymentStatus(employmentStatus);
    await JobDetails.save();
    await page.waitForTimeout(3000);

    await page.reload();

    await JobDetails.vaidateHeaderTitle();
    await JobDetails.validateJobTitle(jobTitle);
    await JobDetails.validateSubUnit(subUnit);
    await JobDetails.validateEmploymentStatus(employmentStatus);

})

test('Delete an existing non-admin user account',async ({page}) => {

    const util = new Util();
    const pimpage= new PIMPage(page);
    const employeeDetails = new EmployeeList(page);
    const addEmployee = new AddEmployee(page);
    const personalDetail = new personalDetailsPage(page);
    const JobDetails  = new JobPage(page);

    await util.createAndDisplayEMPRow(page);

    await page.waitForTimeout(2000);
    await employeeDetails.deleteEmployeeRow();

    await employeeDetails.searchByEmpoyeeID(employee.employeeId);
    const empRow = await employeeDetails.getempRow();
    await expect(empRow).not.toBeVisible();

})
