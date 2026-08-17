const { test, expect, request } = require('@playwright/test');
const payload={email: "akshaymairale56@gmail.com", password: "Akky#1234"};
const bookingPayload={customerName: "AKSHAY ABHIMAN MAIRALE", customerEmail: "ksdi@gmail.com"};
let token;
let bookingID;
test.beforeAll(async()=>{
const apiConext=await request.newContext();
const APIResponse= await apiConext.post("https://api.eventhub.rahulshettyacademy.com/api/auth/login",{
    data:payload,
})
expect(APIResponse.ok()).toBeTruthy();
const APIResponseJson=await APIResponse.json();
console.log(APIResponseJson);
token=await APIResponseJson.token;
console.log(token);

const bookingResponse=await apiConext.post("https://api.eventhub.rahulshettyacademy.com/api/bookings",{
    data:bookingPayload,
    headers:{
   authorization:token,
   "content-type":"application/json",
    },
});
const bookingResponseJson=await bookingResponse.json();
bookingID=await bookingResponseJson;
console.log(bookingID);
});
test("Confirm booking",async({page})=>{
    page.addInitScript((value)=>{
    window.localStorage.setItem('token',value)
    },token)

   await page.goto("https://rahulshettyacademy.com/client/")
   await page.locator('//*[@id="nav-bookings"]').click();
   await page.locator(".space-y-4.mb-8").waitFor();
   const bookingRow=await page.locator('//*[@id="booking-card"]');
   const bookingCount=await bookingRow.count();
   
   for(let i=0;i<bookingCount;i++){
    if(bookingRow.includes(bookingID)){
        await bookingRow.nth(i).locator("button").click();
        break;
    }

   }

});