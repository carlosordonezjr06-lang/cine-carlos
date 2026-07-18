# Cine.Carlos — Portfolio

Portfolio website for Carlos Ordonez — Los Angeles-based film producer, editor, and photographer.

- **Live site:** deployed from `index.html` (single-file site, no build step)
- **`index.html`** — the deployed page (same content as `index.html.csc/FINAL PORT.html`, the local master copy)
- Photos are hosted on Cloudinary, videos embed from YouTube, contact/feedback forms run through Formspree, and booking runs through Calendly.
- **Installable app (PWA):** `manifest.webmanifest` + `sw.js` make the site installable on phones. On iPhone: open the live site in Safari → Share → **Add to Home Screen**. On Android: open in Chrome → menu → **Install app** (or "Add to Home screen"). The site then opens full-screen like a native app and keeps working offline.

## Deploying

Any static host works. For Cloudflare Pages: **Workers & Pages → Create → Pages → Connect to Git** → pick this repo → no build command → output directory `/` → Deploy. GitHub Pages: **Settings → Pages → Deploy from branch → main → / (root)**.
