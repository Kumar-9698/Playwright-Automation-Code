import { test, expect } from '@playwright/test';

test('Launch Flipkart', async ({ page }) => {

await page.goto('https://www.flipkart.com/');

})

test('Launch Amazon', async ({ page }) => {

await page.goto('https://www.Amazon.com/');

})

