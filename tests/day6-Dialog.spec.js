

import {test , expect} from "@playwright/test";


test("Handling Simple Alert" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="confirmBtn"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //simple
    page.on('dialog' , async (a) => {
        expect(a.type()).toEqual('alert')
        expect(a.message()).toContain('I am an alert box!')
        await page.waitForTimeout(1500)
        await a.accept()
    })

    await page.locator('[id="alertBtn"]').click()

    //wait
    await page.waitForTimeout(2000)

})




test("Handling Confirm Alert" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="confirmBtn"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //confirm
    page.once('dialog' , async (b) => {
        expect(b.type()).toEqual('confirm')
        expect(b.message()).toContain('Press a button!')
        await page.waitForTimeout(1500)
        await b.dismiss()
    })

    await page.locator('[id="confirmBtn"]').click()

    await page.locator('[id="confirmBtn"]').click()

    await page.locator('[id="confirmBtn"]').click()

    await page.locator('[id="confirmBtn"]').click()

    //wait
    await page.waitForTimeout(2000)

})




test("Handling Propmt Alert" , async ({page}) => {

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('[id="confirmBtn"]').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //simple
    page.once('dialog' , async (c) => {
        expect(c.type()).toEqual('prompt')
        expect(c.message()).toContain('Please enter your name:')
        expect(c.defaultValue()).toContain('Harry Potter')
        await page.waitForTimeout(1500)
        await c.accept("Raviteja")
    })

    await page.locator('[id="promptBtn"]').click()

    //wait
    await page.waitForTimeout(2000)

})






