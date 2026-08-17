const{test,expect}=require('@playwright/test');
const{customtest}=require('../Utils/test-based');

const{SwagLabManager}=require('../pageobjects/SwagLabManager');
const SetData=JSON.parse(JSON.stringify(require('../Utils/SwagLabFile.json')));

for(const [index,data] of SetData.entries()){
test(`Order Placed Successfully for ${index + 1}:${data.productName}`,async({page})=>{
    const swagLabManager= new SwagLabManager(page);
    const products= page.locator('//*[@class="inventory_item"]');
    await swagLabManager.swagLab1.LoginURL();
    await swagLabManager.swagLab1.loginPage(data.username,data.password);
    await swagLabManager.swagLab2.DashboardPage(data.productName);
    await swagLabManager.swagLab3.CheckoutPage(data.productName);

});
}

    customtest('Order Placed Successfully',async({page,testDataForOrder})=>{
    const swagLabManager= new SwagLabManager(page);
    const products= page.locator('//*[@class="inventory_item"]');
    await swagLabManager.swagLab1.LoginURL();
    await swagLabManager.swagLab1.loginPage(testDataForOrder.username,testDataForOrder.password);
    await swagLabManager.swagLab2.DashboardPage(testDataForOrder.productName);
    await swagLabManager.swagLab3.CheckoutPage(testDataForOrder.productName);

});

