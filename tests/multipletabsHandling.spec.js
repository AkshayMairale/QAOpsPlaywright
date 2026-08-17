
const { test, expect, chromium } = require('@playwright/test');

test(' Multiple Tabs Handling', async ({ page, context }) => {

    await page.goto('https://the-internet.herokuapp.com/windows');
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.click('text=Click Here')
    ]);
    await newPage.waitForLoadState();
    await newPage.goto('https://rahulshettyacademy.com/AutomationPractice/');
    // Print title of new tab
    console.log('New Tab Title:', await newPage.title());
    await page.bringToFront();
    console.log(await page.title());
});

test( '@Web multiple tab handling', async({page,context})=>{
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    const [newPage]=await Promise.all([
    context.waitForEvent('page'),
    page.click('text=Click Here')
   

    ])
    await newPage.waitForLoadState();
    await newPage.goto("https://rahulshettyacademy.com/AutomationPractice/");
    console.log(await newPage.title());

    await page.bringToFront();
     console.log(await page.title());

});
