const{SaucedoCode}=require('../pageobjects/SaucedoCode');
const{SaudoCodeProductSelectionPage}=require('../pageobjects/SaudoCodeProductSelectionPage');
const{SaucedoCodeOrderConfirmationPage}=require('../pageobjects/SaucedoCodeOrderConfirmationPage');

class SaucedoCodeManager{
constructor(page){
    
    this.saucedoCode=new SaucedoCode(page);
    this.saudoCodeProductSelectionPage=new SaudoCodeProductSelectionPage(page);
    this.saucedoCodeOrderConfirmationPage=new SaucedoCodeOrderConfirmationPage(page);
}

}
module.exports={SaucedoCodeManager};