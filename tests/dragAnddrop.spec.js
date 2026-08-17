const{test,expect}=require('@playwright/test');

// test('Drag and Drop the file',async({page})=>{
// await page.goto("https://demoqa.com/droppable");

// const source=await page.locator("//*[text()='Drag Me']").first();   
// const target=await page.locator('//*[@id="droppable"]').first();
// //await source.click();
// //await target.click();


// // await source.hover();
// // await page.mouse.down();

// // await target.hover();
// // await page.mouse.up();

// await source.dragTo(target);

// await expect(target).toContainText('Dropped');



//});

//test.describe.configure({mode:'parallel'});
for(let i=1;i<=3;i++){
test(`Drag and Drop the file1 ${i}`,async({page})=>{
  await page.goto("https://demoqa.com/automation-practice-form");
await page.waitForSelector('//*[@id="uploadPicture"]');
await page.locator('//*[@id="uploadPicture"]').setInputFiles("C://Users//Akshaym//Downloads//NIReconFile_preprod1_b2857dfe-f94b-4e59-93ad-8c246451b0fa_PROCESS_process_5aae4408-6085-41c4-bb96-409a39d87f49_PROCESS_process_b2d4be48-13d7-4d53-be4f-f468b4a3c745_PROCESS_process_893a48f3-91f7-4129-a9f3-7765eef.xlsx");
//await uploadfile.setInputFiles("C://Users//Akshaym//Downloads//NIReconFile_preprod1_b2857dfe-f94b-4e59-93ad-8c246451b0fa_PROCESS_process_5aae4408-6085-41c4-bb96-409a39d87f49_PROCESS_process_b2d4be48-13d7-4d53-be4f-f468b4a3c745_PROCESS_process_893a48f3-91f7-4129-a9f3-7765eef.xlsx");
await page.waitForTimeout(5000);

//For multiple files uploading
//await page.locator('//*[@id="uploadPicture"]').setInputFiles(['first file Path','Second File Path']);
await page.locator('//*[@id="uploadPicture"]').setInputFiles("C://Users//Akshaym//Downloads//NIReconFile_preprod1_b2857dfe-f94b-4e59-93ad-8c246451b0fa_PROCESS_process_5aae4408-6085-41c4-bb96-409a39d87f49_PROCESS_process_b2d4be48-13d7-4d53-be4f-f468b4a3c745_PROCESS_process_893a48f3-91f7-4129-a9f3-7765eef.xlsx");


//For remove multiple files we need to pass empty array
//await page.locator('//*[@id="uploadPicture"]').setInputFiles([]);

});

test(`Nested Frames Handled ${i}`,async({page})=>{
  await page.goto("https://xqa.io/practice/shadow-dom-in-iframe");
  const firstFrame=await page.frameLocator('//*[@id="pact1"]');
  const thirdFrame=firstFrame.locator("#shadow-host");
  const button= thirdFrame.locator("#destiny");
  console.log("Akshay")
  await button.click();


});
test(`Shadow DOM inside Iframe ${i}`, async ({ page }) => {

    await page.goto("https://xqa.io/practice/shadow-dom-in-iframe");

    const firstFrame = page.frameLocator('#pact1');

    const shadowHost = firstFrame.locator('#shadow-host');

    const button = shadowHost.locator('#destiny');

    await button.click();

});
}