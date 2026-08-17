export AKASH33{ 
    constructor(page,productName){
        this.Checkout=page.locator("text=Checkout");
        this.ISVISIBLE=page.locator(`h3:has-text('${productName}')`);
        this.Country= page.locator('[placeholder="Select Country"]');
        this.dropdown=page.locator('.ta-results');
        this.optionsCount=page.locator("button");
        this.PlaceOrder=page.locator('//*[text()="Place Order "]');

    }
    async checkout(productName){
        await this.Checkout.click();
        await this.ISVISIBLE.isVisible();
        await this.Country.type("ind",{delay:100});
        await this.dropdown.waitFor({state:'visible'});
        const optionsCount = await this.optionsCount.count();
        
        for(let i=0; i<optionsCount;++i)
  {
  const optionText=await this.dropdown.locator("button").nth(i).textContent();
  if(optionText.trim()==="India")
    {
    await this.dropdown.locator("button").nth(i).click();
    break;
  
  }
 }
 await this.PlaceOrder.click();
    }

}
module.exports={AKASH33};