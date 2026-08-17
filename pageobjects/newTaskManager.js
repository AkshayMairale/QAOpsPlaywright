const {newTask1}=require('../pageobjects/newTask1');
const {newTask2}=require('../pageobjects/newTask2');
const {newTask3}=require('../pageobjects/newTask3');

class newTaskManager{

constructor(page){
 this.NewTask1=new newTask1(page);
 this.NewTask2=new newTask2(page);
 this.NewTash3=new newTask3(page);

}

}
module.exports={newTaskManager};