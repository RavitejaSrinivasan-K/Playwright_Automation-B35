
import {test , expect} from "@playwright/test"


test("SauceDemo Login Functionality" , async function ({page}){

    //browser
    await page.goto('https://www.saucedemo.com/')

    //username & password
    await page.locator('[id="user-name"]').fill('standard_user')
    await page.locator('[name="password"]').fill('secret_sauce')

    //Login Button
    await page.locator('[class="submit-button btn_action"]').click()

    //Wait
    await page.waitForURL('https://www.saucedemo.com/inventory.html')

    //Print the products
    const prodNames = await page.locator('[data-test="inventory-item-name"]').allTextContents()
    console.log(prodNames)


    //Appraoch - 2
    const prodText = await page.$$('[data-test="inventory-item-name"]')

    for (const element of prodText) {
        const txt = await element.textContent()
        console.log(txt)
    }


    //Logout


})

// npx playwright test day1-Login.spec.js --headed --project=chromium












































