# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SaucedoCodeOrderPlace.spec.js >> Order Placeed Successfully 21:Sauce Labs Bolt T-Shirt
- Location: tests\SaucedoCodeOrderPlace.spec.js:7:1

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
  1  | class SaucedoCode{
  2  | constructor(page){
  3  |     this.page=page;
  4  |     this.SignUpButton = page.locator('[id="login-button"]');
  5  |     this.username= page.getByPlaceholder("Username");
  6  |     this.password= page.getByPlaceholder("Password");
  7  | }
  8  | async LoginURL(){
  9  | await this.page.goto("https://www.saucedemo.com/");
  10 | console.log(await this.page.title());
  11 | 
  12 | 
  13 | }
  14 | 
  15 | async LoginCredentials(userID,password){
> 16 | await this.username.fill(userID);
     |                     ^ Error: locator.fill: value: expected string, got undefined
  17 | await this.password.fill(password);
  18 | await this.SignUpButton.click();
  19 | }
  20 | }
  21 | module.exports={SaucedoCode};
```