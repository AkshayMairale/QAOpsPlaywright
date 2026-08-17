
const{test,expect}=require('@playwright/test');
const excelJS= require('exceljs');
async function writeFile(searchText,replaceText,change,filePath){
const workbook= new excelJS.Workbook();
await workbook.xlsx.readFile(filePath);
const worksheet= await workbook.getWorksheet("Sheet1");
const output=await readFile(worksheet,searchText);
const cell= await worksheet.getCell(output.row,output.column+ change.colChange);
cell.value= await replaceText;
await workbook.xlsx.writeFile(filePath);
console.log("File Updated Successfully");


};
const output={row:1,column:1};
async function readFile(worksheet,searchText){
worksheet.eachRow((row,rowNumber)=>{
row.eachCell((cell,colNumber)=>{

if(cell.value===searchText){
//console.log(cell.value);
//console.log(rowNumber);
//console.log(colNumber);
   output.row=rowNumber,
    output.column=colNumber
    }


})

})
return output;

}
test("DownloadExcelFile", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/upload-download-test/");
    const eventPromises= page.waitForEvent('download');
    await page.getByRole('button',{ name:'Download'}).click();
    await eventPromises;
    await writeFile("Mango", "Apple", { rowChange: 0, colChange: 2 }, "//Users//Akshaym//Downloads//download.xlsx");
    await page.locator('//*[@id="fileinput"]').click();
    await page.locator('//*[@id="fileinput"]').setInputFiles("//Users//Akshaym//Downloads//download.xlsx");
});
