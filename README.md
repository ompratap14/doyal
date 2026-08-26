# Artistic Doyal — Art Studio

Original hand-made art by Doyal — from charcoal shadow to festival colour.
Browse originals, view the gallery, and start a commission over WhatsApp.

This is an installable **Progressive Web App (PWA)**: a single-page site with a
3D intro, gallery lightbox, offline support (service worker) and an
"Install app" button on supported devices.

## What's inside

```
.
├── index.html              # The entire site (styles + markup + scripts inline)
├── manifest.webmanifest    # PWA manifest (name, colours, install icons)
├── sw.js                   # Service worker (offline caching)
├── icons/                  # Logo + app icons
│   ├── logo-mark.png       # Circular logo used in nav / footer / intro
│   ├── logo-512.png        # Square logo (social share image)
│   ├── logo-full.png       # Original full-resolution logo
│   ├── favicon.png         # Browser-tab icon
│   ├── apple-touch-icon.png
│   ├── icon-192.png        # Android install icon
│   ├── icon-512.png        # Android install icon
│   └── maskable-512.png    # Adaptive/maskable install icon
├── .github/workflows/deploy.yml   # Auto-deploy to GitHub Pages
└── .nojekyll               # Serve all files as-is (no Jekyll processing)
```

The **Artistic Doyal Art Studio** logo appears in the browser tab (favicon),
the installed-app icon and splash, the 3D intro, the top navigation bar, the
footer, and as the social-share preview image.

## Run it locally

It's a static site — no build step. Any static server works:

```bash
# Python (built in)
python3 -m http.server 8080
# then open http://localhost:8080
```

> Open it through a local server (not by double-clicking the file). The
> service worker and PWA install only work over `http://localhost` or `https://`.

## Deploy to GitHub Pages (automatic)

1. Create a new repository on GitHub and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Artistic Doyal art studio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub go to **Settings → Pages** and set **Source: GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) runs on every push to
   `main` and publishes the site. Your URL will be:
   `https://<your-username>.github.io/<your-repo>/`

All asset paths are relative, so it works whether the site lives at the domain
root or under a `/<your-repo>/` sub-path.

## Deploy without Actions (branch method)

Alternatively, in **Settings → Pages** choose **Deploy from a branch →
`main` / root**. GitHub serves the folder directly (the `.nojekyll` file keeps
the `icons/` folder intact).

## Updating the site later

- Edit content in `index.html`.
- If you swap the logo, replace the files in `icons/` (keep the same names) and
  bump the cache name in `sw.js` (e.g. `doyal-v2` → `doyal-v3`) so returning
  visitors get the new assets instead of the cached ones.

## Contact

- WhatsApp: +91 98107 94079
- Email: doyalsingh282006@gmail.com

---

© Artistic Doyal Art Studio. All artworks are original and copyrighted to the
artist. All rights reserved.
