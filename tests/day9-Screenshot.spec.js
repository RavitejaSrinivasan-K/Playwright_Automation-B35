

import {test , expect} from "@playwright/test"


test("Take Visible Page" , async ({page}) =>{

    //browser
    await page.goto('https://www.amazon.in/')

    //wait
    await page.waitForSelector('[id="twotabsearchtextbox"]')

    //screenshot
    await page.screenshot({ path : 'images/' + 'visiblePage.png'})

})


test("Take Particular Portion" , async ({page}) =>{

    //browser
    await page.goto('https://www.amazon.in/')

    //wait
    await page.locator('[id="twotabsearchtextbox"]').waitFor()

    //screenshot
    await page.locator('[class="nav-logo-base nav-sprite"]')
    .screenshot({ path : 'images/' + 'portionPage.jpeg'})
})


test("Take Full Page" , async ({page}) =>{

    //browser
    await page.goto('https://www.amazon.in/')

    //wait
    await page.waitForTimeout(5000)
    
    //Screenshot
    await page.screenshot({ path : 'images/' + 'fullPage.jpg', fullPage : true})
})



test("Take Video Record" , async ({page}) =>{

    //browser
    await page.goto('https://www.amazon.in/')

   //wait
    await page.waitForSelector('[id="twotabsearchtextbox"]')

    //Fill
    await page.locator('[id="twotabsearchtextbox"]').fill('mobiles')
    await page.keyboard.press('Enter')

    //wait
    await page.waitForTimeout(3000)
    
    //close
    await page.close()

    //Video Record
    await page.video().saveAs("images/test-video.webm")  //.mp4

})

