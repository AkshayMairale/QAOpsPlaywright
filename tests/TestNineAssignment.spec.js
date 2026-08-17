const{expect,test}=require('@playwright/test');

test('Assignment',async({page})=>{
const email="akshaymairale56@gmail.com";
const password="Akky#1234";
await page.goto("https://eventhub.rahulshettyacademy.com");
await page.getByPlaceholder('you@email.com').fill(email);
await page.locator('//*[@id="password"]').fill(password);
//await page.getByPlaceholder('Min 8 chars, uppercase, number & symbol').fill(password);
//await page.getByPlaceholder('Repeat your password').fill(password);
//await page.getByRole('button',{name:'Create Account'});
await page.locator('//*[@id="login-btn"]').click();
await page.locator('//*[text()="Events"]').click();
//await page.locator(".p-4 flex flex-col flex-1").filter({hasText:"Hollywood Monsoon Night — Los Angeles"}).locator("#book-now-btn").nth(1).click();
// await page.locator(".grid grid-cols-1").nth(0);
// const Count=await page.locator(".p-4 flex flex-col flex-1").count();
// for(let i=0;i<count;i++){
//     const text=await page.locator(".p-4 flex flex-col flex-1").nth(i).textContent();
//     if(text.includes("Hollywood Monsoon Night — Los Angeles")){
//     page.locator(".p-4 flex flex-col flex-1").nth(i).locator('//*[text()="Book Now"]').nth(2).click();
//     }
// }

await page.getByPlaceholder('Search events, venues…').fill('Dilli Diwali Mela');
await page.locator('//*[@class="flex flex-col gap-1 sm:w-48"]').click();
await page.getByRole('combobox').first().selectOption('Festival');
await page.locator('//*[@class="flex flex-col gap-1 sm:w-40"]').click();
await page.locator('select').nth(1).selectOption('Delhi');
await page.locator('//*[text()="Book Now"]').click();
await page.getByPlaceholder('Your full name').fill("Akshay Mairale");
await page.getByPlaceholder('you@email.com').fill("akshaymairale56@gmail.com");
await page.locator('//*[@name="phone"]').fill("7620787376");
await page.locator('//*[text()="Confirm Booking"]').click();
await page.getByRole('button',{name:"View My Bookings"}).click();
});