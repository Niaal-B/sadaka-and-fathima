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
The site needs the `/exec` URL at **build time**. Use either option.

**Option A: Vercel environment variable** (no code change)

1. In Vercel, open the project, then go to **Settings → Environment Variables**.
2. Add a variable:
   - **Key:** `VITE_RSVP_ENDPOINT`. Keep the `VITE_` prefix exactly as it is.
   - **Value:** `https://script.google.com/macros/s/…/exec`
   - **Environments:** Production, plus Preview if you want RSVPs to work on preview links too.
3. Click **Save**.
4. **Redeploy.** The value is built into the site, so an existing deployment won't pick it up. Go to **Deployments**, open the latest one, click **⋯**, choose **Redeploy**, and turn off "use existing build cache".

> **About the "Keep This Value Private" warning:** Vercel shows it for any `VITE_` variable, because Vite puts those values into the website code. For this variable that's intended. The guest's browser has to send RSVPs to this URL, so the URL can't be hidden. The URL also isn't a secret: it can only add RSVP rows, and it can't read the sheet.
>
> - **Don't remove the `VITE_` prefix.** Without it, Vite leaves the value out of the site and the form shows "RSVP isn't set up yet".
> - **Clicking "Change to Config" is fine.** It tells Vercel this value is safe to expose, and the warning goes away. Leaving it as it is also works.

**Option B: put it in the code**

Paste the URL as the fallback value of `rsvpEndpoint` in [`src/lib/env.ts`](../src/lib/env.ts), then commit and push. Vercel redeploys on its own. For local development, also put it in `.env` as `VITE_RSVP_ENDPOINT=…`, because `.env` isn't committed.

**Check it:** open the live site, send a test RSVP, and confirm a row appears in the **RSVPs** tab. Delete the test row afterwards.

### Other settings on Vercel
These already have defaults in the code, so you only need to set them in Vercel to change them. They are the same kind of non-secret `VITE_` value, so the same warning applies. Remember to redeploy after changing any of them.

| Key | What it is |
| --- | --- |
| `VITE_GOOGLE_MAPS_URL` | Full `google.com/maps?q=…` link, used for the map preview inside the invitation |
| `VITE_GOOGLE_MAPS_LINK` | Link that "Get Directions" opens (a `maps.app.goo.gl` share link works) |
| `VITE_YOUTUBE_MUSIC_URL` | YouTube link for the background song |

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
