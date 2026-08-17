class newTask1{
constructor(page){
    this.page=page;
    this.signUpButton=page.locator("#login-button");
    this.userName=page.locator("#user-name");
    this.password=page.locator("#password");

}
async LoginUrl(){

    await this.page.goto("https://www.saucedemo.com/");
}

async enterCredentials(username,password){
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.signUpButton.click();


}

}
module.exports={newTask1};