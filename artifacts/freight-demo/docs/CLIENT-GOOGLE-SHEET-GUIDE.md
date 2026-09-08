# Shree Krishna Logistics
## Daily Tracking Sheet Guide

This guide explains how to update the Google Sheet used by the SKL website tracking page.

## Before you start

- Open the shared **DAILY TRACKING** Google Sheet.
- Keep the existing column names and the two header rows unchanged.
- Update the sheet directly in Google Sheets. Do not upload a new Excel file or rename the tracking columns.
- One shipment should occupy one row.

## Required sheet format

Each monthly sheet should use this structure:

| Row 1 | DATE | LR NO | FROM | TO | VEHICLE NO | TRACKING DETAILS |
|---|---|---|---|---|---|---|
| Row 2 |  |  |  |  |  | DAY 1 | DAY 2 | DAY 3 | DAY 4 | DAY 5 |
| Row 3 onward | shipment data | shipment data | origin | destination | vehicle number | location updates |

You can keep one sheet per month, for example `APRIL 26` or `MAY 26`. The website reads all monthly sheets in the workbook.

## Add a new shipment

1. Open the correct monthly sheet.
2. Add a new row below the existing shipment rows.
3. Fill in:
   - `DATE`: booking date
   - `LR NO`: unique LR number
   - `FROM`: origin city
   - `TO`: destination city
   - `VEHICLE NO`: vehicle number
4. Leave the `DAY 1` to `DAY 5` cells blank until the vehicle moves.
5. Use the **SKL Tracking** menu and select **Fill delivery codes (all sheets)** if the new row needs a visible tracking code.
6. Share the generated `SKL-XXXXXX` code with the customer.

## Update a shipment

Use one tracking update per day when possible. Enter the latest location and date in the next empty day cell.

Examples:

- `PUNE 11/04`
- `NASHIK 12/04`
- `MANGALORE 13/04`

For a completed delivery, enter `UNLOAD` with the delivery date, for example:

`UNLOAD 13/04`

The website uses this word to show the shipment as **Delivered**. If no checkpoint is entered, the status is **Booked**. If checkpoints exist but no `UNLOAD` update exists, the status is **In Transit**.

## Tracking code column

The optional `CODE` column contains the customer-facing delivery code. The website accepts either the full code, such as `SKL-A7KQ2P`, or the six characters after `SKL-`.

If the `CODE` column is missing:

1. Open the **SKL Tracking** menu.
2. Select **Fill delivery codes (all sheets)**.
3. The script adds the `CODE` column and fills codes for rows that have both `LR NO` and `VEHICLE NO`.

Do not manually change an existing code unless the website administrator asks you to. A code should remain stable for the same LR number and vehicle number.

## Refresh the website data

Updates normally appear on the website within 60 seconds. To refresh immediately:

1. Open the **SKL Tracking** menu.
2. Select **Refresh cache now**.
3. Wait a few seconds, then search the code again on the website.

## Important rules

- Do not delete or rename `DATE`, `LR NO`, `FROM`, `TO`, `VEHICLE NO`, `DAY 1`, `DAY 2`, `DAY 3`, `DAY 4`, or `DAY 5`.
- Do not merge or rearrange the two header rows.
- Do not put multiple shipments in one row.
- Do not use `UNLOAD` before the vehicle is delivered.
- Keep vehicle numbers and LR numbers consistent after a code has been shared.
- Avoid storing passwords, payment details, or other private information in tracking cells. The matched shipment details are visible to anyone who has its tracking code.

## Quick test after an update

1. Copy the shipment's `CODE`.
2. Open the SKL website tracking page.
3. Search using the code.
4. Confirm that the origin, destination, current location, and status are correct.
5. If the result is not updated, use **Refresh cache now** and search again.

## When to contact the website administrator

Contact the website administrator if:

- the **SKL Tracking** menu is missing;
- a valid code returns no shipment after a cache refresh;
- the website shows an old destination or vehicle number;
- a monthly sheet is not appearing in tracking results; or
- the Google Sheet structure needs to change.
