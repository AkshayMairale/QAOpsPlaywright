const{test,expect}=require('@playwright/test');
const ExcelJs=require('exceljs');
const workbook=new ExcelJs.Workbook();
workbook.xlsx.readFile("//Users//Akshaym//Downloads//download.xlsx").then(function(){


const worksheet=workbook.getWorksheet('Sheet1');
worksheet.eachRow((row,rowNumber)=>{
row.eachCell((cell,colNumber)=>{
//console.log(cell.value)
if(cell.value==="ARE"){

    console.log(rowNumber);
    console.log(colNumber);

}

})
});
});

async function readExcel(){
const output={row:1,column:1};
const ExcelJs=require('exceljs');
const workbook=new ExcelJs.Workbook();
await workbook.xlsx.readFile("//Users//Akshaym//Downloads//download.xlsx");

const worksheet=workbook.getWorksheet('Sheet1');
worksheet.eachRow((row,rowNumber)=>{
row.eachCell((cell,colNumber)=>{
//console.log(cell.value)
if(cell.value === "ARE"){

    //console.log(rowNumber);
    //console.log(colNumber);
    output.row=rowNumber;
    output.column=colNumber;
}
    
})
});
    const cell= worksheet.getCell(output.row,output.column);
    cell.value="IND";
    await workbook.xlsx.writeFile("//Users//Akshaym//Downloads//download.xlsx");
    console.log("Excel updated successfully.");
 
};

readExcel();