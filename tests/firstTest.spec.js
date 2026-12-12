

import { test , expect } from "@playwright/test"


test('Verify Amazon Title & Url' , async function({page}){   //fixture

        //page is represting a blank tab

        //browser
        await page.goto('https://www.amazon.in/')

        //Hard wait
        await page.waitForTimeout(3000)

        //Title & Url
        const a = await page.title()

        const b = await page.url() 
        
        console.log('Page Title :' , a)
        console.log("Page Url :" , b)

        //Assertion
        await expect(page)
        .toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in')
        await expect(page).toHaveURL('https://www.amazon.in/')
        
})





















