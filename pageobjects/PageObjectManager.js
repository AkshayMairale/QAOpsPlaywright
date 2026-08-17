const { AKASH1 } = require('../pageobjects/AKASH1');
const { AKASH22 } = require('../pageobjects/AKASH22');
const { AKASH33 } = require('../pageobjects/AKASH33');
class PageObjectManager{

constructor(page){
    this.Akash1=new AKASH1(page);
    this.Akash2=new AKASH22(page);
    this.Akash3=new AKASH33(page);




}

}
module.exports={PageObjectManager};