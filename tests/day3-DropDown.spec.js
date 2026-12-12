

import {test , expect} from "@playwright/test"


test("Handling Single DropDown" , async function({page}) {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //click or scroll
    const dropDown = page.locator('[id="country"]')
    
    await dropDown.scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //1 Visible Text
    await dropDown.selectOption('India')
    await page.waitForTimeout(2000)

    //2 Label
    await dropDown.selectOption( {label : "Japan"} )
    await page.waitForTimeout(2000)

    //3 Value
    await dropDown.selectOption( {value : "france"} )
    await page.waitForTimeout(2000)

    //4 Index
    await dropDown.selectOption( {index : 2} )
    await page.waitForTimeout(2000)


    //Assert
    await expect(page.locator('//select[@id="country"]//option')).toHaveCount(10)

})



test("Handling Multiple DropDown" , async ({page}) => {

    //Browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //Scroll
    await page.locator('text=Colors:').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    const multiDD = page.locator('id=colors')

    //1 Select multiple dropdowns
    await multiDD.selectOption( ["Red", "Green", "White", "Red", "Green"] )
    await page.waitForTimeout(5000)

    //2 Un select
    await multiDD.selectOption( [] )
    await page.waitForTimeout(5000)

    //3 Select Duplicate
    await multiDD.selectOption( [{label : "Red"},{value:"green"},{index :4},{index :6}] )
    await page.waitForTimeout(5000)
})



test("Handling Dynamic Dropdown" , async ({page}) => {

    //browser
    await page.goto('https://www.amazon.in/')

    //wait For
    await page.locator('[id="twotabsearchtextbox"]').waitFor({state : 'visible'})

    //search 
    await page.locator('[id="twotabsearchtextbox"]').pressSequentially('mobiles')
    await page.waitForTimeout(5000)

    //get the result
    const result = await page.$$('//div[@class="left-pane-results-container"]//div[@role="button"]//span[@class="s-heavy"]')

    //select a option
    for (const element of result) {
       const txt = await element.textContent()

       if(txt.includes('under 30000')){
        await element.click()
        break
       }
       
    }
    await page.waitForTimeout(5000)

})




















