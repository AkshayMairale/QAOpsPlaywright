
import { AKASH1 }  from './AKASH1';
import { AKASH22 } from './AKASH22';
import { AKASH33 } from './AKASH33';
export class PageObjectManager {
  Akash1:AKASH1;
  Akash2:AKASH22;
  Akash3:AKASH33;

constructor(page:any){
    this.page = page;
    this.Akash1=new AKASH1(this.page);
    this.Akash2=new AKASH22(this.page);
    this.Akash3=new AKASH33(this.page);




}

}
module.exports={PageObjectManager};