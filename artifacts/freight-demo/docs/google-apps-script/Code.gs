/**
 * Shree Krishna Logistics — Tracking backend
 *
 * Deploy this bound to the same Google Sheet that the operations team
 * keeps updated (the "DAILY TRACKING" workbook). The site calls this
 * endpoint with ?code=SKL-XXXXXX and gets back JSON for that one
 * shipment only — the full sheet never leaves Google's servers.
 *
 * See README.md in this folder for step-by-step deployment.
 */

/** ── Delivery-code generation ─────────────────────────────────
 *  Must match the algorithm in src/lib/shipments.ts so codes stay
 *  consistent between the browser and this backend.
 * ─────────────────────────────────────────────────────────── */
var CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function fnv1aHash(s) {
  var h = 0x811c9dc5;
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    // Math.imul equivalent for 32-bit safe multiply
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

function deriveCode(lrNo, vehicleNo) {
  var seed = lrNo + '|' + vehicleNo;
  var h = fnv1aHash(seed);
  var h2 = fnv1aHash(seed.split('').reverse().join(''));
  h = (h ^ (h2 << 13) ^ (h2 >>> 7)) >>> 0;

  var out = '';
  for (var i = 0; i < 6; i++) {
    out += CODE_ALPHABET.charAt(h & 31);
    h = h >>> 5;
    if (i === 2) h = (h ^ h2) >>> 0;
  }
  return 'SKL-' + out;
}

/** ── Cell / date helpers ──────────────────────────────────── */
function norm(s) {
  return String(s == null ? '' : s).trim().toUpperCase().replace(/\s+/g, ' ');
}

function formatDate(v) {
  if (v == null || v === '') return '';
  if (Object.prototype.toString.call(v) === '[object Date]') {
    var dd = ('0' + v.getDate()).slice(-2);
    var mm = ('0' + (v.getMonth() + 1)).slice(-2);
    return dd + '/' + mm + '/' + v.getFullYear();
  }
  return String(v).trim();
}

function parseCheckpoint(raw, day) {
  if (raw == null) return null;
  var text = String(raw).trim();
  if (!text) return null;

  var isUnload = /un[a-z]{0,2}l+o+a+d(?:ed)?/i.test(text);
  var dateMatch = text.match(/(\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)/);
  var date = dateMatch ? dateMatch[1] : '';
  var location = text
    .replace(dateMatch ? dateMatch[0] : '', '')
    .replace(/un[a-z]{0,2}l+o+a+d(?:ed)?/gi, '')
    .trim();

  return { day: day, raw: text, location: location, date: date, isUnload: isUnload };
}

function deriveStatus(checkpoints) {
  for (var i = 0; i < checkpoints.length; i++) if (checkpoints[i].isUnload) return 'Delivered';
  return checkpoints.length === 0 ? 'Booked' : 'In Transit';
}

function deriveCurrentLocation(cps, origin) {
  if (cps.length === 0) return origin;
  var last = cps[cps.length - 1];
  return last.location || origin;
}

/** ── Column detection ────────────────────────────────────────
 *  The client's workbook uses a two-row header:
 *    Row 1: DATE | LR NO | FROM | TO | VEHICLE NO | TRACKING DETAILS | | | |
 *    Row 2:                                          DAY 1 | DAY 2 | DAY 3 | DAY 4 | DAY 5
 * ─────────────────────────────────────────────────────────── */
function findColumns(header0, header1) {
  var h0 = header0.map(norm);
  var h1 = header1.map(norm);
  function findAny(row, names) {
    for (var i = 0; i < row.length; i++) if (names.indexOf(row[i]) >= 0) return i;
    return -1;
  }
  return {
    dateCol:    findAny(h0, ['DATE']),
    lrCol:      findAny(h0, ['LR NO', 'LR NO.', 'LR']),
    fromCol:    findAny(h0, ['FROM']),
    toCol:      findAny(h0, ['TO']),
    vehicleCol: findAny(h0, ['VEHICLE NO', 'VEHICLE NO.', 'VEHICLE']),
    codeCol:    findAny(h0, ['CODE', 'TRACKING CODE', 'DELIVERY CODE']),
    day1Col:    findAny(h1, ['DAY 1']),
  };
}

/** ── Read + parse every sheet in the bound spreadsheet ────── */
function readAllShipments() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  var out = [];

  for (var s = 0; s < sheets.length; s++) {
    var sheet = sheets[s];
    var data = sheet.getDataRange().getValues();
    if (data.length < 3) continue;

    var cols = findColumns(data[0] || [], data[1] || []);
    if (cols.lrCol < 0 || cols.day1Col < 0) continue;

    for (var r = 2; r < data.length; r++) {
      var row = data[r] || [];
      var lrNo = String(row[cols.lrCol] == null ? '' : row[cols.lrCol]).trim();
      if (!lrNo) continue;

      var checkpoints = [];
      for (var d = 0; d < 5; d++) {
        var cp = parseCheckpoint(row[cols.day1Col + d], d + 1);
        if (cp) checkpoints.push(cp);
      }

      var from      = String(row[cols.fromCol]    == null ? '' : row[cols.fromCol]).trim();
      var to        = String(row[cols.toCol]      == null ? '' : row[cols.toCol]).trim();
      var vehicleNo = String(row[cols.vehicleCol] == null ? '' : row[cols.vehicleCol]).trim();
      var excelCode = cols.codeCol >= 0
        ? String(row[cols.codeCol] == null ? '' : row[cols.codeCol]).trim()
        : '';

      var deliveredCp = null;
      for (var i = 0; i < checkpoints.length; i++) if (checkpoints[i].isUnload) { deliveredCp = checkpoints[i]; break; }

      out.push({
        code:            excelCode || deriveCode(lrNo, vehicleNo),
        lrNo:            lrNo,
        date:            formatDate(row[cols.dateCol]),
        from:            from,
        to:              to,
        vehicleNo:       vehicleNo,
        checkpoints:     checkpoints,
        status:          deriveStatus(checkpoints),
        currentLocation: deriveCurrentLocation(checkpoints, from),
        deliveredOn:     deliveredCp ? deliveredCp.date : null,
        sourceSheet:     sheet.getName(),
      });
    }
  }
  return out;
}

