

import {test , expect} from "@playwright/test"


test("Handling KeyBoard Actions" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //fill
    await page.locator('[id="name"]').fill("Raviteja")
    await page.waitForTimeout(2000)

    //Select the textcontent
    await page.keyboard.press('Control+KeyA')
    await page.waitForTimeout(2000)

    //Copy the Text
    await page.keyboard.press('Control+KeyC')
    await page.waitForTimeout(2000)

    //Move to next 
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')
    await page.waitForTimeout(2000)

    //Paste the copied text
    await page.keyboard.press('Control+V')
    await page.waitForTimeout(2000)


})



test("Mouse Hover Actions" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //Scroll
    await page.mouse.wheel(0, 800)
    await page.waitForTimeout(2000)

    //Hover
    await page.locator('[class="dropbtn"]').hover()
    await page.waitForTimeout(2000)

    //Laptop
    await page.locator('//a[text()="Laptops"]').click()
    await page.waitForTimeout(2000)

})




test("Mouse Double Actions" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //Scroll
    await page.mouse.wheel(0, 1000)
    await page.waitForTimeout(2000)

   //Clear
    await page.locator('[id="field1"]').clear()
    await page.waitForTimeout(2000)

   //Fill
    await page.locator('[id="field1"]').pressSequentially('Ravi')
    await page.waitForTimeout(2000)
    
   //Double Click
    await page.locator('text=Copy Text').dblclick()
    await page.waitForTimeout(2000)
   
})


test("Handle Right Click" , async ({page}) =>{

    //browser
    await page.goto('https://www.google.com/')

    //Right
    await page.locator('[id="ti6dpd"]').click({button : 'right'})
    await page.waitForTimeout(2000)

})


test("Mouse Drag & Drop" , async ({page}) =>{

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //Scroll
    await page.evaluate(() => window.scrollBy(0, 1500));
    await page.waitForTimeout(2000)

    //Source
    const source = page.locator('[id="draggable"]')

    //Target
    const target = page.locator('[id="droppable"]')

    //Appraoch - 1
    // await page.dragAndDrop('[id="draggable"]' , '[id="droppable"]')
    // await page.waitForTimeout(3000)

    //Appraoch - 2
    await source.dragTo(target)
    await page.waitForTimeout(3000)

   
})



