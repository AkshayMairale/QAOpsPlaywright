class DashboardPage2{
    constructor(page){
        this. products = page.locator(".card-body");
        this. productText = page.locator(".card-body");
        this.cart= page.locator("[routerLink*='cart']");

    }
 async searchProductAddCart(productName){

  await this.productText.last().waitFor();
  const titles =await this.productText.allTextContents();
  await console.log(titles);
  const Count=await this.products.count();
  for(let i=0;i< Count; ++i){
    const title = await this. products.nth(i).locator("b").textContent();
    if(title.trim() === productName){
      await this.products.nth(i).locator("text=Add To Cart").click();
      break;
    }

    }
    
  }
  async navigateTocart(){

     await this.cart.click();
  }
 }
 module.exports = {DashboardPage2};
