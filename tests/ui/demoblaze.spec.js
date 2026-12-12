
// import {test, expect} from "@playwright/test"

import { test, expect } from "../../utils/fixtures";
import {userdata, productdetails} from "../../test-Data/user"


test('Validating Demoblaze E2E' , async ({page, loginPage, homePage})=>{

await loginPage.navigate()
await loginPage.login(userdata.username, userdata.password)
    
await homePage.printProducts()
await homePage.selectProduct(productdetails.prodduct1)
await homePage.goToCart()


})


