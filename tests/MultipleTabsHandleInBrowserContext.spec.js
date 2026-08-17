const { test,chromium,expect } = require('@playwright/test');

test('Multiple Tabs handle In Browser Context', async () => {
  const browser = await chromium.launch();
  const context1=await browser.newContext();
  const context2=await browser.newContext();

  const page1=await context1.newPage();
  const page2=await context2.newPage();

  await page1.goto("https://the-internet.herokuapp.com/windows");
  await page2.goto("https://rahulshettyacademy.com/AutomationPractice/");

  await page1.close();
  await page2.close();

  await browser.close();



  
});