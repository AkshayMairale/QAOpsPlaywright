# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SaucedoCodeOrderPlace.spec.js >> Order Placeed Successfully
- Location: tests\SaucedoCodeOrderPlace.spec.js:4:1

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.saucedemo.com/
Call log:
  - navigating to "https://www.saucedemo.com/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem, and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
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
> 9  | await page.goto("https://www.saucedemo.com/");
     |            ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.saucedemo.com/
  10 | 
  11 | await page.getByPlaceholder("Username").fill(userID);
  12 | await page.getByPlaceholder("Password").fill(password);
  13 | await page.locator('[id="login-button"]').click();
  14 | const Count=await productText.count();
  15 |   console.log(Count);
  16 | 
  17 |   for(let i=0;i<Count;i++){
  18 |     const producTitles=await productText.nth(i).locator('.inventory_item_name ').textContent();
  19 |  if(producTitles===productName){
  20 |     const cart = productText.nth(i).getByRole("button", { name: "Add to cart" });
  21 |     await cart.click();
  22 |     await page.locator('.shopping_cart_link').click();
  23 |  }
  24 |   }
  25 |   
  26 | 
  27 | });
```