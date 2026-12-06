# SEBI Grade A IT Study Tracker — PWA v1.0

Mobile-first edition based on the existing SEBI v4.6 tracker and mobile preview.
No APK, Android Studio, server-side application, AI API key or account is required to run the tracker. A one-time deployment to HTTPS is required for installation and offline caching.

## Deploy from your phone (GitHub Pages example)

1. Extract the ZIP with your Android file manager. In Chrome, open https://github.com/new and sign in to your GitHub account. Enable **Desktop site** in the Chrome menu if controls are missing.
2. Create a new **public** repository such as `sebi-study-tracker` (GitHub Free Pages requires a public repository). Initialize it with a README, so a main branch exists.
3. Open the repository and use **Add file > Upload files**. Upload the six app files from the extracted folder directly into the repository root (not the ZIP and not a nested folder): `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `icon-maskable.png`. Commit to main. The optional empty `.nojekyll` file can also be uploaded if your file picker shows hidden files. The README is documentation only.
4. In repository **Settings > Pages**, select **Deploy from a branch**, branch `main`, folder `/(root)`, and Save. When deployment is complete, open the actual URL shown under Pages, usually `https://YOUR-USERNAME.github.io/sebi-study-tracker/`. Use the same URL/origin for later updates.
5. In current Chrome on Android, open the deployed URL online. Use Chrome's **Install app / Add to Home screen** (or More > Install app inside the tracker when Chrome offers the install prompt). Launch from the home screen. Under **More**, check that offline cache is confirmed, then test airplane mode by reopening the app. If offline cache is not confirmed, do not assume the app can start offline.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site and https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid

**Privacy:** Standard GitHub Pages hosting is public. Upload only the six application files (and optional .nojekyll), not progress backups, notes, PDF books, or any confidential or non-redistributable study material. The package includes existing study-data indexes and resource references; use public hosting only if you have the right to share the embedded material. Alternatively, use your own trusted HTTPS static host. The tracker doesn't send your progress to the hosting server. It does not sync across devices. Hosting updates can change the app's code, so keep the repository/account secure.

## Set up automatic local backups

- Create `Documents/SEBI Tracker Backups` using the phone's file manager, or select another dedicated folder inside Documents. Do not use a shared backup directory for unrelated apps.
- Open **More > Backup & settings > Choose backup folder**. Select the folder and grant read/write access. Check the last verified backup and verify the actual JSON file in your file manager.
- By default, automatic external backups are enabled, with same-day refresh after progress changes and no deletion. A local date-stamped `SEBI_Backup_YYYY-MM-DD.json` is created on the first app launch that day when access is available, and refreshed during active use. A conflicting file from a different installation is preserved and an alternate filename is used.
- A permission prompt may reappear on Android; select **Reconnect / back up** or choose the folder again. If external file access is unavailable, use **Download dated JSON** and check the actual file. A download request is not confirmation that the file was saved.
- The app checks on launch, resume, progress changes and while open. It cannot guarantee backups when closed, and does not silently download a file every day without permission.
- The app retains internal recovery snapshots in IndexedDB as well as its existing localStorage autosave. Clearing site data can remove BOTH internal copies. The external folder is separate. Copy important backups to another device for protection against phone loss or damage.
- Optional retention deletes only identifiable daily backups created by this installation; manual and pre-import/pre-reset snapshots are kept. Keep-all is default.

## Restore / transfer progress

Use **Import backup** for a JSON file from desktop v4.6 or the mobile preview. The app previews counts before replacement. Before import, MCQ merge or reset, it saves a recovery snapshot internally and tries to verify an external file. If only internal recovery succeeds, you must explicitly confirm proceeding; otherwise download a backup before retrying. External files include date and creation time. The ordinary v4.6 `version:1` state structure remains intact; additional backup metadata is ignored by the desktop validator. Backups contain resource references, not video/PDF contents.

Use **Backup history / restore** to inspect internal or accessible external snapshots. Use separate browser profiles or one active tracker tab per device; concurrent editing is not supported. Import is replacement, not conflict-resolving synchronization.

## PDFs / AI

Tap a mapped PDF reference, select the matching original PDF from local storage, then open it. Files stay on the phone and are not uploaded. File selections last for the current session. Your Android PDF viewer may not respect the page anchor, so the requested page number is displayed. AI prompt generation is local; external AI services, YouTube and online resources require network access.

## Updating the app

Upload the updated app files to the same HTTPS URL. A versioned service worker pre-caches the app shell and detects changes; a waiting update can be applied in More/Backup & settings. Export a backup before updating. Do not change hosting origins without exporting/importing progress.

## Validation status

- All four original embedded data blocks are preserved.
- Browser-rendered at 390px and core navigation checked; simulated folder/storage testing passed for date naming, same-day overwrite, collision handling, pre-import/reset recovery, restore, manual download and permission/write failures.
- Actual Android folder selection, persistent permission, install prompt and offline relaunch must be tested on the phone. The test environment blocks navigation to localhost, so the service worker has not been exercised in a real installed PWA here.
- No hosting account was connected and no public deployment was performed.
