import ExcelJS from 'exceljs';


async function excelFunctions() {

    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile('data.xlsx');
    const worksheet = workbook.getWorksheet('Sheet1');
    worksheet.eachRow((row, rowNumber) => {

        row.eachCell((cell, colNumber) => {

            // console.log(`Row ${rowNumber}, Column ${colNumber}: ${cell.value}`);

            if (cell.value === 'Banana') {

                console.log(`Found Banana at Row ${rowNumber}, Column ${colNumber}`);
                const cellToUpdate = worksheet.getRow(rowNumber).getCell(colNumber + 1);
                cellToUpdate.value = 'Purple Banana';

            }

        });

    });

    await workbook.xlsx.writeFile('data.xlsx');
    console.log('Updated cell value and saved the workbook.');
}

excelFunctions();