const {test,expect,request}=require('@playwright/test');
const {APIUTILSTWO}=require('../Utils/APIUTILSTWO');
const payload={userEmail: "akshaymairale56@gmail.com", userPassword: "Akky#1234"};
const orderPayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderID;
let response;
test.beforeAll(async()=>{
const ApiContext= await request.newContext();
const ApiUtils= new APIUTILSTWO(ApiContext,payload);
response= await ApiUtils.CreateOrder(orderPayload);

});



test('Oder Placed',async({page})=>{
    await page.addInitScript((value)=>{
    window.localStorage.setItem('token',value);
    },response.token);
  await page.goto('https://rahulshettyacademy.com/client/');
  await page.locator('[routerlink="/dashboard/myorders"]').click();
  await page.locator('tbody').last().waitFor();

  const rows = page.locator('tbody tr');
  const rowCount = await rows.count();

  for (let i = 0; i < rowCount; i++) {
    const rowOrderID = await rows.nth(i).locator('th').textContent();
    if (response.orderID===rowOrderID) {
      await rows.nth(i).locator('button').first().click();
      expect(response.orderID===rowOrderID).toBeTruthy();
      break;
    }
  }
});

