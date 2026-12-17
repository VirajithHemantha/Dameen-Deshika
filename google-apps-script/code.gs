const SPREADSHEET_ID = '164Ud6TyhKHtAZ089JDByC-WP1GseBhLrS0nO5mJB7Ek';
const SHEET_NAME = 'rsvp';
const HEADERS = ['Timestamp', 'Name', 'Status', 'Submitted At (ISO)'];

// Run this once from the editor: it asks for permission and creates the "rsvp" tab.
function setup() {
  getRsvpSheet();
}

// Receives each RSVP from the wedding website.
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000); // two guests replying at once can't clash

    const params = (e && e.parameter) || {};
    if (String(params.sheet || '').toLowerCase() !== 'rsvp') {
      return jsonResponse({ ok: false, error: 'Invalid sheet name. Use rsvp.' });
    }

    const payload = JSON.parse(params.payload || '{}');
    const name = clean(payload.name);
    const status = clean(payload.status);
    if (!name || !status) {
      return jsonResponse({ ok: false, error: 'Name and status are required.' });
    }

    getRsvpSheet().appendRow([new Date(), name, status, clean(payload.submittedAt)]);
    SpreadsheetApp.flush();
    return jsonResponse({ ok: true });
  } catch (error) {
    return jsonResponse({ ok: false, error: String((error && error.message) || error) });
  } finally {
    lock.releaseLock();
  }
}

// Open the web app URL in a browser to check that it is running.
function doGet() {
  return jsonResponse({ ok: true, service: 'dameen-deshika-rsvp' });
}

function getRsvpSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = spreadsheet.getSheetByName(SHEET_NAME) || spreadsheet.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#f3f3f3');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Trims text and stops values starting with = + - @ from running as formulas.
function clean(value) {
  const text = String(value === null || value === undefined ? '' : value).trim().slice(0, 300);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
