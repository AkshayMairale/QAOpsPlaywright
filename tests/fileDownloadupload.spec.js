const{test,expect}=require('@playwright/test');
const ExcelJS=require('exceljs');
const output={row:1,column:1};
const workbook= new ExcelJS.Workbook();
workbook.xlsx.readFile("//PlaywrightAutomationUdemy//TestData//download.xlsx").then(function(){
const worksheet=workbook.getWorksheet("Sheet1");

    worksheet.eachRow((row,colNumber)=>{
    row.eachCell((cell,cellNumber)=>{

    if(cell.value==='Apple'){
     console.log(colNumber)
    console.log(cellNumber)

    }

})
    })
    const cell=worksheet.getCell(output.row,output.column);
    cell.value="Orange";
    workbook.xlsx.writeFile("//PlaywrightAutomationUdemy//TestData//download.xlsx");
    console.log("Update successfully");
    


});