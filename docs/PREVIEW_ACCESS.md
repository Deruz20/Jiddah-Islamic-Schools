# Client Preview Access Protection & Deployment Guide

This preview build is strictly private for **Jiddah Islamic Schools** review. Search-engine indexing is blocked at three layers (`<meta name="robots" content="noindex, nofollow, noarchive">`, `dist/robots.txt` `Disallow: /`, and HTTP `X-Robots-Tag: noindex, nofollow, noarchive`).

---

## 1. Recommended Real Server-Side Protection (Choose One)

### Option A — Cloudflare Pages + Edge HTTP Basic Auth (Included in Repo, Free Tier)
This repository already includes [`functions/_middleware.ts`](../functions/_middleware.ts), which enforces real server-side **HTTP 401 Basic Authentication** at the Cloudflare Edge **before** any HTML or asset leaves the server.

1. Connect the GitHub repository to **Cloudflare Pages** (or deploy via `npx wrangler login` -> `npx wrangler pages deploy dist --project-name=jiddah-preview`).
2. Configure **Build settings**:
   - **Build command:** `PREVIEW=1 npm run build`
   - **Build output directory:** `dist`
3. Under **Settings → Environment variables**, add:
   - `PREVIEW` = `1`
   - `PREVIEW_MODE` = `1`
   - `PREVIEW_BASIC_AUTH` = `jiddah:<choose-a-strong-password>` *(stored as an Encrypted Secret)*
4. Redeploy. Every visitor hitting the preview URL receives a native browser `401 Unauthorized` prompt before any page HTML is returned.

### Option B — Cloudflare Zero Trust Access (Email OTP Allowlist, Recommended for School Leadership)
For passwordless one-time email codes (no shared password to leak):
1. Deploy on **Cloudflare Pages** with `PREVIEW=1 npm run build` (leave `PREVIEW_BASIC_AUTH` unset if using Access).
2. In **Cloudflare Dashboard → Zero Trust → Access → Applications → Add an application → Self-hosted**:
   - Set **Application domain** to your preview hostname (e.g., `jiddah-preview.pages.dev`).
   - Add an **Allow** policy listing only approved reviewer emails (e.g., project lead + school leadership emails).
   - Enable **One-time PIN** login method.
3. Cloudflare blocks all unauthenticated traffic at the network edge and emails a 6-digit login code only to allowlisted addresses.

### Option C — Vercel or Netlify Built-In Password Protection
Both [`vercel.json`](../vercel.json) and [`netlify.toml`](../netlify.toml) are preconfigured with `PREVIEW=1 npm run build` and `X-Robots-Tag: noindex, nofollow, noarchive`:
- **Vercel:** Project Settings → **Deployment Protection** → enable **Password Protection** (or **Vercel Authentication**) on Preview/Production deployments.
- **Netlify:** Site Configuration → **Access & security → Visitor access** → enable **Site password protection** (Pro plan).

---

## 2. Build Modes & Production Safety Guard
- **Client Preview Build (`PREVIEW=1`):**
  ```bash
  PREVIEW=1 npm run build
  # or: npm run build:preview
  ```
  Allows tagged sample items (`Sample — school to confirm`, `Pending Bursar confirmation`, `To be confirmed`), keeps hidden `/preview-notes`, writes `Disallow: /` `robots.txt` + `X-Robots-Tag` headers, and strips `/design-lab`.
- **Production Build (Strict Launch Guard):**
  ```bash
  npm run build
  ```
  Automatically **fails with exit code `1`** if ANY sample or TBC placeholder remains anywhere in shipped HTML, and removes both `/design-lab` and `/preview-notes`.

---

## 3. Insecure Client-Side Fallback Gate (Disabled by Default)
> **WARNING — NOT SECURE:** The legacy client-side JS passcode modal inside `src/components/shell/PreviewGate.astro` is **disabled by default**. Client-side JavaScript gates do **not** protect HTML source or assets because the browser downloads the full page before JS runs.

Enable it **strictly** for offline/local static demos where no server/edge middleware exists:
```bash
PREVIEW=1 PREVIEW_CLIENT_FALLBACK=1 PREVIEW_PASSCODE=JIDDAH2027 npm run build
```
Never rely on `PREVIEW_CLIENT_FALLBACK=1` on a publicly reachable host.
