

import {test , expect} from "@playwright/test"
const path = require('path')


test("Handling Download A file" , async ({page}) => {

    //browser
    await page.goto('https://demoqa.com/upload-download')

    //Event
   const [downloadFile] = await Promise.all( [
      page.waitForEvent('download') ,
      page.locator('[id="downloadButton"]').click()
   ] )

    //Re Store
    const fulFileName = await downloadFile.suggestedFilename()  //FullFileName

    const fileExtension = path.extname(fulFileName) //Extension Name
    const fileName = path.basename(fulFileName, fileExtension)  //File BaseName

    console.log("File Extension :" , fileExtension)
    console.log("File Name is :" , fileName)

    expect(fileExtension).toBe(".jpeg")

    await downloadFile.saveAs('C:/Users/rebel/Downloads/' + fulFileName)  //Saved Path

})



