# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newTask.spec.js >> Order Confirmation
- Location: tests\newTask.spec.js:3:1

# Error details

```
TypeError: Cannot read properties of undefined (reading 'locator')
```

# Test source

```ts
  1  | class newTask1{
  2  | constructor(page){
  3  |     this.page=page;
> 4  |     this.signUpButton=page.locator("#login-button");
     |                            ^ TypeError: Cannot read properties of undefined (reading 'locator')
  5  |     this.userName=page.locator("#user-name");
  6  |     this.password=page.locator("#password");
  7  | 
  8  | }
  9  | async LoginUrl(){
  10 | 
  11 |     await this.page.goto("https://www.saucedemo.com/");
  12 | }
  13 | 
  14 | async enterCredentials(username,password){
  15 |     await this.userName.fill(username);
  16 |     await this.password.fill(password);
  17 |     await this.signUpButton.click();
  18 | 
  19 | 
  20 | }
  21 | 
  22 | }
  23 | module.exports={newTask1};
```