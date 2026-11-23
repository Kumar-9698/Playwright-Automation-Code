import{test} from 'playwright/test';

test('PageMethods_PageNavigations', async({page})=>{

    await page.goto("https://www.amazon.com/")
    title1 = await page.title();
    console.log("Title1 " + title1);
    console.log(await page.url)

    await page.goto("https://www.makemytrip.com/")
    title2 = await page.title();
    console.log("Title 2 "+ title2);
    console.log(await page.url);



})
