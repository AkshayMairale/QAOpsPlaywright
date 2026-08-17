class SwagLab2{
constructor(page){
        this.page=page;
        this.products= page.locator('//*[@class="inventory_item"]');
        this.cart=page.locator('//*[@class="shopping_cart_link"]');
        
    
    }

    async DashboardPage(productName){
        await this.products.first().waitFor();
        const products= this.page.locator('//*[@class="inventory_item"]');
        const Count=await this.products.count();
        for(let i=0;i<Count;i++){

    const title=await products.nth(i).locator('//*[@class="inventory_item_name "]').textContent();
    if(title.trim()===productName){

        await this.products.nth(i).locator('//*[@class="btn btn_primary btn_small btn_inventory "]').click();
        await this.cart.click();
        break;

    }
    }

    }
}
module.exports={SwagLab2};