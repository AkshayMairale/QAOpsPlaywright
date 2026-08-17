
const{test,expect}=require('@playwright/test');
const{SaucedoCodeManager}=require('../pageobjects/SaucedoCodeManager');
const DataSet =JSON.parse(JSON.stringify(require('../Utils/SaucedoCode.json')));

for(const [index,data] of DataSet.entries()){
test(`Order Placeed Successfully ${index +1}:${data.productName}`, async({page})=>{
const saucedoCodeManager=new SaucedoCodeManager(page);
await saucedoCodeManager.saucedoCode.LoginURL();
await saucedoCodeManager.saucedoCode.LoginCredentials(data.userID,data.password);
await saucedoCodeManager.saudoCodeProductSelectionPage.productSelectionPage(data.productName);
await saucedoCodeManager.saucedoCodeOrderConfirmationPage.OrderConfirmationPage();

});
}