/**
 * Shipment data model + parser for the Shree Krishna Logistics tracking sheet.
 *
 * The client's Excel has one sheet per month (APRIL 26, MAY 26, …) with columns:
 *   DATE | LR NO | FROM | TO | VEHICLE NO | TRACKING DETAILS (DAY 1..DAY 5)
 *
 * Each DAY cell is free-text like "PUNE 11/04" or "UNLOAD 13/04".
 * We derive Status + Current Location from those checkpoint cells.
 */

import * as XLSX from "xlsx";

export type ShipmentStatus = "Booked" | "In Transit" | "Delivered";

export interface Checkpoint {
  day: number;          // 1..5
  raw: string;          // original cell text, e.g. "PUNE 11/04"
  location: string;     // parsed city, e.g. "PUNE"
  date: string;         // parsed date, e.g. "11/04"
  isUnload: boolean;    // true if this cell marks delivery
}

export interface Shipment {
  code: string;             // delivery code shared with sender+receiver
  lrNo: string;             // LR NO from Excel
  date: string;             // booking date, formatted DD/MM/YYYY
  from: string;
  to: string;
  vehicleNo: string;
  checkpoints: Checkpoint[];
  status: ShipmentStatus;
  currentLocation: string;  // latest known location, or origin if none
  deliveredOn: string | null;
  sourceSheet: string;      // which month sheet this came from
}

/* ── Delivery code generation ─────────────────────────────────
   Deterministic 6-char code (base32, no confusable chars) from
   LR NO + vehicle no. Same shipment always gets the same code,
   but adjacent LR numbers produce completely different codes.
   ─────────────────────────────────────────────────────────── */
const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // 32 chars, no O/0/I/1

function fnv1aHash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

function deriveCode(lrNo: string, vehicleNo: string): string {
  const seed = `${lrNo}|${vehicleNo}`;
  let h = fnv1aHash(seed);
  // A second round mixed in reversed input so tiny changes cascade
  const h2 = fnv1aHash(seed.split("").reverse().join(""));
  h = (h ^ (h2 << 13) ^ (h2 >>> 7)) >>> 0;

  let out = "";
  for (let i = 0; i < 6; i++) {
    out += CODE_ALPHABET[h & 31];
    h = h >>> 5;
    // Re-inject entropy every 3 chars so we don't just cycle the top bits
    if (i === 2) h = (h ^ h2) >>> 0;
  }
  return `SKL-${out}`;
}

/* ── Checkpoint parsing ─────────────────────────────────────── */
function parseCheckpoint(raw: unknown, day: number): Checkpoint | null {
  if (raw == null) return null;
  const text = String(raw).trim();
  if (!text) return null;

  const isUnload = /un[a-z]{0,2}l+o+a+d(?:ed)?/i.test(text); // "UNLOAD", "UNlLOAD" (client typo tolerated)
  // Extract a DD/MM (or DD/MM/YY) date if present
  const dateMatch = text.match(/(\d{1,2}\/\d{1,2}(?:\/\d{2,4})?)/);
  const date = dateMatch ? dateMatch[1] : "";
  // Location = everything except the date and the UNLOAD keyword
  const location = text
    .replace(dateMatch?.[0] ?? "", "")
    .replace(/un[a-z]{0,2}l+o+a+d(?:ed)?/gi, "")
    .trim();

  return { day, raw: text, location, date, isUnload };
}

function deriveStatus(checkpoints: Checkpoint[]): ShipmentStatus {
  if (checkpoints.some(c => c.isUnload)) return "Delivered";
  if (checkpoints.length === 0) return "Booked";
  return "In Transit";
}

function deriveCurrentLocation(cps: Checkpoint[], origin: string): string {
  if (cps.length === 0) return origin;
  const last = cps[cps.length - 1];
  return last.location || origin;
}

/* ── Date formatting ────────────────────────────────────────── */
function formatDate(v: unknown): string {
  if (v == null || v === "") return "";
  // xlsx with cellDates:true returns JS Date for date cells
  if (v instanceof Date) {
    const dd = String(v.getDate()).padStart(2, "0");
    const mm = String(v.getMonth() + 1).padStart(2, "0");
    return `${dd}/${mm}/${v.getFullYear()}`;
  }
  return String(v).trim();
}

/* ── Column header normalisation ────────────────────────────── */
function norm(s: unknown): string {
  return String(s ?? "").trim().toUpperCase().replace(/\s+/g, " ");
}

/**
 * Parses a two-row header layout:
 *   Row 0: DATE | LR NO | FROM | TO | VEHICLE NO | TRACKING DETAILS | | | |
 *   Row 1:                                          DAY 1 | DAY 2 | DAY 3 | DAY 4 | DAY 5
 * Returns column indices for each field. day1Col is the first DAY column.
 */
