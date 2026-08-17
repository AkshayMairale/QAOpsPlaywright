# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SaucedoCodeOrderPlace.spec.js >> Order Placeed Successfully
- Location: tests\SaucedoCodeOrderPlace.spec.js:4:1

# Error details

```
Error: locator.textContent: Target page, context or browser has been closed
Call log:
  - waiting for locator('.inventory_item').first().first().locator('inventory_item_name')

```

# Test source

```ts
  1  | 
  2  | const{test,expect}=require('@playwright/test');
  3  | 
  4  | test('Order Placeed Successfully', async({page})=>{
  5  | const userID= "standard_user";
  6  | const password= "secret_sauce";
  7  | const productName="Sauce Labs Backpack";
  8  | const productText=await page.locator(".inventory_item");
  9  | await page.goto("https://www.saucedemo.com/");
  10 | 
  11 | await page.getByPlaceholder("Username").fill(userID);
  12 | await page.getByPlaceholder("Password").fill(password);
  13 | await page.locator('[id="login-button"]').click();
  14 | const Count=await productText.count();
  15 |   console.log(Count);
  16 | 
  17 |   for(let i=0;i<Count;i++){
  18 |     const product=productText.nth(i);
> 19 |     const producTitle=await product.nth(i).locator('inventory_item_name ').textContent();
     |                                                                            ^ Error: locator.textContent: Target page, context or browser has been closed
  20 |  if(producTitle.trim()===productName){
  21 |     const cart=await page.locator('//*[text()="Add to cart"]');
  22 |     await cart.click();
  23 | 
  24 |  }
  25 |   }
  26 |   
  27 | 
  28 | });
```