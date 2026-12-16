# CraftHigh Studio — Publisher Hub & App Legal Directory (`TChi91Bis.github.io`)

Official static publisher hub and legal-document host for **CraftHigh Studio**, founded by **Fethi Dechaicha** (`TChi91Bis`).
Built under the **Carbon & Kiln Vermilion v2.0** design system and deployed directly from the `main` branch via GitHub Pages with **zero build step**.

## Live URL Directory

| Purpose | URL |
| :--- | :--- |
| **CraftHigh Studio Homepage** | `https://tchi91bis.github.io/` |
| **AdMob `app-ads.txt`** | `https://tchi91bis.github.io/app-ads.txt` |
| **Web App Manifest** | `https://tchi91bis.github.io/site.webmanifest` |
| **Sitemap** | `https://tchi91bis.github.io/sitemap.xml` |
| **Veil — App Showcase** | `https://tchi91bis.github.io/veil/` |
| **Veil — Privacy Policy** | `https://tchi91bis.github.io/veil/privacy-policy.html` |
| **Veil — Terms of Service** | `https://tchi91bis.github.io/veil/terms.html` |
| **Oh My Blocks! — Game Showcase** | `https://tchi91bis.github.io/oh-my-blocks/` |
| **Oh My Blocks! — Privacy Policy** | `https://tchi91bis.github.io/oh-my-blocks/privacy-policy.html` |
| **Oh My Blocks! — Terms of Service** | `https://tchi91bis.github.io/oh-my-blocks/terms.html` |

## Flipping an App Live on Google Play

When an app transitions from Closed Testing to Production on Google Play:

1. Open `assets/js/apps-config.js`.
2. Change `status: "coming_soon"` to `status: "live"` for that app and verify its `playStoreUrl`.
3. Optionally update the static fallback CTA `href` in `index.html` and `<app-slug>/index.html` for no-JS crawlers.
4. Commit and push to `main`.

Every status badge and button on both the homepage and the app's showcase page updates automatically.

## Adding a New App or Game

1. **Optimize artwork** into `assets/apps/<slug>/` (`icon.webp`, `icon.png`, `feature.webp`, `feature.png`, and `screenshots/*.webp`).
2. **Register the app** in `assets/js/apps-config.js` under `apps["<slug>"]`.
3. **Create the app folder** `<slug>/` by copying `veil/` (for an app) or `oh-my-blocks/` (for a game):
   - `<slug>/index.html`
   - `<slug>/privacy-policy.html`
   - `<slug>/terms.html`
4. **Add the card & legal row** in `index.html` (and update the filter button counts).
5. **Preview locally** and verify links before pushing to `main`:
   ```bash
   python3 -m http.server 8080
   ```
   Open `http://127.0.0.1:8080/`.
