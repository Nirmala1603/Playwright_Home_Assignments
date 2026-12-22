import {test,expect} from '@playwright/test'
test('Edit Individuals',async({page})=>{
   await page.goto('https://login.salesforce.com/')
    await page.getByRole('link', { name:'Log In with Username'}).click()
    await page.getByRole('textbox',{name:'Username'}).fill('nirmalaselvi1606.70fadc769466@agentforce.com')
    await page.getByRole('button', { name:'Log In'}).click(); 
    await page.getByRole('textbox',{name:'Password'}).fill('Nimmi@16')
    await  page.getByRole('button',{name:'Log In'}).click()
    await page.getByRole('textbox',{name:'Verification Code'})
    
    await page.pause()
await page.getByRole('button', { name:'Verify'}).click()
  
//await page.waitForTimeout(5000)

//. Click on toggle menu button from the left corner
 await page.getByTitle('App Launcher').click()

 //Click View All and click Individuals from App Launcher

await page.getByRole('button',{name:'View All Applications'}).click()
//Click on the Individuals tab
await page.locator('[data-label="Individuals"]').first().click()
//Search the Individuals last name
await page.getByRole('searchbox', { name: 'Search this list...' }).fill('Dragoo')
await page.getByRole('searchbox', { name: 'Search this list...' }).press('Enter')
//Click on the Dropdown icon and Select Edit
await page.getByRole('button',{name:'Show more actions'}).first().click()
await page.getByRole('menuitem',{name:'Edit'}).click()
//Select Salutation as 'Mr'
await page.getByRole('combobox',{name:'Salutation'}).click()
await page.getByRole('option', { name: 'Mr.' }).click()
//Now enter the first name
await page.getByRole('textbox',{name:'First Name'}).fill('Stefan')
//Click on Save and Verify the first name 
await page.getByRole('button',{name:'Save',exact:true}).click()

 
})