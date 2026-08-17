class SwagLab3{
    constructor(page){
        this.page=page;
       this.AmountStored= page.locator('//*[@class="inventory_item_price"]');
       this.checkout=page.locator('//*[@id="checkout"]');
       this.firstName=page.locator('//*[@id="first-name"]');
       this.lastName=page.locator('//*[@id="last-name"]');
       this.postalCode=page.locator('//*[@id="postal-code"]');
       this.continue=page.locator('//*[@id="continue"]');
       this.finish=page.locator('//*[@id="finish"]');

    }

    async CheckoutPage(AmountStored){
    const amountStored=await this.AmountStored.textContent();
    console.log(amountStored);
    await this.checkout.click();
    await this.firstName.fill("Akshay");
    await this.lastName.fill("Mairale");
    await this.postalCode.fill("401202");
    await this.continue.click();
    await this.finish.click();
    await this.page.screenshot({path:'sceenshot.png'});

    }

}
module.exports={SwagLab3};