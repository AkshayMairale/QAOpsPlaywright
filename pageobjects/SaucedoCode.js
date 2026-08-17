class SaucedoCode{
constructor(page){
    this.page=page;
    this.SignUpButton = page.locator('[id="login-button"]');
    this.username= page.getByPlaceholder("Username");
    this.password= page.getByPlaceholder("Password");
}
async LoginURL(){
await this.page.goto("https://www.saucedemo.com/");
console.log(await this.page.title());


}

async LoginCredentials(userID,password){
await this.username.fill(userID);
await this.password.fill(password);
await this.SignUpButton.click();
}
}
module.exports={SaucedoCode};