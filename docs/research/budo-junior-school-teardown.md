# Competitor Teardown: Budo Junior School (`budojunior.com`)

**Market Benchmark Role:** Historic prestige Ugandan primary school (Christian ethos, P.1–P.7) representing **parent expectations for academic structure, heritage trust, and term communications** in the Wakiso/Kampala corridor.

## 1. Evidence & Audit Sources
- **Live Site Inspected (via `curl`):** Direct HTML parsed from `https://budojunior.com/` plus `about.php`, `academics.php`, `admissions.php`, `school-life.php`, `news.php`, and `events.php` (saved in session scratch logs).
- **Automated Browser / Lighthouse Block (`UNVERIFIED` Metrics):** Hostinger CDN (`hcdn`) returned **HTTP `403`** to both Playwright headless Chromium and Lighthouse (`ERRORED_DOCUMENT_REQUEST`), so live Lighthouse scores and live-rendered Playwright screenshots are **`unverified`**.
- **Fallback Visual Inspection:** Local snapshot `../Home _ Budo Junior School.html` rendered via Playwright across all three viewports:
  - Desktop (`1440×900`): [`docs/research/screenshots/budo_fallback_desktop_1440.png`](./screenshots/budo_fallback_desktop_1440.png)
  - Tablet (`768×1024`): [`docs/research/screenshots/budo_fallback_tablet_768.png`](./screenshots/budo_fallback_tablet_768.png)
  - Mobile (`390×844`): [`docs/research/screenshots/budo_fallback_mobile_390.png`](./screenshots/budo_fallback_mobile_390.png)

---

## 2. Sitemap, Navigation & Page Templates
- **Core Navigation Routes (`7` top links + `Apply Now` CTA):**
  `/`, `/about.php`, `/academics.php`, `/school-life.php`, `/news.php`, `/events.php`, `/admissions.php`, plus anchor `/#contact`. Article detail routes use query IDs (`/news.php?id=...`, `/events.php?id=...`).
- **Editorial Strengths (`budo_fallback_desktop_1440.png`):**
  - Strong mission-first hero headline (`"To produce God fearing citizens who are ready to take up the challenges of leadership in a modern world"`), single-row white navbar with crest + clear primary CTA (`Apply Now`).
  - Clear Ugandan **P.1–P.7 Primary Sectional Breakdown** (`academics.php`: Lower/Mid/Upper Primary progression across English, Mathematics, Science, Social Studies, RE, ICT, Art, and Reading culture).
  - Living parent communication hub (`/news.php` and `/events.php` covering sports matches, parent notices, circulars, and Visitation Day).

---

## 3. Admissions Flow, Forms, Trust Signals & Content Gaps
- **Dead-End Admissions (`admissions.php`):** Displays `"Application for 2027 — Application window is closed till further notice."` with **zero interactive forms (`forms: 0` across all 7 audited PHP pages!)**, no downloadable fee schedule, no requirements checklist, and no waitlist/inquiry capture!
- **Fee Opacity:** **Zero fee figures (`UGX` / tuition breakdown) found anywhere** in all 7 parsed HTML pages (`fees_mentions: []` beyond `"stylesheet"`/`"ownership"` regex hits).
- **Editorial & QA Embarrassments (Live HTML Verified):**
  - Uncleaned CMS placeholder text leaked directly onto live pages (`school-life.php` & `home`: `"The admin dashboard can update these values to reflect the school’s culture..."`).
  - Repeated spelling typos (`"Visitaion Day"` on Home, `events.php`, and `school-life.php`).
  - Contact email uses a legacy free consumer address (`bjs36@rocketmail.com`, landline `+256 -414-375715`, `P.O.Box 15121 Kampala, Kibuye`).
- **Visual Bug in Fallback Mobile Hero (`budo_fallback_mobile_390.png`):** Carousel left/right arrows and dot controls collide directly on top of the `Explore Academics` and `Applications` CTA buttons at `390px` width!

---

## 4. Accessibility, SEO & Technical Audit
| Metric / Check | Observed Value (Live PHP HTML) | Assessment |
|---|---|---|
| **Mobile Lighthouse Scores** | **`UNVERIFIED`** (Hostinger WAF `403` blocked crawler) | Anti-bot WAF blocks link previews, social scrapers, & bots |
| **Meta Descriptions** | **`0 / 7` pages** have `<meta name="description">` | Major SEO gap |
| **Canonical URLs** | **`0 / 7` pages** have `<link rel="canonical">` | Duplicate URL query risk |
| **H1 Usage** | `1` clear semantic `<h1>` on all 7 pages | Good structural baseline |
| **Image `alt` Coverage** | Home: **`11/13` missing `alt`**; Academics: `6/7`; School Life: `7/8`; News: `6/7`; About: `5/8` | Severe screen-reader accessibility failure |
| **Interactive Forms** | **`0` forms across all 7 pages** | Parents must call an unlinked landline (`414`) |
| **Visual Crest Handling** | Maroon hero wraps a white rectangular JPEG logo (`budo_fallback_desktop_1440.png`) instead of transparent SVG | Looks pasted rather than integrated |

---

## 5. Strategic Lessons for Jiddah Islamic Schools
- **Copy:** Clear Ugandan **P.1–P.3 / P.4–P.5 / P.6–P.7** (plus Nursery & Tahfeedh for Jiddah) progression framing, active **News/Circulars & Term Events** pages, and confident values-led headline typography.
- **Avoid at All Costs:** Aggressive Hostinger `403` bot blocking (breaks WhatsApp link previews & Google indexing), dead `"Applications closed"` walls with no waitlist/inquiry form, missing `alt` text (`11/13` missing), transparent-background-less JPEG crests, leaking CMS helper copy, and hidden fee schedules.
