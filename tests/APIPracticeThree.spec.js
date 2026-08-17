const{test,expect,request}=require('@playwright/test');
const{APIUTILSTHREE}=require('../Utils/APIUTILSTHREE');
const payload={userEmail: "akshaymairale56@gmail.com", userPassword: "Akky#1234"};
const orderPayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};

let token;
let orderID;
let response;
test.beforeAll(async()=>{
    const apiContext=await request.newContext();
    const apiUtils=new APIUTILSTHREE(apiContext,payload);
     response=await apiUtils.createOrder(orderPayload);
});

test("Order Placed",async({page})=>{
    await page.addInitScript((value)=>{
        window.localStorage.setItem('token',value);
    },response.token);
  await page.goto('https://rahulshettyacademy.com/client/');
  await page.locator('[routerlink="/dashboard/myorders"]').click();
  await page.locator('tbody').last().waitFor();
  const rows = page.locator('tbody tr');

  for (let i = 0; i < await rows.count(); i++) {
    const rowOrderID = await rows.nth(i).locator('th').textContent();
    if (response.orderID.includes(rowOrderID)) {
      await rows.nth(i).locator('button').first().click();
      break;
        }
  }
});
