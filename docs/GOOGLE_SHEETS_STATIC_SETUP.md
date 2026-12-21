# Feray Interiors — Direct Google Sheets & Firebase Hosting Spark Setup

## 1. Create a Free Direct Google Sheets Receiver (60 Seconds)
1. Open Google Sheets and create a new spreadsheet (e.g., **Feray Interiors Leads & Bookings**).
2. Add this header row in **Row 1**:
   `Timestamp | Type | Reference Code | Full Name | Phone | Email | Preferred Date | Slot | Property Type | Area (sq.ft.) | Budget | Location | Style | Room / Notes | Source | Design Board`
3. Click **Extensions → Apps Script**, replace the code with:

```javascript
function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents || "{}");

  sheet.appendRow([
    data.submittedAt || new Date().toISOString(),
    data.kind || "lead",
    data.referenceCode || "",
    data.fullName || "",
    data.phone || "",
    data.email || "",
    data.preferredDate || "",
    data.preferredSlot || "",
    data.propertyType || "",
    data.areaSqFt || "",
    data.budgetRange || "",
    data.location || "",
    data.preferredStyle || "",
    [data.roomInterest, data.notes].filter(Boolean).join(" — "),
    data.source || "website",
    data.designBoardSummary || ""
  ]);

  // Optional free Gmail alert directly to studio email:
  // MailApp.sendEmail("studio@ferayinteriors.in", "New Feray Lead: " + (data.referenceCode || ""), JSON.stringify(data, null, 2));

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}
```

4. Click **Deploy → New deployment**:
   - Type: **Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## 2. Connect the URL to Your Static Build
Set this variable in `.env.local` (or as a GitHub Repository Variable / Secret before `npm run build` deploys to Firebase Spark):

```env
NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL="https://script.google.com/macros/s/YOUR_DEPLOY_ID/exec"
```

Every Contact Consultation submission, `"Create a Space Like This"` modal enquiry, and Privacy Request will write directly into your Google Sheet without opening WhatsApp or needing a Node server.

## 3. Deploy Free on Firebase Hosting Spark (`feray-307c3`)
- Public build output directory: **`out`** (`next.config.ts` uses `output: "export"`).
- `firebase.json` and `.firebaserc` are already configured for project **`feray-307c3`**.
- Run `npm run build && firebase deploy --only hosting` (or link GitHub Actions using `out` as the public folder and **`No`** for SPA rewrite `/index.html`).
