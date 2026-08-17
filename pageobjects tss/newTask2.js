class newTask2{
constructor(page){

this.product=page.locator('.product_sort_container');
this.selectOption=page.locator('select');
this.cart=page.locator('//*[text()="Add to cart"]');
this.shopping=page.locator('//*[@data-test="shopping-cart-link"]');
this.verificationAmount=page.locator('[data-test="inventory-item-price"]');


}

async dashboard(){
    await this.product.first().click();;
    const selectOption1=this.selectOption.nth(0);
    await selectOption1.selectOption({ label: "Price (low to high)" });

    await this.cart.nth(0).click();
    await this.shopping.click();
    const amountVarification= await this.verificationAmount.nth(0).textContent();
    console.log(amountVarification);



}
}
module.exports={newTask2};