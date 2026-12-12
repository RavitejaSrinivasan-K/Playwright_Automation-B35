
import { expect } from "@playwright/test"


export class SauceLogin {

    constructor(page){
        this.page = page
        this.userName = '[id="user-name"]'
        this.passWord = '[id="password"]'
        this.loginBtn = '[id="login-button"]'
        this.errorMsg = '[data-test="error"]'
    }

    async navigate(url){
        await this.page.goto(url)
    }

    async enterUsername(user){
        await this.page.locator(this.userName).fill(user)
    }

    async enterPassword(pass){
        await this.page.locator(this.passWord).fill(pass)
    }

    async clickLoginBtn(){
        await this.page.locator(this.loginBtn).click()
    }

    async loginCredenatials(user, pass){
      await this.enterUsername(user)
      await this.enterPassword(pass)
      await this.clickLoginBtn()
    }

    async verifySuccessfulLogin(){
       await expect(this.page).toHaveURL(/inventory/)
    }

    async verifyErrorLogin(){
       const error = await this.page.locator(this.errorMsg).textContent()
       console.log(error)
       await expect(this.page.locator(this.errorMsg)).toHaveText(error) 
    }
}



// module.exports = SauceLogin()






