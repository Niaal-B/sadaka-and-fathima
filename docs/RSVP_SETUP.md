# RSVP setup (Google Sheet)

Guest RSVPs are saved as rows in a Google Sheet. Setup takes about 5 minutes and only needs a Google account.

## 1. Create the sheet
Go to [sheets.new](https://sheets.new) and name the sheet, for example "Sadaka & Fathima – RSVPs".

## 2. Add the script
1. In the sheet, open **Extensions → Apps Script**.
2. Delete everything in the editor.
3. Paste in the full contents of [`apps-script/rsvp.gs`](../apps-script/rsvp.gs).
4. Click **Save** (the disk icon).

## 3. Deploy it as a web app
1. Click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set **Execute as** to **Me**.
4. Set **Who has access** to **Anyone**. This lets guests send RSVPs without signing in. It doesn't make the sheet public.
5. Click **Deploy**, then **Authorize access**. Choose your account, then **Advanced → Go to (project name) → Allow**.
6. Copy the **Web app URL**. It ends in `/exec`.

To check the script is live, open that URL in a browser. You should see `{"ok":true,"service":"rsvp"}`.

## 4. Connect the invitation
Paste the `/exec` URL into both of these places:
- `.env`: `VITE_RSVP_ENDPOINT=https://script.google.com/macros/s/…/exec`
- `src/lib/env.ts`: as the fallback value of `rsvpEndpoint`. This is what the live site uses, because `.env` isn't committed.

Then rebuild and redeploy the site.

## 5. Read the responses
Responses appear in a tab called **RSVPs**, with the columns Timestamp, Name, Attending and Guests.

For a running total, put these formulas in any empty cell (for example `F1`):

| What | Formula |
| --- | --- |
| Total guests coming | `=SUMIF(RSVPs!C:C,"Yes",RSVPs!D:D)` |
| Families/people who said yes | `=COUNTIF(RSVPs!C:C,"Yes")` |
| Declined | `=COUNTIF(RSVPs!C:C,"No")` |

If a guest changes their answer, they submit again and a new row is added. Their latest row is the one that counts.

## Changing the script later
After editing the script, go to **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. This keeps the same `/exec` URL, so you don't need to change the site.
