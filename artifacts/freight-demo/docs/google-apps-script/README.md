# Tracking backend — Google Apps Script

This is the small backend that powers the **/track** page. It runs bound to
your existing "DAILY TRACKING" Google Sheet and exposes a single lookup
endpoint. When a customer enters a delivery code on the website, only that
one shipment is returned. The full sheet never leaves Google.

For the operations team, use the [Client Google Sheet Guide](../CLIENT-GOOGLE-SHEET-GUIDE.md).
It explains how to add shipments, enter daily updates, manage delivery codes,
and refresh the website data.

## Why we do it this way

The previous setup fetched the whole CSV in the visitor's browser — anyone
could open DevTools and see every shipment. This backend fixes that.
Only the `code` you query is returned; nothing else.

## One-time setup

1. Open your **DAILY TRACKING** Google Sheet.
2. Menu **Extensions → Apps Script**. A new tab opens.
3. Delete anything in `Code.gs` and paste the contents of
   [`Code.gs`](./Code.gs) from this folder.
4. Save (💾) — give the project a name like *SKL Tracking API*.
5. Top-right **Deploy → New deployment**.
   - Type: **Web app**
   - Description: `SKL tracking API v1`
   - Execute as: **Me** (the sheet owner)
   - Who has access: **Anyone**
6. Click **Deploy**. Google will ask you to authorise the script — approve
   with the sheet owner's Google account.
7. Copy the **Web app URL**. It looks like
   `https://script.google.com/macros/s/AKfycb.../exec`

## Wire the website to it

In [`.env.production`](../../.env.production) (create the file if it doesn't
exist), add:

```env
VITE_TRACK_API_URL=https://script.google.com/macros/s/AKfycb.../exec
```

Rebuild and deploy the site. The `/track` page will now use the live
lookup and stop bundling any local demo data.

For local development you can put the same line in `.env.local`.

## Testing it

In the browser, open:

```
https://script.google.com/macros/s/AKfycb.../exec?code=SKL-DEMO01
```

You should see a JSON response like:

```json
{ "shipment": { "code": "SKL-DEMO01", "lrNo": "5418", ... } }
```

Unknown codes come back as `{ "shipment": null }`.

## When you update the sheet

Changes appear within 60 seconds (there's a small cache to keep the endpoint
fast). If you want to force-refresh, run the `primeCache` function once from
the Apps Script editor.

## Re-deploying after code changes

If you edit `Code.gs`, use **Deploy → Manage deployments → ✏️ Edit →
New version → Deploy**. The web-app URL stays the same across versions.

## Security notes

- The endpoint is `Anyone` accessible on purpose — customers won't have
  Google accounts. Access is gated by the delivery code, which is a
  6-character token derived from `LR NO + vehicle number`.
- Delivery codes are derived deterministically. If you want stronger
  guarantees, add a `CODE` column to the sheet with random codes — the
  script uses the column value verbatim when it's present.
- The endpoint returns **only** the matched shipment, never the full list.
