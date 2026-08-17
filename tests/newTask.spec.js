const {test,expect} = require("@playwright/test");
const {newTaskManager}=require('../pageobjects/newTaskManager');
const dataSet=JSON.parse(JSON.stringify(require('../Utils/newTaskFile.json')));

for(const [index,data] of Object.entries(dataSet)){
test(` @API APIOrder Confirmation ${index+1}:${data.productName}`,async({page})=>
{
    
    const NewTaskmanager=new newTaskManager(page)
    await NewTaskmanager.NewTask1.LoginUrl(page);
    await NewTaskmanager.NewTask1.enterCredentials(dataSet.username,dataSet.password);
    await NewTaskmanager.NewTask2.dashboard();
    await NewTaskmanager.NewTash3.checkout();

});

}