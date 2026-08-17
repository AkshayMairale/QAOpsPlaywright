const{Given,When,Then}=require('@cucumber/cucumber');
const { POManager2 } = require('../../pageobjects/POManager2');
const playwright=require('@playwright/test');


Given('Add the credentials {string} and {string}',{setTimeout:30*1000}, async function (username, password) {
  // Write code here that turns the phrase above into concrete actions
  const browser=await playwright.chromium.launch({
    headless:false
  });
  const context=await browser.newContext();
  const page =await context.newPage();
  this. pomanager=new POManager2(page);
  const loginPage = this. pomanager.getLogin(page);
    await loginPage.goTo();
    await loginPage.validLogin(username,password);


 
});

When('Select the Product {string}', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
    this.dashboardPage= this.pomanager.getDashboard();
    await this.dashboardPage.searchProductAddCart(productName);
    await this.dashboardPage.navigateTocart();

 
});

Then('Place{string} the Order', async function (productName) {
  // Write code here that turns the phrase above into concrete actions
const checkoutPage2 = this. pomanager.getCheckout();
    await this.checkoutPage2.checkoutPage(productName);
    await this.page.locator('//*[text()="Place Order "]').screenshot({path:'partialScreenshot.png'});
    await this.page.locator('//*[text()="Place Order "]').click();
    await this.page.screenshot({path:'screenshot.png'});

 
});
