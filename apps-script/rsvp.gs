/**
 * RSVP receiver for the wedding invitation.
 *
 * Paste this into the Google Sheet's Apps Script editor (Extensions → Apps Script),
 * then Deploy → New deployment → Web app (Execute as: Me, Who has access: Anyone).
 * Full steps: docs/RSVP_SETUP.md
 */

var SHEET_NAME = 'RSVPs';
var HEADERS = ['Timestamp', 'Name', 'Attending', 'Guests'];
var MAX_GUESTS = 10;

function doPost(e) {
  var p = (e && e.parameter) || {};

  // Honeypot: real guests never see or fill this field.
  if (p.website) return json_({ ok: true });

  var name = String(p.name || '').trim().slice(0, 80);
  var attending = p.attending === 'Yes' ? 'Yes' : p.attending === 'No' ? 'No' : '';
  var guests = attending === 'Yes' ? Math.min(MAX_GUESTS, Math.max(1, parseInt(p.guests, 10) || 1)) : 0;

  if (!name || !attending) return json_({ ok: false, error: 'missing_fields' });

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = getSheet_();
    sheet.appendRow([new Date(), name, attending, guests]);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

// Lets you open the /exec URL in a browser to check the deployment is live.
function doGet() {
  return json_({ ok: true, service: 'rsvp' });
}

function getSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
