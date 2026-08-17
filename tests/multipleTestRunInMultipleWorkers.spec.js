const{test,expect}=require('@playwright/test');


//test.describe.configure({mode:'parallel'});//Multiple test cases run on multiple workers.
//test.describe.configure({mode:"serial"});// All test cases run parallely if one test case failed then it will be stopped to execute and another test will be skipped.
test(` @Web Multiple Tabs Handling`,async({page,context})=>{
await page.goto('https://the-internet.herokuapp.com/windows');

const [newPage]=await Promise.all([
context.waitForEvent('page'),
page.click('text=Click here')

])
await newPage.waitForLoadState();
await newPage.goto('https://rahulshettyacademy.com/AutomationPractice/');
console.log(await newPage.title());


await page.bringToFront();
console.log(await page.title());
});


test(` @Web Multiple Tabs handling` ,async({page,context})=>{
await page.goto('https://the-internet.herokuapp.com/windows');

const [newPage]=await Promise.all([
context.waitForEvent('page'),
page.click('text=Click here')

])
await newPage.waitForLoadState();
await newPage.goto('https://rahulshettyacademy.com/AutomationPractice/');
console.log(await newPage.title());


await page.bringToFront();
console.log(await page.title());

});