/** ── Look up by code (case-insensitive, tolerates missing prefix) ── */
function findByCode(shipments, input) {
  var q = String(input || '').trim().toUpperCase().replace(/\s+/g, '');
  if (!q) return null;
  for (var i = 0; i < shipments.length; i++) {
    var c = shipments[i].code.toUpperCase();
    if (c === q || c.replace('SKL-', '') === q.replace('SKL-', '')) return shipments[i];
  }
  return null;
}

/** ── HTTP entry point ─────────────────────────────────────────
 *  URL: <deployed-webapp>/exec?code=SKL-XXXXXX
 *  Returns { shipment: {...} } or { shipment: null } on not-found.
 *  Errors return HTTP 200 with { error: "..." } so the browser can read them.
 * ─────────────────────────────────────────────────────────── */
function doGet(e) {
  var payload;
  try {
    var code = (e && e.parameter && e.parameter.code) ? e.parameter.code : '';
    if (!code) {
      payload = { error: 'Missing ?code parameter.' };
    } else {
      // Cache shipment list for 60 seconds to keep response times snappy.
      var cache = CacheService.getScriptCache();
      var cached = cache.get('shipments-v1');
      var shipments;
      if (cached) {
        shipments = JSON.parse(cached);
      } else {
        shipments = readAllShipments();
        try { cache.put('shipments-v1', JSON.stringify(shipments), 60); }
        catch (_) { /* payload too large for cache — ignore */ }
      }
      payload = { shipment: findByCode(shipments, code) };
    }
  } catch (err) {
    payload = { error: String(err && err.message ? err.message : err) };
  }

  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/** ── Optional: manually refresh the cache from the Sheet UI. ── */
function primeCache() {
  var shipments = readAllShipments();
  CacheService.getScriptCache().put('shipments-v1', JSON.stringify(shipments), 60);
  return 'Cached ' + shipments.length + ' shipments.';
}

/** ══════════════════════════════════════════════════════════════
 *  COORDINATOR HELPERS — makes the delivery code appear in the
 *  sheet itself so the manager can just copy-paste it to customers.
 *  ══════════════════════════════════════════════════════════════ */

/**
 * Custom spreadsheet formula.
 * Usage in any cell:  =SKLCODE(B3, E3)
 * Auto-computes the same delivery code the website will accept.
 *
 * Drag the formula down the column, and every row shows its code.
 */
function SKLCODE(lrNo, vehicleNo) {
  if (lrNo == null || lrNo === '' || vehicleNo == null || vehicleNo === '') return '';
  return deriveCode(String(lrNo).trim(), String(vehicleNo).trim());
}

/**
 * Adds a "SKL Tracking" menu to the spreadsheet on open, so the
 * coordinator can run helper actions from the menu bar directly.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('SKL Tracking')
    .addItem('Fill delivery codes (all sheets)', 'fillDeliveryCodes')
    .addItem('Refresh cache now', 'primeCacheWithToast')
    .addToUi();
}

/**
 * Walks every sheet in the workbook, adds a "CODE" column at column K
 * (or the next empty column after DAY 5) if missing, and fills the code
 * for each row. Safe to run repeatedly — recomputes only the code cells.
 */
function fillDeliveryCodes() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheets = ss.getSheets();
  var totalFilled = 0;
  var sheetsTouched = 0;

  for (var s = 0; s < sheets.length; s++) {
    var sheet = sheets[s];
    var data = sheet.getDataRange().getValues();
    if (data.length < 3) continue;

    var cols = findColumns(data[0] || [], data[1] || []);
    if (cols.lrCol < 0 || cols.vehicleCol < 0) continue;

    // Where to put the CODE column: use existing one if the sheet already has it,
    // otherwise put it just after DAY 5 (day1Col + 5) — or column K if no day1Col.
    var codeCol = cols.codeCol;
    if (codeCol < 0) {
      codeCol = cols.day1Col >= 0 ? cols.day1Col + 5 : 10; // column K = index 10
      // Write header on both header rows so downstream reads work.
      sheet.getRange(1, codeCol + 1).setValue('CODE');
      sheet.getRange(2, codeCol + 1).setValue('DELIVERY CODE');
      // Style the header lightly.
      sheet.getRange(1, codeCol + 1, 2, 1)
        .setBackground('#E8EEFF')
        .setFontWeight('bold')
        .setHorizontalAlignment('center');
    }

    // Fill codes row-by-row for data rows (row index 3+ in 1-based sheet terms).
    var lastRow = sheet.getLastRow();
    var updates = [];
    for (var r = 2; r < data.length; r++) {
      var row = data[r] || [];
      var lrNo = String(row[cols.lrCol] == null ? '' : row[cols.lrCol]).trim();
      var vehicleNo = String(row[cols.vehicleCol] == null ? '' : row[cols.vehicleCol]).trim();
      if (!lrNo || !vehicleNo) { updates.push([''] ); continue; }
      updates.push([deriveCode(lrNo, vehicleNo)]);
      totalFilled++;
    }

    if (updates.length > 0) {
      sheet.getRange(3, codeCol + 1, updates.length, 1).setValues(updates);
      sheetsTouched++;
    }
  }

  // Clear the cache so the website picks up new codes immediately.
  try { CacheService.getScriptCache().remove('shipments-v1'); } catch (_) {}

  SpreadsheetApp.getActiveSpreadsheet().toast(
    'Filled ' + totalFilled + ' codes across ' + sheetsTouched + ' sheet(s).',
    'SKL Tracking',
    5
  );
}

/** Cache refresh with a friendly toast — bound to the menu item. */
function primeCacheWithToast() {
  var msg = primeCache();
  SpreadsheetApp.getActiveSpreadsheet().toast(msg, 'SKL Tracking', 4);
}
