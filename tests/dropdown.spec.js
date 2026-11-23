import{test} from '@playwright/test';

test('Handling Dropdown', async ({page})=> {
    await page.goto('https://www.amazon.in/');
    await page.locator('//select[@title="Search in"]').selectOption({value:"search-alias=stripbooks"});
    await page.locator('//select[@title="Search in"]').selectOption("search-alias=toys");

    await page.locator('//select[@title="Search in"]').selectOption({label: "Musical Instruments"});
    await page.locator('//select[@title="Search in"]').selectOption('Watches');
    await page.locator('//select[@title="Search in"]').selectOption({index: 5});

})

test('MultiSelectDropdown', async({page})=> {
await page.goto("https://testautomationcentral.com/demo/dropdown.html");
await page.locator('//button[text()="Multi-Select"]').click;
})