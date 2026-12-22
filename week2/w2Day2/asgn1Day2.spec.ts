import {chromium, webkit, test} from '@playwright/test'
test('Load Red Bus in Edge and Flipkart in Webkit',async()=>{
     test.setTimeout(90000)
    let browser = await chromium.launch({channel:'msedge',headless:false})
    let context = await browser.newContext()
    let page = await context.newPage()
    
    await page.goto('https://www.redbus.in/')
    console.log('Red Bus title:', await page.title())
    console.log('Red Bus URL:', page.url())
    await page.waitForTimeout(4000)
      await browser.close() 

    let webkitBrowser=await webkit.launch({headless:false})
    let webkitContext=await webkitBrowser.newContext()
    let webkitPage=await webkitContext.newPage()
    
   await webkitPage.goto('https://www.flipkart.com/')
   console.log('Flipkart title:', await webkitPage.title())
   console.log('Flipkart URL:', webkitPage.url())
   await webkitPage.waitForTimeout(3000)
   await webkitBrowser.close()  
})

