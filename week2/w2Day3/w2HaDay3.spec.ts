import{test,expect} from '@playwright/test'

test('Load Practice Page',async({page})=>{
    test.setTimeout(18000) 
    await page.goto(' https://leaftaps.com/opentaps/control/main')
    await page.getByRole('textbox',{name:'USERNAME'}).fill('democsr2')
    await page.waitForTimeout(3000)
    await page.getByRole('textbox',{name:'PASSWORD'}).fill('crmsfa')
   await page.waitForTimeout(3000)
    await page.getByRole('button',{name:'Login'}).click()
    await page.waitForTimeout(5000)
})