function findColumns(header0: unknown[], header1: unknown[]) {
  const h0 = header0.map(norm);
  const h1 = header1.map(norm);
  const findAny = (row: string[], names: string[]) =>
    row.findIndex(c => names.some(n => c === n));

  const dateCol      = findAny(h0, ["DATE"]);
  const lrCol        = findAny(h0, ["LR NO", "LR NO.", "LR"]);
  const fromCol      = findAny(h0, ["FROM"]);
  const toCol        = findAny(h0, ["TO"]);
  const vehicleCol   = findAny(h0, ["VEHICLE NO", "VEHICLE NO.", "VEHICLE"]);
  const codeCol      = findAny(h0, ["CODE", "TRACKING CODE", "DELIVERY CODE"]);
  const day1Col      = h1.findIndex(c => c === "DAY 1");

  return { dateCol, lrCol, fromCol, toCol, vehicleCol, codeCol, day1Col };
}

/**
 * Parse a raw xlsx workbook (all sheets combined) into Shipment[].
 * Sheets whose header doesn't match the expected layout are skipped.
 */
export function parseWorkbook(wb: XLSX.WorkBook): Shipment[] {
  const out: Shipment[] = [];

  for (const sheetName of wb.SheetNames) {
    const ws = wb.Sheets[sheetName];
    if (!ws) continue;
    const rows = XLSX.utils.sheet_to_json<unknown[]>(ws, {
      header: 1,
      raw: true,
      blankrows: false,
    });
    if (rows.length < 3) continue;

    const cols = findColumns(rows[0] ?? [], rows[1] ?? []);
    if (cols.lrCol < 0 || cols.day1Col < 0) continue; // not a tracking sheet

    for (let i = 2; i < rows.length; i++) {
      const row = rows[i] ?? [];
      const lrNo = String(row[cols.lrCol] ?? "").trim();
      if (!lrNo) continue;

      const checkpoints: Checkpoint[] = [];
      for (let d = 0; d < 5; d++) {
        const cp = parseCheckpoint(row[cols.day1Col + d], d + 1);
        if (cp) checkpoints.push(cp);
      }

      const from = String(row[cols.fromCol] ?? "").trim();
      const to = String(row[cols.toCol] ?? "").trim();
      const vehicleNo = String(row[cols.vehicleCol] ?? "").trim();
      const excelCode = cols.codeCol >= 0
        ? String(row[cols.codeCol] ?? "").trim()
        : "";

      const status = deriveStatus(checkpoints);
      const deliveredCp = checkpoints.find(c => c.isUnload);

      out.push({
        code: excelCode || deriveCode(lrNo, vehicleNo),
        lrNo,
        date: formatDate(row[cols.dateCol]),
        from,
        to,
        vehicleNo,
        checkpoints,
        status,
        currentLocation: deriveCurrentLocation(checkpoints, from),
        deliveredOn: deliveredCp?.date || null,
        sourceSheet: sheetName,
      });
    }
  }

  return out;
}

/** Parse an .xlsx / .xls / .csv file from a File input. */
export async function parseFile(file: File): Promise<Shipment[]> {
  const buf = await file.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array", cellDates: true });
  return parseWorkbook(wb);
}

/** Look up a shipment by its delivery code (case-insensitive, tolerates missing prefix). */
export function findByCode(shipments: Shipment[], input: string): Shipment | null {
  const q = input.trim().toUpperCase().replace(/\s+/g, "");
  if (!q) return null;
  return shipments.find(s => {
    const c = s.code.toUpperCase();
    return c === q || c.replace("SKL-", "") === q.replace("SKL-", "");
  }) ?? null;
}

/**
 * Remote lookup — hits the Google Apps Script endpoint deployed alongside
 * the client's tracking spreadsheet. Returns just the one matching shipment
 * (or null); never fetches the full sheet.
 *
 * See docs/google-apps-script/README.md for how the endpoint is deployed.
 */
export async function lookupShipmentRemote(apiUrl: string, code: string): Promise<Shipment | null> {
  const q = code.trim();
  if (!q) return null;
  const url = new URL(apiUrl);
  url.searchParams.set("code", q);
  const res = await fetch(url.toString(), { method: "GET" });
  if (!res.ok) throw new Error(`Lookup failed (HTTP ${res.status}). Please try again in a moment.`);
  const body = await res.json().catch(() => null) as { shipment?: Shipment | null; error?: string } | null;
  if (!body) throw new Error("Tracking service returned an unexpected response.");
  if (body.error) throw new Error(body.error);
  return body.shipment ?? null;
}
