const { test, expect}=require ('@playwright/test');
const {PageObjectManager}=require('../pageobjects/PageObjectManager');
const DATASET=JSON.parse(JSON.stringify(require('../Utils/AKASH44.json')));

for(const [index, data] of DATASET.entries()){
test(`Client App Login for ${index + 1}: ${data.productName}`, async ({ page }) => {
const pageObjectManager=new PageObjectManager(page);
const products = page.locator(".card-body");

  
  //const context = await browser.newContext();
  //const page = await context.newPage();
  
  await pageObjectManager.Akash1.loginURl();
  await pageObjectManager.Akash1.loginCredentials(data.username,data.password);
  await pageObjectManager.Akash2.dashboard(data.productName);
  await pageObjectManager.Akash3.checkout(data.productName);
  //await page.locator("div li").nth(1).waitFor();
  //await page.locator(`text=${productName}`).waitFor();
  
  //expect(isvisible).toBeTruthy();
 
  //await page.locator('[placeholder="Select Country"]').pressSequentially("India");
  
  });
}