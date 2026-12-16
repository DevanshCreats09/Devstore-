# DevStore

A small Android apps and games directory in HTML, CSS and JavaScript. Sign-in and deployment have **not been tested**. Use the checklist at the end.

## Files
`index.html`, `style.css`, `script.js`, `firebase.json` (Hosting settings), `README.md`. Keep them in one folder.

## 1. Set up Firebase (in your phone's browser)
1. Open https://console.firebase.google.com and choose your existing project. Turn on "Desktop site" if menus are hidden.
2. Project settings > General > Your apps. Pick your web app, or add one with the `</>` button.
3. Copy the `firebaseConfig` values.
4. Authentication > Sign-in method > Google > Enable, choose a support email, Save.

The free Spark plan is enough for this site. The web API key is meant to be in website code; never add a service account key or other secret.

## 2. Upload and add your config (Google Cloud Shell, free)
1. Download `devstore.zip` to your phone.
2. Open https://shell.cloud.google.com and sign in with the Google account that owns the project.
3. In the terminal's three-dot menu choose **Upload**, then pick `devstore.zip`.
4. Run:

       unzip devstore.zip
       cd devstore
       nano script.js

5. Replace the four `PASTE_...` values at the top. Save with Ctrl+O, Enter, then exit with Ctrl+X. (Cloud Shell or your keyboard app needs a Ctrl key.)

## 3. Publish for free
In the same folder:

    firebase login --no-localhost
    firebase deploy --only hosting --project YOUR_PROJECT_ID

Follow the login link and paste the code back. If `firebase` is not found, use `npx firebase-tools` in its place. The command prints your address, usually `https://YOUR_PROJECT_ID.web.app`.

**Warning:** deploying replaces whatever is already on that Hosting site. If your project already hosts a website, create a second Hosting site first.

To update: edit the files and run the deploy command again.

## 4. Test checklist
- [ ] The site opens at your `.web.app` address.
- [ ] Search, categories, Apps, Games and detail pages work.
- [ ] Each download button opens the expected publisher page.
- [ ] Sign in works, Profile shows your name, Sign out works.
- [ ] A rating stays after reloading.

## Troubleshooting
- `auth/unauthorized-domain`: Authentication > Settings > Authorized domains, add your site's domain.
- `auth/operation-not-allowed`: enable the Google provider.
- `auth/popup-blocked`: allow pop-ups. Use Chrome, not a browser inside another app.
- Opening `index.html` straight from phone storage will not work properly; test on the deployed address.

## Adding apps
Copy a line in the `items` list in `script.js` and give it a new `id`. Link only to the publisher's own page or a trusted store, open the link to check it, and never label a file "safe" unless you have verified it. The list is trusted code: do not fill it with visitor input.

## About the links and ratings
Links were matched to search results on 16 December 2026. No files were downloaded or scanned. There are no made-up ratings: each visitor's stars are stored only in their own browser.
