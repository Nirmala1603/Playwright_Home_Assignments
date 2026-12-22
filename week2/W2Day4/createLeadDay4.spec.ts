//Create Lead

import {test,expect} from '@playwright/test'
test('Lead Creation',async({page})=>{
 await page.goto('https://login.salesforce.com')
 await page.getByRole('link', { name: 'Log In with Username' }).click();
 await page.getByRole('textbox',{name:'Username'}).fill('nirmalaselvi1606.70fadc769466@agentforce.com')
 await page.getByRole('button', { name: 'Log In' }).click(); 
 await page.getByRole('textbox',{name:'Password'}).fill('Nimmi@16')
 await  page.getByRole('button',{name:'Log In'}).click()
 //await page.getByRole('textbox', { name: 'Verification Code' }).press('ControlOrMeta+a');
  await page.getByRole('textbox', { name: 'Verification Code' })
 await page.pause()
 await page.getByRole('button', { name: 'Verify' }).click()
//await page.waitForTimeout(5000)

 //. Click on toggle menu button from the left corner
 await page.getByTitle('App Launcher').click()

 //Click view All and click Sales from App Launcher

await page.getByRole('button',{name:'View All Applications'}).click()
//await page.getByPlaceholder('Search apps or items...').fill('Sales')
await page.getByRole('link', { name: 'Sales', exact: true }).first().click()

//4. Click on Leads tab
await page.getByRole('button', { name: 'Leads List' }).click()

//5. Click on New button
await page.getByRole('menuitem', { name: 'New Lead' }).click()
//6. Select Salutation dropdown
await page.getByRole('combobox', { name: 'Salutation' }).click()
await page.getByRole('option', { name: 'Ms.' }).click()
//7. Enter the Last Name
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Dragoo')
//8. Enter the Company Name
await page.getByRole('textbox', { name: 'Company' }).fill('DCLAN')
//9. Click Save and Verify Leads name created
await page.getByRole('button', { name: 'Save',exact: true}).click()
await expect(page.locator('lightning-formatted-name').first()).toContainText('Dragoo')
}
    )