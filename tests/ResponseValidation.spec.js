const{test,expect,request}=require('@playwright/test');
const loginPayload={userEmail: "akshaymairale56@gmail.com", userPassword: "Akky#1234"};
const OrderPayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let orderID;
test.beforeAll('APIResponse',async()=>{
const apiContext=await request.newContext();
const apiResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
    {
data:loginPayload
})
expect(apiResponse.ok()).toBeTruthy();

const apiResponseInJson=await apiResponse.json();
console.log(apiResponseInJson);
const token=apiResponseInJson.token;
console.log(token);

  const orderResponse=await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{

    data:OrderPayload,
    headers:{
"authorization":token,
 "content-type":"application/json"

    }
})
const orderResponseJson=await orderResponse.json();
 orederID=await orderResponseJson.orders[0];
});

test('CheckoutPage',async({page})=>{
await page.addInitScript((value)=>{
window.localStorage.setItem(token,'value')

},token)
})
