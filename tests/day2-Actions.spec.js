
import {test, expect} from "@playwright/test"


test('Handling Fill & Sequential text' , async function({page}){

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //wait
    await page.waitForLoadState()

    //fill
    await page.locator('[id="name"]').fill('Raviteja')

    //Hard Wait
    await page.waitForTimeout(3000)

    //sequential
    await page.locator('//input[@id="email"]').pressSequentially('raviteja786@gmail.com')

    //Hard Wait
    await page.waitForTimeout(3000)

})




test.only('Handling Radio & CheckBoxes' , async function({page}){

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')
  
    //Radio
    await page.locator('css=[id="male"]').check()

    //Hard Wait
    await page.waitForTimeout(2000)

    //Assertion
    await expect(page.locator('[id="male"]')).toBeChecked()

    //Single CheckBox
    await page.locator('xpath=//input[@id="sunday"]').check()

    //Hard Wait
    await page.waitForTimeout(2000)

    //Assert
    expect(await page.locator('xpath=//input[@id="sunday"]').isChecked()).toBeTruthy()

    
    //Multiple CheckBoxes
    const targets = [ 
        page.locator('[id="tuesday"]') , page.locator('#thursday') ,
        page.locator('input#saturday')
    ]

    for (const element of targets) {
        await element.check()
        await expect(element).toBeChecked()
        await page.waitForTimeout(1000)
    }


    //Unselect
     for (const element of targets) {
        await element.uncheck()
        await expect(element).not.toBeChecked()
        await page.waitForTimeout(1000)
    }

})

















































