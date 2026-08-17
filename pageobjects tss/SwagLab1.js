class SwagLab1{
    constructor(page){
        this.page=page;
        this.userName=page.getByPlaceholder('Username');
        this.password=page.getByPlaceholder('Password');
        this.LoginButton=page.locator('//*[@id="login-button"]');

    }
    async LoginURL(){
        await this.page.goto("https://www.saucedemo.com/");
        console.log(await this.page.title());
    }
    async loginPage(username,password){
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.LoginButton.click();

 }
}
module.exports={SwagLab1};