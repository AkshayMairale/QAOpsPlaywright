# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APIRequestNetworkTest.spec.js >> Enter the fake request
- Location: tests\APIRequestNetworkTest.spec.js:3:1

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for locator('.card-body b').last() to be visible

```

# Test source

```ts
  1  | const { test, expect, request } = require('@playwright/test');
  2  | 
  3  | test("Enter the fake request", async ({ browser }) => {
  4  |     const context=await browser.newContext();
  5  |     const page=await context.newPage();
  6  |         // await page.route('**/*.{jpg,png,jpeg}',
  7  |     //     route=>route.abort()
  8  |     // );
  9  | 
  10 |     await page.on('request',request=>console.log(request.url()));
  11 |     await page.on('response',response=>console.log(response.url(),response.status()));
  12 |     await page.goto("https://rahulshettyacademy.com/loginpagePractise");
  13 |     console.log(await page.title());
  14 |     //await page.waitForLoadState('networkidle');
  15 |     await page.locator('//*[@id="username"]').fill("anshika@gmail.com"); 
  16 |     await page.locator('//*[@id="password"]').fill("Iamking@000");
  17 |     await page.locator('//*[@type="submit"]').click();
> 18 |     await page.locator(".card-body b").last().waitFor();
     |                                               ^ Error: locator.waitFor: Target page, context or browser has been closed
  19 |     await page.page('[routerlink="/dashboard/myorders"]').click();
  20 | 
  21 |     // await page.route("https://rahulshettyacademy.com/api/ecom/user/get-cart-count/*",
  22 |     //     route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/user/get-cart-count/87848887438283847" })),
  23 |     //     await page.locator("button:has-text('View')").first().click();
  24 |     //     expect(await page.locator("p")).last().toHavetext("You are not authorize to view this order");
  25 |         await page.pause();
  26 |     
  27 | });
```