import{test} from '@playwright/test'

test('Upload', async({page})=>{

    await page.goto("https://demoqa.com/upload-download");

    await page.locator("#uploadFile").setInputFiles('C:\\Users\\write\\OneDrive\\Pictures\\134313180819507301.jpg');
    await page.setInputFiles("#uploadFile", "C:\\Users\\write\\OneDrive\\Pictures\\134313180819507301.jpg");
    // To select files from previous folder use "./"
 //    await page.locator("#uploadFile").setInputFiles('./Pictures/134313180819507301.jpg"');

// to unselect uploaded files use empty array
await page.locator("#uploadFile").setInputFiles([]);
await page.setInputFiles("#uploadFile", []);

//await page.waitForEvent('download')


})