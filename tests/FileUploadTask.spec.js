import{test} from '@playwright/test'

test('UploadFile', async({page})=>{

    await page.goto("https://uploadnow.io/");
    await page.locator('//input[@type="file"]').setInputFiles('C:\\Users\\write\\OneDrive\\Pictures\\image_3.jpg');

})