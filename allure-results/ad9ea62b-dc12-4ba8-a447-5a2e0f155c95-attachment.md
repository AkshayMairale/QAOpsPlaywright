# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newTask.spec.js >> Order Confirmation
- Location: tests\newTask.spec.js:3:1

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for locator('#login-button')

```

# Test source

```ts
  1  | const {test,expect} = require("@playwright/test");
  2  | const {newTask1}=require('../pageobjects/newTask1');
  3  | test("Order Confirmation",async({page})=>
  4  | {
  5  |     await page.goto("https://www.saucedemo.com/");
  6  |     console.log(await page.title());
  7  |     const username="standard_user";
  8  |     const password="secret_sauce";
  9  |     const verifyTitittle=await page.locator('//*[text()="Swag Labs"]').nth(0).textContent();
  10 |     console.log(verifyTitittle);
  11 |     const NewTask1=new newTask1(page);
  12 |     await NewTask1.LoginUrl();
  13 |     await NewTask1.enterCredentials(username,password);
  14 | 
  15 | 
  16 |     await page.screenshot({path:'screenshot.png'});
> 17 |     await page.locator("#login-button").click();
     |                                         ^ Error: locator.click: Target page, context or browser has been closed
  18 |     await page.locator('.product_sort_container').first().click();
  19 |     const selectOption=await page.locator('select');
  20 |     await selectOption.nth(0).locator('Price (low to high)');
  21 |     await page.locator('//*[text()="Add to cart"]').nth(0).click();
  22 |     await page.locator('//*[@data-test="shopping-cart-link"]').click();
  23 |     const amountVarification= await page.locator('[data-test="inventory-item-price"]').nth(0).textContent();
  24 |     console.log(amountVarification);
  25 |     await page.locator('//*[@id="checkout"]').click();
  26 |     await page.locator('//*[@id="first-name"]').fill("Test");
  27 |     await page.locator('//*[@id="last-name"]').fill("User");
  28 |     await page.locator('//*[@id="postal-code"]').fill("400083");
  29 |     await page.locator('//*[@id="continue"]').click();
  30 |     await page.locator('//*[@id="finish"]').click();
  31 | 
  32 | });
  33 | 
  34 | 
```