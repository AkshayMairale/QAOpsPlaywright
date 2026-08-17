class LoginPage2{

constructor(page){

this.page=page;
this.signInButton=page.locator('//*[@type="submit"]');
this.userName=page.locator('#userEmail');
this.password=page.locator('#userPassword');
}

async goTo(){

    await this.page.goto("https://rahulshettyacademy.com/client");
    //console.log(await page.title());
  }

    async validLogin(username,password){
    await this.userName.fill(username);
    await this.password.fill(password);
    await this.signInButton.click();
    //await page.waitForLoadState('networkidle');


 }

}
module.exports = {LoginPage2};