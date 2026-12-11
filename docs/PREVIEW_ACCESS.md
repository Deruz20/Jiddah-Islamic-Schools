# Client Preview Access Protection & Vercel Deployment Guide

This preview build is strictly private for **Jiddah Islamic Schools** review. Search-engine indexing is blocked across all three layers:
- HTML `<meta name="robots" content="noindex, nofollow, noarchive">` on every page
- Generated `dist/robots.txt` (`User-agent: *` / `Disallow: /`)
- HTTP response header `X-Robots-Tag: noindex, nofollow, noarchive` via [`vercel.json`](../vercel.json)

---

## 1. Deploying & Protecting on Vercel (Primary Method)

[`vercel.json`](../vercel.json) is preconfigured with:
- **Build Command:** `PREVIEW=1 npm run build`
- **Output Directory:** `dist`
- **Security & Privacy Headers:** `X-Robots-Tag: noindex, nofollow, noarchive`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`

### Dashboard Setup (Exact Click Path)
1. Open **[vercel.com/new](https://vercel.com/new)** → **Import Git Repository** → select `Deruz20/Jiddah-Islamic-Schools`.
2. Confirm **Framework Preset:** `Astro`, **Build Command:** `PREVIEW=1 npm run build`, **Output Directory:** `dist`.
3. Under **Environment Variables**, add `PREVIEW` = `1` (scoped to Production & Preview), then click **Deploy**.
4. Open the deployed project → **Settings** → **Deployment Protection**:
   - Turn ON **Vercel Authentication** (standard free protection: requires invited Vercel reviewers to sign in, returning HTTP `401`/login screen when logged out) **OR** turn ON **Password Protection** (Pro add-on: set a single shared password for school leadership).
   - Under **Protection Scope**, apply protection to **All Deployments** (both Preview and Production branches) so the preview URL is never publicly readable.
   - *(Optional)* Under **Settings → Deployment Protection → Protection Bypass for Automation / Shareable Links**, generate a time-limited or revocable reviewer share link for the Headteacher & School Bursar.
5. Verify while logged out (private/incognito window): visiting the preview URL must return a Vercel login/password gate or `401` and carry `X-Robots-Tag: noindex, nofollow, noarchive`.

### CLI Deploy Option
```bash
npx vercel login
npx vercel link
npx vercel env add PREVIEW production   # enter: 1
npx vercel --prod
```

---

## 2. Reviewing Preview Notes & Asset Inventory
Once authenticated into the protected preview:
- **School Content Checklist (hidden from nav, printable PDF):** `/preview-notes`
- **Complete Image & Video Slots Inventory (hidden from nav):** `/preview-notes/assets`
- **Offline Printable Checklist PDF:** [`docs/Jiddah_Website_Client_Content_Checklist.pdf`](./Jiddah_Website_Client_Content_Checklist.pdf)

---

## 3. Production Build Safety Guard
- **Client Preview Build:** `PREVIEW=1 npm run build` (passes with tagged samples, keeps `/preview-notes` & `/preview-notes/assets`, writes `Disallow: /` `robots.txt`, removes `/design-lab`).
- **Normal Production Build:** `npm run build` **fails automatically** while any sample/stock/TBC placeholder remains anywhere in shipped HTML, and removes `/design-lab` and `/preview-notes`.

---

## 4. Insecure Client-Side Fallback Gate (Disabled by Default)
> **WARNING — NOT SECURE:** The legacy client-side JS passcode modal inside `src/components/shell/PreviewGate.astro` is **disabled by default**. Client-side JavaScript gates do **not** protect HTML source or assets and must **never** replace Vercel Deployment Protection on a hosted URL. Enable with `PREVIEW=1 PREVIEW_CLIENT_FALLBACK=1 npm run build` strictly for offline local demos.
