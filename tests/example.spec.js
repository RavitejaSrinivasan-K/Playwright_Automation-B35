

import {test , expect} from "@playwright/test";


test("Handling Single DropDown" , async function({page}){

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('text=Country:').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //1 Visible Text
    await page.locator('[id="country"]').selectOption('India')
    await page.waitForTimeout(2000)

    //2 Label
    await page.locator('[id="country"]').selectOption( {label : 'Japan'} )
    await page.waitForTimeout(2000)

    //3 Value
    await page.locator('[id="country"]').selectOption( {value : 'france'} )
    await page.waitForTimeout(2000)

    //4 Index
     await page.locator('[id="country"]').selectOption( {index : 2} )
     await page.waitForTimeout(2000)


    //Assert
    await expect(page.locator('[id="country"] option')).toHaveCount(10)


})






test("Handling Multiple DropDown" , async function({page}){

    //browser
    await page.goto('https://testautomationpractice.blogspot.com/')

    //scroll
    await page.locator('text=Colors:').scrollIntoViewIfNeeded()
    await page.waitForTimeout(2000)

    //1 Select multiple options
    await page.locator('[id="colors"]').selectOption( ["Red" , "Green" , "Yellow" , "Red"] )
    await page.waitForTimeout(5000)

    //2 Un Select
    await page.locator('[id="colors"]').selectOption( [] )
    await page.waitForTimeout(5000)

    //3 Select Duplicates
    await page.locator('[id="colors"]').selectOption( [{label:"Red"} , {value:"green"}, {index:4}, {index:6}] )
    await page.waitForTimeout(5000)


})



test("Handling Dynamic DropDown" , async ({page}) =>{

  //browser
  await page.goto('https://www.amazon.in/')

  //wait
  await page.locator('[id="twotabsearchtextbox"]').waitFor()

  //fill
  await page.locator('[id="twotabsearchtextbox"]').fill('mobile')
  await page.waitForTimeout(5000)

  //select suggested option

  const ddOption = await page.$$('//div[@class="s-suggestion-container"]//div[@role="button"]')

  for (const element of ddOption) {
    const txt = await element.textContent()

    if(txt.includes('under 30000')){
      await element.click()
      break
    }
  }

  await page.waitForTimeout(5000)

})

























































