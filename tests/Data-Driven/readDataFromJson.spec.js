

import {test , expect} from "@playwright/test";
import { SauceLogin } from "../../pages/saucedemoLoginPage";
import {userData} from "../../test-Data/testData1.json"


test.describe("SauceDemo Login Functionality" , async () => {


for (const element of userData) {

    console.log(element.username)

    test(`Validate login with ${element.username}` , async ({page}) =>{

    try{
    let login =  new SauceLogin(page)

    await login.navigate(process.env.UI_BASEURL)
    await login.loginCredenatials(element.username, element.password)

    if(element.expectedMsg === "success") {
        await login.verifySuccessfulLogin()
    }
    else if(element.expectedMsg === "error"){
        await login.verifyErrorLogin()
    }
}
catch(error){
    console.log(error.message)
    
    await page.screenshot({path : "images/" + "saucedemo_error.png"})
}
        
    })
}
    

})






































