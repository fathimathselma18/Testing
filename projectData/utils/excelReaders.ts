import * as xlsx from 'xlsx' // need to install npm install xlsx
import * as path from 'path'
export const readExcelFile = (fileName: string, sheetName: string): any[] => {
    const filePath = path.join(process.cwd(), "test-data", fileName);//dynamic path
    try {
        const workbook = xlsx.readFile(filePath);
        const sheet = workbook.Sheets[sheetName];
        const data = xlsx.utils.sheet_to_json(sheet);// cnverting xcl sheet to javascript 
        return data;
    }
    catch (err) {
        console.error(`Error Reading the Excel file : ${err}`)
        throw new Error(`Error Reading the Excel file: ${err}`)
    }
}


//process.cwd() it is afn used to get the current wrking directory path  (cwd)