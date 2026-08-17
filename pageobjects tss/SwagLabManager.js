const{SwagLab1}=require('../pageobjects/SwagLab1');
const{SwagLab2}=require('../pageobjects/SwagLab2');
const{SwagLab3}=require('../pageobjects/SwagLab3');

class SwagLabManager{
    constructor(page){
        this.swagLab1=new SwagLab1(page);
        this.swagLab2=new SwagLab2(page);
        this.swagLab3=new SwagLab3(page);

    }
}
module.exports={SwagLabManager};