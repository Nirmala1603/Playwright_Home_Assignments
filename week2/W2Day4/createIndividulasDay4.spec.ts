import {test,expect} from '@playwright/test'

test('Create Individuals',async({page})=>{
    await page.goto('https://login.salesforce.com/')
    await page.getByRole('link', { name:'Log In with Username'}).click();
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
await page.locator('[data-label="Individuals"]').click()
//Click on the Dropdown icon in the Individuals tab

await page.getByRole('button',{name:'Individuals List'}).click()
//Click on New Individua
await page.getByRole('menuitem',{name:'New Individual'}).click()
//Enter the Last Name
await page.getByRole('textbox',{name:'Last Name'}).fill('Dragoo')
//Click save and verify Individuals Name
await page.getByRole('button',{name:'Save',exact:true}).click()
await page.waitForTimeout(5000)
})
