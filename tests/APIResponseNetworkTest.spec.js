const{test,expect,request}=require('@playwright/test');
const { APIUTILSTHREE } = require('../Utils/APIUTILSTHREE');
const payload={userEmail: "akshaymairale56@gmail.com", userPassword: "Akky#1234"};
const orderPayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
const fakeOrderPayload={data:[],Message:"No Orders"};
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

 page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
 async route=>{
     const response=await page.request.fetch(route.request())
     let body=JSON.stringify(fakeOrderPayload);
      route.fulfill({
                 response,
                 body
            
     });
 //fullfill()-Send back the response to browser
    //Intercepting the response and that response(API will give) that response send it to browser but before send the API response then playwright gives the fake response and browser randed the data on fron end.
    
    }
  )
  await page.locator('[routerlink="/dashboard/myorders"]').click();
  await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
  console.log(await page.locator(".mt-4").textContent());
  
 
});
