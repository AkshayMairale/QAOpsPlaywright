# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newTask.spec.js >> Order Confirmation
- Location: tests\newTask.spec.js:5:1

# Error details

```
Test timeout of 50000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 50000ms exceeded.
Call log:
  - waiting for locator('//*[text()="Swag Labs"]').first()

```

# Test source

```ts
  1  | const {test,expect} = require("@playwright/test");
  2  | const {newTaskManager}=require('../pageobjects/newTaskManager');
  3  | 
  4  | 
  5  | test("Order Confirmation",async({page})=>
  6  | {
  7  |       const NewTaskmanager=new newTaskManager(page)
  8  |     const username="standard_user";
  9  |     const password="secret_sauce";
> 10 |     const verifyTitittle=await page.locator('//*[text()="Swag Labs"]').nth(0).textContent();
     |                                                                               ^ Error: locator.textContent: Test timeout of 50000ms exceeded.
  11 |     console.log(verifyTitittle);
  12 |     
  13 |     await NewTaskmanager.NewTask1.LoginUrl();
  14 |     await NewTaskmanager.NewTask1.enterCredentials(username,password);
  15 |     await NewTaskmanager.NewTask2.dashboard();
  16 |     await NewTaskmanager.NewTash3.checkout();
  17 | 
  18 | });
  19 | 
  20 | 
```