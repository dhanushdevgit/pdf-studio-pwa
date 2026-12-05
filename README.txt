PDF STUDIO — INSTALLABLE PWA PACKAGE
====================================

WHAT'S INCLUDED
- index.html: your PDF Studio HTML with PWA metadata, safe-area support,
  whole-app fullscreen button, and service-worker registration.
- manifest.webmanifest: app name, icons, and fullscreen display preference.
- service-worker.js: app-shell caching and best-effort caching of the PDF libraries.
- icons/: app and home-screen icons.
- .nojekyll: tells GitHub Pages to publish the folder as plain static files.

YOUR ORIGINAL FILE
The original uploaded pdf-studio-upgraded.html was not changed. The PWA-ready
copy is index.html in this folder.

PUBLISH (FREE, NO CUSTOM DOMAIN) — GITHUB PAGES
1. Sign in to GitHub and create a new repository (Public is simplest).
2. Open the repository, choose Add file > Upload files.
3. Upload the CONTENTS of this folder (index.html, manifest.webmanifest,
   service-worker.js, and the icons folder). Do not upload only the ZIP.
4. Commit the upload to the main branch.
5. Open Settings > Pages. Under Build and deployment, select Deploy from a branch.
6. Select branch main and folder /(root), then Save.
7. Wait until GitHub Pages shows the published address. It will look like
   https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/ . Open that address.

INSTALL
- Android: open the published address in Chrome, use the menu, then Install app
  (or Add to Home screen if that's what Chrome shows).
- iPhone/iPad: open the address in Safari, tap Share > Add to Home Screen > Add.
- Windows: open it in Edge or Chrome and choose Install this site/app from the
  browser menu or address-bar install icon.

IMPORTANT NOTES
- Publish over HTTPS (GitHub Pages does this automatically). Do not open the
  file as file:// and do not install from a local HTML file.
- Keep internet access on for the first visit/install so the PDF libraries can
  be cached. The service worker pre-caches the app shell and attempts to cache
  PDF.js, its worker, and pdf-lib. If offline PDF handling fails after install,
  reconnect, open the app once, and reload it while online before going offline.
- The manifest requests fullscreen display. Android browsers may honor this
  for the installed PWA; iOS may present it as a standalone web app and can keep
  OS/browser-controlled system UI visible. A web app cannot force every device
  to hide system bars in every situation.
- The original editor keeps the currently opened PDF and edits in page memory;
  closing the app may require selecting the PDF again. This package does not
  add automatic document/session recovery.
- Test PDF open, annotation, reordering, export, and offline launch before
  relying on the app for important files.
