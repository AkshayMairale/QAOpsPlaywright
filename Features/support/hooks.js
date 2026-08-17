const playwright=require('@playwright/test');
const { POManager2 } = require('../../pageobjects/POManager2');
const{Before,After, BeforeStep, AfterStep,Status}=require('@cucumber/cucumber');


Before (async function(){
const browser = await playwright.chromium.launch();
  const context=await browser.newContext();
  this.page=await context.newPage();
   this.pomanager=new POManager2(this.page);

});
BeforeStep (function(){


})

AfterStep(async function({result}){
    
if(result.status===Status.FAILED){
await this.page.screenshot({path:'sceenshot1.png'});

}

})

After(function(){

console.log("Order Placed Successfully");


});