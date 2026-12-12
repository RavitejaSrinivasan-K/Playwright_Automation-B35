

import {test as base, expect} from "@playwright/test"
import { LoginPage } from "../pages/loginPage"
import { HomePage } from "../pages/homePage"


export const test = base.extend( {
    loginPage : async ({page} , use) =>{
        await use(new LoginPage(page))
    } , 

    homePage : async ({page} , use) => {
        await use(new HomePage(page))
    } ,
    

} )

















