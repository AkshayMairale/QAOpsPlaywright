class SaudoCodeProductSelectionPage{
constructor(page){
this.productText=page.locator(".inventory_item");
this.SelectOption=page.locator(".product_sort_container");
this.CartLink=page.locator('.shopping_cart_link');

}
async productSelectionPage(productName){
const Count=await this.productText.count();
console.log(Count);
await this.SelectOption.selectOption("Name (Z to A)");


for(let i=0;i<Count;i++){
    const producTitles=await this.productText.nth(i).locator('.inventory_item_name').textContent();
 if(producTitles===productName){
    const cart = this.productText.nth(i).getByRole("button", { name: "Add to cart" });
    await cart.click();
    await this.CartLink.click();
    
 }
  }





}

}
module.exports={SaudoCodeProductSelectionPage};