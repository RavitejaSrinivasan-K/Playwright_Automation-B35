
import {test , expect} from "@playwright/test"


test("Handling InBuilt Locators" , async function({page}) {
    
    //browser
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    //alt
    const logo = page.getByAltText('company-branding')
    await expect(logo).toBeVisible()

    //placeholder
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('Password').fill('admin123')

    //role 
    await page.getByRole('button' , {name : ' Login '}).click()

    //WAIT
    await page.waitForTimeout(3000)

    //Label
    await expect(page.getByLabel('Sidepanel')).toBeVisible()

    //Text
    const username = await page.locator('[class="oxd-userdropdown-name"]').textContent()
    await expect(page.getByText(username)).toHaveText(username)

    //Title
    await page.getByTitle('Help').click()

    //Test Id
    //Kindly refer official website https://www.playwright.dev


})
























































































