const ExcelJS=require('exceljs');
const{test,expect}=require('@playwright/test');
async function writeFile(searchText,replaceext,change,filePath) {
const workbook=new ExcelJS.Workbook();
 
await workbook.xlsx.readFile(filePath);  
const worksheet=workbook.getWorksheet("Sheet1");
const output=await readFile(worksheet,searchText)

const cell=worksheet.getCell(output.row,output.column+change.columnChange);
cell.value=replaceext;
workbook.xlsx.writeFile(filePath);

}
async function readFile(worksheet,searchText){
    const output={row:1,column:1}
    worksheet.eachRow((row,rowNumber)=>{

    row.eachCell((cell,colNumber)=>{
        if(cell.value===searchText){
            output.row=rowNumber;
            output.column=colNumber;

        }
    })
})
return output;

}
test('Download write and upload',async(page)=>{
    const MangoText="Mango";
    const updateValue=350;
   await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
   const downloadPromise= await page.waitForEvent('download')
   await page.getByRole('button',{name:'Download'}).click();
   await downloadPromise,
   await writeFile("Mango",updateValue,{rowChange:1,columnChange:2},"C://Users//Akshaym//Downloads//download.xlsx");
   await page.locator("#fileinput").click();
   await page.locator("#fileinput").setInputFile("C://Users//Akshaym//Downloads//download.xlsx");
   const textLocator=await page.getByText(MangoText);
   const desireRedRow=await textLocator.getByRole('row').filter({has:'textLocaor'});
   expect(desireRedRow.locator("#cell-4-undefined")).toContentText(updateValue);
})