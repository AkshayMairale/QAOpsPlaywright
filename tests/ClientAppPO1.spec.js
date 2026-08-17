const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pageobjects/LoginPage');
const { DashboardPage1 } = require('../pageobjects/DashboardPage1');
const { CheckoutPage1 }=require('../pageobjects/CheckoutPage1')

test('First playwright test', async ({ page }) => {

  const username="anshika@gmail.com";
  const password="Iamking@000";
  const productName = "ZARA COAT 3";
  const products = page.locator(".card-body");


    const loginPage =new LoginPage(page)
    await loginPage.goTo();
    await loginPage.validLogin(username,password);
    const dashboardPage=new DashboardPage1(page);
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateTocart();

    const checkoutPage1=new CheckoutPage1(page);
    await checkoutPage1.checkoutPage();
    await page.locator('//*[text()="Place Order "]').screenshot({path:'partialScreenshot.png'});
    await page.locator('//*[text()="Place Order "]').click();
    await page.screenshot({path:'screenshot.png'});
    //expect(await page.screenshot()).toMatchSnapshot('landing.png');

  }
    
);