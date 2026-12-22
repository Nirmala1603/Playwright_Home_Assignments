import {test,expect} from '@playwright/test'

test('Playwright Locator',async({page})=>{
    //test.setTimeout(600000) 
    await page.goto('https://parabank.parasoft.com/parabank/index.html')
    await page.getByRole('link',{name:"Forgot login info?"}).click()
    await page.waitForTimeout(3000)
    await page.getByAltText('ParaBank').click()
    await page.waitForTimeout(3000)
    await page.getByText("Locations", { exact: true }).first().click()
     await page.locator('button[data-toggle]').getByRole('img').click()
   // await page.waitForTimeout(3000)
    const searchInput=page.locator('input[name="search"]')
    await searchInput.click()
    await searchInput.fill('Chennai')
    await expect(searchInput).toHaveValue('Chennai')
    await page.waitForTimeout(3000)
   

})