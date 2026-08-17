# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SaucedoCodeOrderPlace.spec.js >> Order Placeed Successfully
- Location: tests\SaucedoCodeOrderPlace.spec.js:5:1

# Error details

```
TypeError: Class constructor SaucedoCodeManager cannot be invoked without 'new'
```

# Test source

```ts
  1  | 
  2  | const{test,expect}=require('@playwright/test');
  3  | const{SaucedoCodeManager}=require('../pageobjects/SaucedoCodeManager');
  4  | 
  5  | test('Order Placeed Successfully', async({page})=>{
  6  | const userID= "standard_user";
  7  | const password= "secret_sauce";
  8  | const productName="Sauce Labs Backpack";
  9  | 
  10 | 
> 11 | const saucedoCodeManager=SaucedoCodeManager(page);
     |                          ^ TypeError: Class constructor SaucedoCodeManager cannot be invoked without 'new'
  12 | await saucedoCodeManager.saucedoCode.LoginURL();
  13 | await saucedoCodeManager.saucedoCode.LoginCredentials(userID,password);
  14 | await saucedoCodeManager.saudoCodeProductSelectionPage.productSelectionPage(productName);
  15 | await saucedoCodeManager.saucedoCodeOrderConfirmationPage.OrderConfirmationPage();
  16 | 
  17 | 
  18 | });
```