const{test,expect,request}=require('@playwright/test');
const payload={userEmail: "akshaymairale56@gmail.com", userPassword: "Akky#1234"};
const orders={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderID1;
test.beforeAll(async()=>{
    const apiResponse=await request.newContext();
    const loginApiResponse= await apiResponse.post("https://rahulshettyacademy.com/api/ecom/auth/login",{
        data:payload
    })
expect(loginApiResponse.ok()).toBeTruthy();
const loginApiResponseJson =await loginApiResponse.json();
console.log(loginApiResponseJson);
token= await loginApiResponseJson.token;
console.log(token);

const orderApiResponse=await apiResponse.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
    data:orders,
  headers:{
          Authorization:token,
          'content-type':'application/json'
  },

});
const orderApiResponseJson =await orderApiResponse.json();
orderID1= await orderApiResponseJson.orders[0];

});

test("Order Placed",async({page})=>{
    await page.addInitScript((value)=>{
        window.localStorage.setItem('token',value);
    },token);
     await page.goto('https://rahulshettyacademy.com/client/');
  await page.locator('[routerlink="/dashboard/myorders"]').click();
  await page.locator('tbody').last().waitFor();
  const rows = page.locator('tbody tr');

  for (let i = 0; i < await rows.count(); i++) {
    const rowOrderID = await rows.nth(i).locator('th').textContent();
    if (orderID1.includes(rowOrderID)) {
      await rows.nth(i).locator('button').first().click();
      break;
    }
  }
});