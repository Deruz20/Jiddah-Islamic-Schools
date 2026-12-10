# Competitor Teardown: Isar Primary School (`isarprimary.com`)

**Competitive Proximity:** **Immediate Neighbor.** Located right on **Buddo – Nsaggu Nakawuka Road** (`meta description`), directly targeting the exact same Wakiso/Kampala parent pool as Jiddah Islamic Schools and Bayan Learning Center.

## 1. Evidence & Audit Sources
- **Live Site Inspected:** `https://isarprimary.com/` (HTTP `200`) and `https://isarprimary.com/registration` (HTTP `200`).
- **Captured Screenshots:**
  - Desktop (`1440×900`): [`docs/research/screenshots/isar_desktop_1440.png`](./screenshots/isar_desktop_1440.png)
  - Tablet (`768×1024`): [`docs/research/screenshots/isar_tablet_768.png`](./screenshots/isar_tablet_768.png)
  - Mobile (`390×844`): [`docs/research/screenshots/isar_mobile_390.png`](./screenshots/isar_mobile_390.png)
- **Mobile Lighthouse Audit (v13.8):** Perf `59`, A11y `91`, Best Practices `96`, SEO `100`.

---

## 2. Sitemap, Navigation & Page Templates
- **Total Discovered Internal Routes:** **Only `2` routes** (`/` and `/registration`)!
- **Navigation Deficiencies:**
  - Look at `isar_desktop_1440.png`, `isar_tablet_768.png`, and `isar_mobile_390.png`: there is **no standard primary navigation menu (`navLinks: 0`)**—just a narrow red-and-navy bar with a tiny circular logo, three cryptic icon buttons (`Home`, `<`, `>`), and phone/email (`+256 781 865350`, `info@isarprimaryschool.com`).
  - Parents cannot click to dedicated pages for **Curriculum (P.1–P.7)**, **Nursery**, **Fees & Requirements**, **Tahfiz**, **Boarding Life**, **Calendar**, or **Contact/Map**. Everything is crammed onto one long Next.js scrolling homepage (`/`), with `/registration` as the lone sub-route.

---

## 3. Admissions Flow, Forms, Trust Signals & Content Gaps
- **Standout Strength — `/registration` Digital Intake Form:**
  Isar beats Bayan and Budo on **self-serve online registration UX**:
  - **Learner Information:** `learner_full_name` (`*`), `gender` (`Male`/`Female`), `date_of_birth` (`*`), `class_applying_for` (`P1`–`P7`), `previous_school`.
  - **Parent / Guardian Information:** `parent_guardian_name` (`*`), `phone_number` (`*`), `alternative_phone`, `email_address`, `home_address` (`*`), `relationship_to_learner` (`Father`/`Mother`/`Guardian`/`Other`).
  - **Transparent Fee Radio Selector:** `Day Scholar UGX 750,000` vs. `Boarding UGX 1,100,000`.
  - **Mobile-First Document Uploads:** 4 upload slots (`Previous School Report Card *`, `Birth Certificate Copy (Optional)`, `Passport Photo (1) *`, `Medical Report (Optional)`) featuring both **Camera Capture** (ideal for Ugandan parents using a smartphone!) and **File Upload** (`image/*,.pdf`).
- **Parent Triggers on Home (`/`):** Features prominent UI action triggers for `"Pay School Fees"` and `"Check Child Performance"` plus drone/aerial photography showing a clean multi-story classroom block, dedicated campus Masjid/minaret, and basketball/football pitches (`isar_desktop_1440.png`).
- **Major Content & Trust Gaps:**
  - **No `<h1>` on Homepage (`h1s: []`):** Heading hierarchy relies entirely on ten `<h5>` blocks (`headingOrder: ["H5"×10]`).
  - **Empty `<title>` on `/registration`:** Reported `title: ""` in live inspection.
  - **No Nursery/ECD Option in Registration:** `class_applying_for` only offers `P1`–`P7` (excluding Nursery parents).
  - **Shallow Depth & Unpolished Copy:** No detailed curriculum breakdown, no UNEB/IPLE track record, no term calendar, no daily boarding timetable, no downloadable requirements/uniform checklist, and awkward copy (`"theory-based"` / generic facility claims).

---

## 4. Accessibility, SEO, Visual & Performance Audit
| Metric / Check | Observed Value (Live `isarprimary.com`) | Assessment |
|---|---|---|
| **Mobile Lighthouse Scores** | Perf **`59`** · A11y **`91`** · Best Practices **`96`** · SEO **`100`** | Slow Next.js bundle for a 2-page site |
| **Core Web Vitals (Mobile)** | FCP **`2.9s`** · LCP **`4.3s`** · TBT **`610ms`** · CLS **`0`** · SI **`6.5s`** | Heavy unoptimized aerial images block LCP |
| **Total Mobile Payload** | **`3,079 KiB` (~3.0 MB)** (`77` requests on load, `loadEventMs: 12,609ms`) | `586 KB` + `253 KB` + `250 KB` + `242 KB` raw `.jpg`/`.jpeg` from R2 |
| **Horizontal Overflow** | Desktop **`0px`**, Tablet **`0px`**, Mobile **`0px`** | Responsive grid holds cleanly |
| **Image Hygiene** | **`2 / 14` broken images**, `1` missing `alt` | Broken assets undermine polish |
| **Accessibility** | Lighthouse flags **`4` `link-name` failures** (icon-only nav buttons) and **`1` `color-contrast` issue** | Fix icon button `aria-label`s |
| **SEO Hygiene** | Minimal meta description (`"Buddo - Nsaggu Nakawuka Rd."`), **`canonical: null`**, **`0` JSON-LD schemas**; empty `/registration` title | Very weak local search richness |

---

## 5. How Jiddah Can Win Against Isar
1. **Steal the Smart UX, Wrap It in Real Depth:** Adopt Isar's **smartphone-friendly online registration + camera-capture document idea** (including Nursery–P.7 + Full-Time Tahfeedh!) and clear *"Pay Fees / SchoolPay"* access—while backing it with **Bishop Foley-grade multi-page depth** (`Academics & Theology`, `Tahfeedh`, `Daily Routine`, `Fees & Requirements`, `Bursaries`, `Term Calendar`, `CAPE Co-curriculars`, `Safety & Nutrition Policy`).
2. **Crush Isar on Speed & Data Cost:** Deliver a multi-page site in **`<250 KB` per initial load** (under 1/12th of Isar's `3.1 MB` two-page payload) using static Astro + AVIF/WebP image optimization.
3. **Price & Value Differentiation:** Isar's inline form lists **UGX 750k Day / 1.1M Boarding** vs. Jiddah's verified **UGX 250k–350k Day / 550k–750k Boarding / 750k Tahfeedh**, while showcasing Jiddah's **Masjid + Sunnah discipline + swimming/CAPE + strict campus food safety** transparently.
