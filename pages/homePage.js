import { BasePage } from "../utils/helper";



export class HomePage extends BasePage{

    constructor(page){
        super(page)
        this.monitorNavLink = '//a[text()="Monitors"]'
        this.laptopNavLink = '//a[text()="Laptops"]'
        this.phonesNavLink = '//a[text()="Phones"]'

        this.productsLinkText = '[class="hrefch"]'
        this.addToCartBtn = 'text=Add to cart'
        this.cartNavLink = '[id="cartur"]'
    }


    async printProducts(){

       console.log('----Monitor----')
       await this.click(this.monitorNavLink)
       await this.waitForTimeout(2000)
        
      const allText1 = await this.page.$$(this.productsLinkText)
      for (const element of allText1) {
         const txt = await element.textContent()
         console.log(txt)
      }

       console.log('----Laptop----')
       await this.click(this.laptopNavLink)
       await this.waitForTimeout(2000)

       const allText2 = await this.page.$$(this.productsLinkText)
       for (const element of allText2) {
         const txt = await element.textContent()
         console.log(txt)
      }

       console.log('----Phones----')
       await this.click(this.phonesNavLink)
       await this.waitForTimeout(2000)

       const allText3 = await this.page.$$(this.productsLinkText)
       for (const element of allText3) {
         const txt = await element.textContent()
         console.log(txt)
      }


    }

    async selectProduct(prodName){
        await this.click(`a:has-text("${prodName}")`)
        await this.waitForLocator(this.addToCartBtn)
    }

    async goToCart(){

        await this.page.on('dialog' , async (alert)=>{
            console.log(await alert.message())
            await alert.accept()
        })

        await this.click(this.addToCartBtn)

        await this.click(this.cartNavLink)
        await this.toHaveURL(/cart/)

    }


}



