class SaucedoCodeOrderConfirmationPage{
    constructor(page){
    this.Checkout= page.locator("#checkout");
  this.FirstName= page.getByPlaceholder("First Name");
  this.LastName= page.getByPlaceholder("Last Name");
  this.PostalCode= page.getByPlaceholder("Zip/Postal Code");
  this.Continue= page.locator('//*[@id="continue"]');

    }
    async OrderConfirmationPage(){
    await this.Checkout.click();
    await this.FirstName.fill("Akshay");
    await this.LastName.fill("Mairale");
    await this.PostalCode.fill("400080");
    await this.Continue.click();


    }
}
module.exports={SaucedoCodeOrderConfirmationPage};