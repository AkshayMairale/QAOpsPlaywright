const{test,expect,request}=require('@playwright/test');
const{APIpractice}=require('../Utils/APIpractice')
const LoginPayload={userEmail: "akshaymairale56@gmail.com", userPassword: "Akky#1234"};
const OrderPayload={orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
let response;

test.beforeAll(async()=>{
const APIContext=await request.newContext();
const apipractice =new APIpractice(APIContext,LoginPayload);
response =await pipractice.createOrder(OrderPayload); 
 
 });
 test('First playwright test', async ({ page }) => {
await page.addInitScript((value)=>{
window.localStorage.setItem('token',value);

},response.token);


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