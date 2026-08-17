const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pageObjects/LoginPage');


test('First playwright test', async ({ page }) => {
  const username = "anshika@gmail.com";
  const password = "Iamking@000";
  const productName = "ZARA COAT 3";
  const products = page.locator(".card-body");
  const loginPage = new LoginPage(page);
  await loginPage.LoginURL();
  await loginPage.LoginValidation(username, password);
   
   const dashboardPageObject= new DashboardPageObject(page);
   await dashboardPageObject.productsName(productName);
   await dashboardPageObject.navigateToCart();

  console.log(await page.title());
  await page.locator("div li").nth(1).waitFor();
  await page.locator(`text=${productName}`).waitFor();
  await page.locator("text=Checkout").click();
  const isvisible=await page.locator(`h3:has-text('${productName}')`).isVisible();
  //expect(isvisible).toBeTruthy();
 
  //await page.locator('[placeholder="Select Country"]').pressSequentially("India");
  await page.locator('[placeholder="Select Country"]').type("ind",{delay:100});
 const dropdown=page.locator('.ta-results');
 await dropdown.waitFor({ state: 'visible' });
 const optionsCount=await dropdown.locator("button").count();
 for(let i=0; i<optionsCount;++i)
  {
  const optionText=await dropdown.locator("button").nth(i).textContent();
  if(optionText.trim()==="India")
    {
    await dropdown.locator("button").nth(i).click();
    break;
  
  }
 }

});