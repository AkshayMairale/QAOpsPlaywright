class newTask3{
constructor(page){
this.checkoutButton=page.locator('#checkout');
this.firstName=page.locator('//*[@id="first-name"]');
this.lastName=page.locator('//*[@id="last-name"]');
this.postalCode=page.locator('//*[@id="postal-code"]');
this.continue=page.locator('//*[@id="continue"]');
this.finish=page.locator('//*[@id="finish"]');
}

async checkout(){
    await this.checkoutButton.click();
    await this.firstName.fill("Test");
    await this.lastName.fill("User");
    await this.postalCode.fill("400083");
    await this.continue.click();
    await this.finish.click();

}
}
module.exports={newTask3};