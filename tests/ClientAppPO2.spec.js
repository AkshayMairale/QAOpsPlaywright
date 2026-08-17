const { test, expect } = require('@playwright/test');
const { POManager2 } = require('../pageobjects/POManager2');
//jsonFile->String->JS object
const dataSet=JSON.parse(JSON.stringify(require('../utils/placedOrderTestData.json')));

test('First playwright test', async ({ page }) => {
  const pomanager=new POManager2(page);
  const products = page.locator(".card-body");


    const loginPage = await pomanager.getLogin(page);
    await loginPage.goTo();
    await loginPage.validLogin(dataSet.username,dataSet.password);
    const dashboardPage= await pomanager.getDashboard(page);
    await dashboardPage.searchProductAddCart(dataSet.productName);
    await dashboardPage.navigateTocart();

    const checkoutPage2 = await pomanager.getCheckout(page);
    await checkoutPage2.checkoutPage();
    await page.locator('//*[text()="Place Order "]').screenshot({path:'partialScreenshot.png'});
    await page.locator('//*[text()="Place Order "]').click();
    await page.screenshot({path:'screenshot.png'});
    //expect(await page.screenshot()).toMatchSnapshot('landing.png');

  }
    
);