import {test} from 'playwright/test';

test('Make My Trip', async({page})=>{
    await page.goto('https://www.makemytrip.com/');

    const title = await page.title();
console.log("Title " + title);
console.log("URL " + await page.url());        

 await page.goto('https://www.Amazon.com/');
    const title2 = await page.title();
console.log("Redirected Title " + title2);
console.log("URL " + await page.url());   
console.log("URL " + await page.url());  

await page.goBack();
    const title3 = await page.title();
console.log("Afetr Go Back Title " + title3);
console.log("URL " + await page.url());  
console.log("Testing completed") 

})