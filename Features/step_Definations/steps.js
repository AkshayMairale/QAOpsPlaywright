const{Given,When,Then}=require('@cucumber/cucumber');
const { POManager2 } = require('../../pageobjects/POManager2');
const playwright = require('@playwright/test');


Given('given a login to Ecommerce Application with {string} and {string}',{timeout:30*1000},async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  const browser = await playwright.chromium.launch({

    headless:false
  });
  const context=await browser.newContext();
  const page=await context.newPage();
   this.pomanager=new POManager2(page);
  const products = this.page.locator(".card-body");

    const loginPage = this.pomanager.getLogin(page);
    await loginPage.goTo();
    await loginPage.validLogin(username,password);
});

When('Add {string} to cart', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
  this. dashboardPage= this.pomanager.getDashboard();
   await this.dashboardPage.searchProductAddCart(productName);
   await this.dashboardPage.navigateTocart();
});
    Then('verify the {string} is displayed in a cart',async function (productName) {
        this.checkoutPage2 = this.pomanager.getCheckout();
        await this.checkoutPage2.checkoutPage(productName);
        // await this.locator('//*[text()="Place Order "]').screenshot({path:'partialScreenshot.png'});
        //await this.locator('//*[text()="Place Order "]').click();
        // await this.screenshot({path:'screenshot.png'}); 
    }
);
Given('given a login to Ecommerce2 Application with {string} and {string}', async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
     await this.page.goto("https://rahulshettyacademy.com/loginpagePractise");
    console.log(await this.page.title());
    //await page.waitForLoadState('networkidle');
    await this.page.locator('//*[@id="username"]').fill(username); 
    await this.page.locator('//*[@id="password"]').fill(password);
    await this.page.locator('//*[@type="submit"]').click();
    
});
Then('Verify the error message is displayed', async function () {
  // Write code here that turns the phrase above into concrete actions
    await this.page.locator(".card-body b").last().waitFor();
    await this.page.page('[routerlink="/dashboard/myorders"]').click();
}); 