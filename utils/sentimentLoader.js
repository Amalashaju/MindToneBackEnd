
const path = require('path');
const XLSX = require('xlsx');

function loadSentiments() {
  const filePath = path.join(__dirname, '../sentiments/emotions.csv');
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

 
  return sheetData;
}

module.exports = loadSentiments;
