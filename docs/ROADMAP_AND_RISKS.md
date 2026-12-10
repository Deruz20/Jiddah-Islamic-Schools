# Phased Build Roadmap, Open Question Gates & Risk Register

**Status:** Planning Complete — **Awaiting explicit user approval before any site code or media processing starts.**

---

## 1. Phased Implementation Roadmap

### Stage A — School Sign-Off & Content Lock *(Pre-Build Gate)*
- **Owner:** School Administration / User + Engineering
- **Actions:** Resolve priority commercial & safeguarding items in [`docs/OPEN_QUESTIONS.md`](./OPEN_QUESTIONS.md):
  - Confirm active phone / WhatsApp numbers (`OQ-01`), domain/email (`OQ-02`), and Google Maps pin (`OQ-03`).
  - Bursar/Headteacher sign-off on **2027 Day/Boarding/Tahfeedh tuition tier mappings** (`OQ-04`, `OQ-05`), uniform guide (`OQ-11`), SchoolPay/bank instructions (`OQ-06`), and typo fix (`"without all the above"`).
  - Approve official founding story (`OQ-08`), real UNEB/IPLE exam benchmarks (`OQ-09`), staff portraits (`OQ-10`), logo lockup (`OQ-12`), form delivery inbox (`OQ-13`), and photo consent (`OQ-14`).
- **Exit Gate:** Approved `content-lock` answers merged cleanly into `docs/OPEN_QUESTIONS.md` (no speculative pricing or unverified numbers allowed into build).

### Stage B — Brand Asset Vectorization & Media Pipeline
- **Actions:**
  - Vectorize `JIDDA ISLAMIC.pdf` cleanly into emerald + monochrome white `.svg` marks + multi-size favicon/manifest icons.
  - Filter authentic photos from `/mnt/backup/old-pc_desktop/...` and `../brochure/`, **strictly excluding** `"Budda Islamic Junior"` (`BURST250725...`), `.trashed-*`, and the `1.69 GB` copy (`VID_20260302_135234 - Copy.mp4`).
  - Batch-optimize approved photography into responsive `AVIF`/`WebP` derivatives (`sharp`), ensuring hero `< 80 KB` and zero unapproved identifiable student close-ups.
- **Exit Gate:** Localized `public/brand/` and `src/assets/photos/` manifest checked (`0` oversized `>150 KB` photos).

### Stage C — Design System & Clean Astro Shell (`No Bishop Foley Content Leftovers`)
- **Actions:**
  - Cleanly strip/replace all Bishop Foley copy, CSS, jQuery/Slick bloat, and `.html` routes while preserving our proven Astro 7 TypeScript build architecture and `node ./node_modules/astro/astro.js` scripts.
  - Implement global CSS tokens (`DESIGN_DIRECTION.md`), self-hosted subsetted fonts (`Fraunces` + `Plus Jakarta Sans` + `Amiri` RTL), SVG `<Icon />`, geometric hairline dividers, 2-tier Header + 6 MegaMenus + `Current Families ▾` drawer + Mobile Accordion Drawer + Footer.
- **Exit Gate:** `astro build` exits `0` with `0` TypeScript/check warnings; `0px` horizontal overflow across `360px`–`1440px`; all MegaMenus + mobile drawer verified via Playwright.

### Stage D — Core Pages, Fee Tools & Interactive Pathways
- **Actions:**
  - Build Homepage (`/` — 9-band cadence: Hero + 3 Pathways, Welcome Crest, Stats Tabs, Visit Split, Community Perspectives Q&As, Mission Band, 2027 Term Calendar/Daily Routine Toggle, Pre-Footer).
  - Build all 6 content pillars + Current Families hub (`~28–30` routes from `SITEMAP_AND_CONTENT_PLAN.md`), interactive Fee & Buy-Out Matrix, Boarding `04:00 AM–10:00 PM` Schedule, `apply` Pre-Registration Form, and `contact` Map/WhatsApp Form.
  - Remove legacy placeholder text (`TODO`s or `[TBC]` banners must only appear if explicitly postponed by school admin).
- **Exit Gate:** `0` 404 internal links; `100%` of forms validated client- and handler-side; WhatsApp fallback working.

### Stage E — Performance, Accessibility, SEO & Live Launch QA Gate
- **Actions:**
  - Run automated Playwright visual + DOM verification across `360x800`, `390x844`, `768x1024`, `1280x800`, `1440x900` (`0` broken images, `0` console errors, `0` horizontal overflow).
  - Run Mobile Lighthouse v13.8 across `/`, `/admissions/fees`, `/admissions/apply`, `/academics`, `/tahfeedh`, `/contact` asserting **Perf `>= 95`**, **A11y `>= 95`**, **Best Practices `>= 95`**, **SEO `100`**, and **Home initial load `<= 300 KB`**.
  - Validate JSON-LD (`School` + `FAQPage`), XML sitemap, Open Graph WhatsApp cards, and zero WAF `403` crawler blocking on target edge host.
- **Exit Gate:** Signed-off launch checklist + production deploy to approved domain (`OQ-02`).

---

## 2. Consolidated Risk & Mitigation Register
| Risk | Severity | Root Cause | Concrete Mitigation |
|---|---|---|---|
| **R-01: Unconfirmed Fees / Phone Numbers Going Live** | **Critical** | Circulars differ across 2022–2027 docs (`OQ-01`, `OQ-04`, `OQ-05`) | Enforce build-time `OPEN_QUESTIONS` lock flag; block launch if any fee row or phone lacks explicit admin verification |
| **R-02: Contaminated / Unconsented Media Leak** | **High** | Raw folders mix Jiddah photos with `"Budda Islamic Junior"`, `.trashed-*`, & minor close-ups (`OQ-14`) | Enforce strict `Stage B` allowlist manifest audited visually before any `sharp` export enters `src/assets/` |
| **R-03: Mobile Bundle Bloat Hurting Rural Parents** | **High** | Temptation to copy Bishop Foley video/GIF patterns or heavy slider JS | Zero jQuery/Slick/auto-video; strict `<= 300 KB` mobile transfer gate in `Stage E` |
| **R-04: Broken Form / Lost Inquiries** | **High** | Static SSG sites lack a built-in mail database (`OQ-13`) | Pair edge form relay + client confirmation + instant WhatsApp summary prefill fallback |
| **R-05: Subtle Bishop Foley Brand Leakage** | **Medium** | Rebuilding inside existing repo could accidentally leave old CSS/HTML/strings | Clean Stage C brand purge + automated grep audit checking `0` matches for `foley`/`catholic`/`madison heights`/`renweb` before Stage D finishes |
| **R-06: Arabic Typography / RTL Rendering Defects** | **Medium** | Un-tagged Arabic runs break punctuation on Android Chrome | Wrap every Arabic run in explicit `<span lang="ar" dir="rtl">` tested on mobile viewport |
| **R-07: Host Crawler Blocking (`403`)** | **Medium** | Default shared PHP WAFs block social scrapers & bots (seen on Budo) | Host static output on Cloudflare Pages / edge CDN with Googlebot & `WhatsApp` user-agent verification |
