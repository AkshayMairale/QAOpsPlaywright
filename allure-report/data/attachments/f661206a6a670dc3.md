# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: newTask.spec.js >>  @API APIOrder Confirmation username1:undefined
- Location: tests\newTask.spec.js:6:1

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | class newTask1{
  2  | constructor(page){
  3  |     this.page=page;
  4  |     this.signUpButton=page.locator("#login-button");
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
> 15 |     await this.userName.fill(username);
     |                         ^ Error: locator.fill: value: expected string, got undefined
  16 |     await this.password.fill(password);
  17 |     await this.signUpButton.click();
  18 | 
  19 | 
  20 | }
  21 | 
  22 | }
  23 | module.exports={newTask1};
```