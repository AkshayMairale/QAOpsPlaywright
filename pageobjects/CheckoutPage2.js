class CheckoutPage2{
constructor(page,productName){
  this.LOCATOR= page.locator("div li");
  this.PRODUCTNAME= page.locator(`text=${productName}`);
  this.CHECKOUTPAGE= page.locator("text=Checkout");
  this.ISVISIBLE=page.locator(`h3:has-text('${productName}')`);
  this.SELECTCOUNTRY= page.locator('[placeholder="Select Country"]');
  this.DROPDOWN=page.locator('.ta-results');
  this.ORDERPAGE=page.locator('//*[text()="Place Order "]');
 


}

async checkoutPage(productName){
await this.LOCATOR.nth(1).waitFor();
//await this.PRODUCTNAME.waitFor();
await this.CHECKOUTPAGE.click();
await this.ISVISIBLE.isVisible();
await this.SELECTCOUNTRY.type("ind",{delay:100});
await this.DROPDOWN.waitFor({ state: 'visible' });
const optionsCount=await this.DROPDOWN.locator("button").count();
 for(let i=0; i<optionsCount;++i)
  {
  const optionText=await this.DROPDOWN.locator("button").nth(i).textContent();
  if(optionText.trim()==="India")
    {
    await this.DROPDOWN.locator("button").nth(i).click();
    break;
  
  }

 }
await this.ORDERPAGE.click();
}
}
module.exports={ CheckoutPage2 };