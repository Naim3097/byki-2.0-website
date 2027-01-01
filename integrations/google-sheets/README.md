# iPhone tester sign-ups: your Google Sheet

The form on bykiofficial.com/iphone saves each sign-up as a row in a Google Sheet that you own. Each row holds the
date and time (Malaysia time), the full name, the email, the phone number and the site language.

How it works:

1. A visitor sends the form.
2. The website's server (`server/testers/ios.js`) checks the details, then passes them to a small script that lives
   inside your sheet (`ios-testers.gs`, in this folder), along with a secret only the server and the script know.
3. The script checks the secret and the details again, skips anyone already on the list (same email or same phone),
   adds the row and answers.
4. The visitor sees "You are on the list" only after the script has answered. If anything fails, they see "Your
   details were not saved" and can try again or message BYKI on WhatsApp.

The browser never sees the script's address or the secret. Both live only in Vercel's settings and in the script.

## Set it up (about 10 minutes, once)

Do this signed in to the Google account that should own the sign-ups.

1. **Open the sheet.** Use the Google Sheet you made for this, or create one, for example "BYKI iPhone testers".
   The sign-ups go to their own tab (step 3), so the sheet's other tabs stay as they are.
2. **Add the script.** In the sheet, open **Extensions → Apps Script**. Delete the sample code, paste in the whole of
   `ios-testers.gs`, and press **Save**.
3. **Run setup.** In the function menu at the top, choose **setup** and press **Run**. Google asks you to allow the
   script to use your sheet: choose your account and allow it. (Google may say the app is not verified. It is your own
   script: choose **Advanced**, then **Go to … (unsafe)**.)
   When it finishes, open the **Execution log**. It shows a line starting "In Vercel, set IOS_TESTERS_SECRET to:"
   followed by a long code. That code is the secret. Keep this tab open for step 5.
   Setup also adds a tab called **iPhone testers** with its headings. Keep that tab's name as it is.
4. **Publish the script as a web app.** Press **Deploy → New deployment**. Press the gear next to "Select type" and
   choose **Web app**. Set:
   - Description: BYKI iPhone testers
   - Execute as: **Me**
   - Who has access: **Anyone**

   Press **Deploy**, then copy the **Web app URL**. It ends in `/exec`.
   "Anyone" lets the website's server reach the script without a Google sign-in. It cannot read the sheet: the script
   only adds rows, and only when the request carries the secret.
5. **Put both values in Vercel.** In Vercel, open the project, then **Settings → Environment Variables**, and add:
   - `IOS_TESTERS_URL`: the web app URL from step 4
   - `IOS_TESTERS_SECRET`: the secret from step 3

   Tick **Production** (and **Preview** if you test on preview links). Do this in each Vercel project that serves the
   site: the live site's project (the one for www.bykiofficial.com) and, to test on byki-stage.vercel.app first, the
   stage project. If your developer manages the live project, he can add them; give him the secret directly.
6. **Redeploy.** A deployment uses the settings it was built with. If the site is deployed again after step 5 (for
   example by the next push), that is enough. Otherwise open **Deployments** in Vercel and, on the latest one, choose
   **Redeploy**.
7. **Test it.** Open /iphone on the site and sign up with your own details. A row appears in the sheet within a few
   seconds. Send the same details again: the page says "You are already on the list" and no second row appears. You
   can delete your test row afterwards.

Keep the secret to yourself: don't paste it in a chat or an email.

## Later

- **Changing the script:** paste the new code, save, then **Deploy → Manage deployments**, edit (pencil icon), choose
  **Version: New version** and **Deploy**. The web app URL stays the same, so Vercel needs no change.
- **A new secret** (if it was ever shared): in Apps Script open **Project Settings → Script Properties**, delete
  `TESTERS_SECRET`, run **setup** again, and put the new secret in Vercel (step 5), then redeploy (step 6).
- **Who can see the sign-ups:** whoever you share the sheet with. The web app never shows them: opening its URL in a
  browser only says it is running.
- **If "Anyone" is not offered** in step 4 (some Google Workspace accounts block it): ask your Workspace admin to allow
  it, or use a personal Google account for this sheet.
- **If the page says "Your details were not saved":** check both Vercel values are set and that you redeployed after
  setting them, that the web app's access is "Anyone", and that the URL ends in `/exec`. The admin health page names
  an `IOS_TESTERS_URL` that is not a web app address.

## For developers

- Endpoint: `POST /api/ios-testers`, JSON `{ name, email, phone, lang }`, through `api/index.js` and
  `server/router.js`. Answers: 200 `{ ok: true, status: 'added' | 'duplicate' }`; 400 `{ error: 'invalid', field }`;
  403 `origin`; 415; 413; 429 `rate_limited`; 503 `not_configured` or `busy`; 502 `save_failed`.
- Checks: `src/lib/tester.js` (browser) and `server/testers/ios.js` (server) are kept the same by
  `tools/tester-parity.test.mjs`. The script is tested in `tools/tester-sheet.test.mjs`, the route in
  `server/test/ios-testers.test.js`.
- Text that could be read as a formula (a leading `=`, `+`, `-` or `@`) is written with a leading apostrophe, so the
  sheet keeps it as text.
