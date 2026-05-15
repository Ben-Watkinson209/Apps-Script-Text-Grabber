function lookup(inputFolder, inputSS, inputSheet) {
  
  const folders = DriveApp.getFoldersByName(inputFolder)
  const targetss = SpreadsheetApp.openById(inputSS);
  const targetsheet = targetss.getSheetByName(inputSheet)
  
  while (folders.hasNext()) {
    const folder = folders.next();
    const files = folder.getFiles();
      
      while (files.hasNext()) {
        const file = files.next();
        const fileType = file.getMimeType();
          if(fileType === "application/vnd.google-apps.spreadsheet") {

          const ss = SpreadsheetApp.open(file);
          const nextRow = targetsheet.getLastRow() + 1;

          let schoolName = ss.getName();
          let schoolNameSet = targetsheet.getRange(nextRow, 1).setValue(schoolName);

          let noStaffRange = ss.getRange("D72");
          let noStaffVal = noStaffRange.getValue();
          let noStaffSet = targetsheet.getRange(nextRow, 2).setValue(noStaffVal);

          let noReferralRange = ss.getRange("D113");
          let noReferralVal = noReferralRange.getValue();
          let noReferralSet = targetsheet.getRange(nextRow, 3).setValue(noReferralVal);

          let dateRange = ss.getRange("D9");
          let dateVal = dateRange.getValue();
          let dateSet = targetsheet.getRange(nextRow, 4).setValue(dateVal);  
  
        }
      }
    }
  }

function executeLookup() {
  lookup()     
}     
