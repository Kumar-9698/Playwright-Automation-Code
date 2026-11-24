import { test, expect } from '@playwright/test';

test('Launch Flipkart', async ({ page }) => {

await page.goto('https://www.flipkart.com/');
 title1 = await page.title();
    console.log("Title1 " + title1);
    console.log(await page.url)
    console.log("Modified line for Merge conflicts 1");
    console.log('New line to validate Merge conflict 001');
    console.log('New line to validate Merge conflict 002')
    console.log("Modified line for Merge conflicts 2");
    console.log("Modified line for Merge conflicts 4 -- new line");
    console.log('New line to validate Merge conflict 01');
    console.log('New line to validate Merge conflict 02')
    console.log('New line to validate Merge conflict 01');
    console.log("Modified line for Merge conflicts 3");
      console.log("Modified line for Merge conflicts 5");
    console.log("Modified line for Merge conflicts 6");
    console.log("Modified line for Merge conflicts 7 -- new line");
    console.log("Modified line for Merge conflicts 8");

})



