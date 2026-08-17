export class AKASH1{
constructor(page){
    
this.page=page;
this.signInButton=page.locator('//*[@type="submit"]');
this.userName= page.locator('#userEmail');
this.password= page.locator('#userPassword');

    }
    async loginURl(){
    await this.page.goto("https://rahulshettyacademy.com/client");
}
    async loginCredentials(username,password){
await this.userName.fill("anshika@gmail.com");
await this.password.fill("Iamking@000");
await this.signInButton.click();


    }

}
module.exports={AKASH1};