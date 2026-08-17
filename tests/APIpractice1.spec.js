const{test,expect,request}=require('@playwright/test');
//const{APIpractice}=require('../Utils/APIpractice')
const payload={userEmail: "akshaymairale56@gmail.com", userPassword: "Akky#1234"};
const OrderPayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let token;
let OrderID;


test.beforeAll(async()=>{
const APIContext=await request.newContext();
 const LoginResponse=await APIContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{
    data:payload
 })
expect(LoginResponse.ok()).toBeTruthy();
     const LoginResponseInJason=await LoginResponse.json();
     console.log(LoginResponseInJason);
     token=LoginResponseInJason.token;
    console.log(token);

   const OrderResponse= await APIContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",{
 data:OrderPayload,
 headers:{
    authorization:token,
    "content-type":"content-type"
 }
    })
    const OrederResponseJson =await OrderResponse.json();
    console.log(OrederResponseJson);
    OrderID= await OrederResponseJson.Orders[0];
    console.log(orderID)

 
 });
 test('First playwright test', async ({ page }) => {

await page.addInitScript((value)=>{
window.localStorage.setItem('token',value);

},token);


  await page.goto("https://rahulshettyacademy.com/client");
  console.log(await page.title());
  await page.locator('[routerlink="/dashboard/myorders"]').click();
  await page.locator('tbody').last().waitFor();
  const rows = page.locator('tbody tr');
 
 for(let i=0; i<optionsCount;++i)
  {
  const optionText=await dropdown.locator("button").nth(i).textContent();
  if(optionText.trim()==="India")
    {
    await dropdown.locator("button").nth(i).click();
    break;
  
  }
 }
  
  }
    
);