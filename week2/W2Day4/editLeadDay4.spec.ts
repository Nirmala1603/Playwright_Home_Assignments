import {test,expect} from '@playwright/test'

test ('Edit Lead',async({page})=>{
 await page.goto('https://leaftaps.com/opentaps/control/main')
  await page.getByRole('textbox',{name:'USERNAME'}).fill('democsr2')
 // await page.waitForTimeout(2000)
  await page.getByRole('textbox',{name:'PASSWORD'}).fill('crmsfa')
 // await page.waitForTimeout(2000)
  await page.getByRole('button',{name:'Login'}).click()
  await page.waitForTimeout(5000)

  await page.getByRole('link',{name:'CRM/SFA'}).click()
  await page.getByRole('link',{name:'Leads'}).click()
  await page.getByRole('link',{name:'Create Lead'}).click()
 // await page.waitForTimeout(2000)
  await page.locator('#createLeadForm_companyName').fill('Test Leaf')
  await page.locator('#createLeadForm_firstName').fill('Damon')
  await page.locator('#createLeadForm_lastName').fill('Salvatore')
  await page.locator('input[value="Create Lead"]').click()
  await page.pause()
 await page.getByRole('link',{name:'Edit'}).click()
 await page.locator('#updateLeadForm_companyName').fill('Testleaf')
 await page.waitForTimeout(6000)
//await page.locator('input[name="companyName"]').fill('Testleaf')
 await page.getByRole('button',{name:'Update'}).nth(0).click()
 

})