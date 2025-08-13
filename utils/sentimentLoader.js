// utils/sentimentLoader.js
const path = require('path');
const XLSX = require('xlsx');

function loadSentiments() {
  const filePath = path.join(__dirname, '../sentiments/emotions.csv'); // Excel file
  const workbook = XLSX.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const sheetData = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);

  // sheetData will be an array of objects: [{ text: "...", Emotion: "..." }, ...]
  return sheetData;
}

module.exports = loadSentiments;
