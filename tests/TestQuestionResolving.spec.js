// //How to handle browser in playwright
// const{chromium}=require('@playwright/test');
// (async()=>chromium.launch({
//     headless:false
// })
// );
// chromium.close();
// //How to handle multiple users in playwright
// //User 1
// const context1=await chromium.newContext();
// const page1=await context1.newPage();
// await page1.goto("https://rahulshettyacademy.com/client");

// //User 2
// const context2=await chromium.newContext();
// const page2=await context2.newPage();
// await page2.goto("https://rahulshettyacademy.com/client");

// //How to handle multiple tabs in playwright
// const[newPage]=await Promises.all([
// context.waitForEvent('page'),
// page.click('Text=NewPage Open')
// ]);
// await newPage.waitForLoadState();
//console.log(await newPage.text());

import { test,expect } from '@playwright/test';

test('Handle multiple tabs', async ({ page, context }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.locator('.blinkingText').click()
  ]);

  await newPage.waitForLoadState();

  console.log('URL:', await newPage.url());
  console.log('Title:', await newPage.title());

  // Read text from the new tab
  const text = await newPage.locator('.red').textContent();
  console.log(text);

  // Return to the original tab
  await page.bringToFront();
});