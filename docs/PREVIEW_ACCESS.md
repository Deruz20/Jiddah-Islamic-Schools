# Client Preview Access & Deployment Guide (`PREVIEW=1`)

This preview build is strictly private for **Jiddah Islamic Schools** leadership review and is **never** intended for public search indexing.

## 1. Build Modes
- **Client Preview Build (Allows clearly tagged sample content):**
  ```bash
  PREVIEW=1 npm run build
  # or: npm run build:preview
  ```
  Automatically:
  - Emits `<meta name="robots" content="noindex, nofollow, noarchive">` on every page.
  - Writes `dist/robots.txt` (`Disallow: /`) and `dist/_headers` (`X-Robots-Tag: noindex, nofollow, noarchive`).
  - Strips `/design-lab` from `dist/`.
  - Includes the hidden checklist page at `/preview-notes`.
  - Enables the lightweight **Client Preview Gate**.

- **Production Build (Strict Launch Guard):**
  ```bash
  npm run build
  ```
  Automatically **fails with a non-zero exit code** if ANY `Sample — school to confirm`, `Pending Bursar confirmation`, or `To be confirmed` placeholder (`data-sample-id` / `data-tbc-id`) remains anywhere on the site, and strips `/preview-notes` and `/design-lab`.

## 2. Sharing the Private Preview with School Leadership
- **Recommended Hosting:** Deploy `dist/` to an unguessable private preview subdomain (e.g., Cloudflare Pages private preview branch or `jiddah-review-<random>.pages.dev`).
- **One-Click Shareable Link (Unlocks Gate Automatically):**
  Append `?access=jiddah-nsaggu-2027-review` (override via `PREVIEW_TOKEN=...` at build time):
  `https://<preview-host>/?access=jiddah-nsaggu-2027-review`
- **Manual Passcode Entry:**
  Default passcode: `JIDDAH2027` (override via `PREVIEW_PASSCODE=...` at build time).
- **Hidden School Content Checklist (Printable PDF):**
  `https://<preview-host>/preview-notes` (not linked from main navigation or footer).
