# Reference Architecture Teardown: Bishop Foley Catholic High School (`bishopfoley.org`)

**Role in Project:** Primary structural and UX architectural baseline (IA, component choreography, interaction patterns, navigation depth). **Take the structure and engineering quality bar—NOT the US Catholic high-school content, dark/heavy asset footprint, or performance anti-patterns.**

## 1. Evidence & Audit Sources
- **Live Site Inspected:** `https://www.bishopfoley.org/` (plus 8 deep routes: `/about-bfc`, `/The-Foley-Family`, `/Calendar`, `/Mission-Belief`, `/Fundraising-and-Events`, `/Board-of-Directors`, `/news`, `/Staff-directory`).
- **Captured Screenshots (Live Playwright):**
  - Desktop (`1440×900`): [`docs/research/screenshots/bishopfoley_desktop_1440.png`](./screenshots/bishopfoley_desktop_1440.png)
  - Tablet (`768×1024`): [`docs/research/screenshots/bishopfoley_tablet_768.png`](./screenshots/bishopfoley_tablet_768.png)
  - Mobile (`390×844`): [`docs/research/screenshots/bishopfoley_mobile_390.png`](./screenshots/bishopfoley_mobile_390.png)
- **Local Baseline Repo & Snapshots:** `../bishop_foley/` (24 HTML snapshots) and Phase 1.5 Astro baseline (`src/`, `artifacts/PARITY_VERIFICATION_REPORT.md`).
- **Mobile Lighthouse Audit (v13.8):** Automated audit of `https://www.bishopfoley.org/` (observed Perf `26`, A11y `71`, Best Practices `88`, SEO `67`).

---

## 2. Sitemap, Navigation & Information Architecture
- **Total Discovered Internal Routes:** `64` routes across `7` top-level content pillars + a utility portal drawer (`80` total header links).
- **Two-Tier Desktop Header:**
  - **Top Utility Bar (Dark Strip):** `Current Families ▾` (gold highlight pill revealing a 15-link parent drawer: *Daily Announcements, Lunch Menu, Parent Portal, SignUp Genius, Attendance, Student & Parent Handbook, School Year Calendar, Safety and Preparedness, Counseling, Media Center, Parents Club, Grandparents Club, Graduation Requirements, Athletic Forms, All School Raffle*), plus `Home`, `FACTS Login`, `Calendar`, `Online Store`, `Contact Us`.
  - **Main Navbar:** Crest Logo (`Bishop Foley`), 7 top-level non-linking MegaMenu triggers (`About BFC`, `Admissions`, `Academics`, `Student Life`, `Athletics`, `Faith`, `Alumni`), Search overlay button (`/search`), and two pill CTAs (`APPLY NOW`, `EVENTS & SUPPORT US`).
  - **Two-Panel Hover MegaMenu Pattern:** Hovering any pillar reveals a clean white + light-tinted two-column card: vertical sub-page links on the left; pillar title, summary paragraph, outlined `LEARN MORE` CTA, and a square feature photo on the right.
- **Mobile Navigation (`<1024px`):** Full-screen accordion drawer with `MENU CLOSE`, expandable sub-menus, utility links, and an Accessibility toolbar (`Increase Font`, `Decrease Font`, `Highlight Links`, `Regular Font`, `Reset`). Note in `bishopfoley_mobile_390.png`: hamburger (`MENU`) + search icon top-right, cleanly separating nav while `APPLY NOW` + `EVENTS & SUPPORT US` remain visible on tablet (`bishopfoley_tablet_768.png`).
- **Interior Pillar Layout:** Full-width banner header + sticky/contextual sidebar navigation tree matching the active pillar, paired with structured tables, accordion FAQs, staff/board cards, and embedded Google Map (`/contact-us`).

---

## 3. Page Templates & Key Conversion / Interactive Flows
1. **Homepage Narrative Cadence:**
   - **Hero Stage + Venture Switcher:** Full-bleed hero with ambient video/placeholder (`Ready to start your next Adventure?`, `PLAY FULL VIDEO` modal) overlapping the `"Where will you venture to?"` 3-card interactive gateway (`Academics`, `Athletics`, `Extracurricular` with `+` expanders).
   - **Welcome & Ethos:** Centered crest welcome block (`About Us` / `Apply to BFC`).
   - **Stats Proof Band (`Stats that set us apart`):** 3-tab gold/white switcher (`Academics`: `99%`, `17:1`, `110+`; `Athletics`: `21`, `12`, `27+`; `Extracurricular`: `90%`, `18`, `6000+`).
   - **Campus Visit & Virtual Tour Split:** Dual CTAs (`Plan a Visit`, `Virtual Tour`).
   - **Student Perspectives Interactive Selector:** 3 student guides (`Ask Charlie`, `Ask Olivia`, `Ask Brian`), each unlocking 6 topic-filtered video/text Q&As — paired with a 6-student testimonial carousel.
   - **Mission Statement + Dual Calendar Preview (`School` / `Athletics`) + Newsletter Form (`Stay Updated`) + Pre-Footer Banner + Accredited Footer.**
2. **Admissions & Portal Handoff (SIS Architecture):**
   - `APPLY NOW` and `FACTS Login` route externally to FACTS SIS (`bfchs-mi.client.renweb.com/oa/` and `sis.factsmgt.com/family-portal?districtCode=bfchs-mi`); `EVENTS & SUPPORT US` routes to `give.bishopfoley.org`; `Course Catalog` and `Athletics` use dedicated portals (`catalog.bishopfoley.org`, `bfcathletics.com`).

---

## 4. Accessibility, SEO, Visual & Performance Audit
| Metric / Check | Observed Value (Live `bishopfoley.org`) | Assessment |
|---|---|---|
| **Mobile Lighthouse Scores** | Perf **`26`** · A11y **`71`** · Best Practices **`88`** · SEO **`67`** | Unacceptable for Uganda mobile |
| **Core Web Vitals (Mobile)** | FCP **`7.1s`** · LCP **`16.9s`** · TBT **`6,880ms`** · CLS **`0.005`** · SI **`11.4s`** | Extreme JS/media blocking |
| **Total Mobile Payload** | **`14,875 KiB` (~14.5 MB)** (`10,610 KB` reported in initial load / `94` requests) | Fatal on Ugandan 3G/data bundles |
| **Heaviest Assets** | `HomeVid2026.webm` (`3,152 KB`), `subfooter.png` (`1,585 KB`), `home_placeholder.png` (`1,487 KB`), unoptimized animated `.gif` files (`1,434 KB`, `1,369 KB`, `986 KB`) | Replace GIFs & heavy WebM with `<video>` poster-on-click + AVIF/WebP |
| **Horizontal Overflow** | Desktop **`40px`**, Tablet **`76px`**, Mobile **`100px`** | Must be strictly **`0px`** |
| **Image `alt` & Media A11y** | **`12/20` images missing `alt` attributes** (`8` flagged by Lighthouse `image-alt`), `1` broken `<img>` | Enforce strict `alt` validation |
| **Viewport Zoom Lock** | `<meta name="viewport" content="initial-scale=1, maximum-scale=1, user-scalable=no">` | **Accessibility violation** — breaks pinch-to-zoom |
| **Typography & Contrast** | Hero `ADVENTURE?` uses transparent/dark fill with thin gold outline (`bishopfoley_desktop_1440.png`) reducing legibility over gym banners; `12` Lighthouse contrast failures; `7` heading-order skips | Use solid high-contrast hero typography (`>=4.5:1`) |
| **SEO Hygiene** | **No `<meta name="description">`, no `<link rel="canonical">`, `0` JSON-LD schemas**, broken link/button accessible names (`3` links, `1` button) | Must add `School` JSON-LD, meta descriptions, canonicals |
| **Live Crawl Caveat** | Playwright timed out slightly before initial document status resolved (`status: 0` during heavy `networkidle` wait on `14.9MB` payload; DOM and Lighthouse resolved cleanly) | Confirms how badly `14.9MB` stalls slow connections |

---

## 5. Strategic Takeaways for Jiddah Islamic Schools
- **Adopt:** Two-tier parent-first top bar (`Current Families` 15-link resource hub adapted for circulars/fees/calendar), clean 2-panel hover MegaMenus (rethemed for `About Us`, `Admissions`, `Academics & Theology`, `Tahfeedh`, `Campus Life`, `Faith & Tarbiyah`), homepage venture gateway (`Nursery`, `Primary P.1–P.7`, `Tahfeedh Boarding`), verifiable 3-tab stats, Parent/Student perspective Q&As, and interior pillar sidebars.
- **Reject / Fix:** `14.9 MB` hero videos and multi-megabyte animated `.gif` files, `user-scalable=no`, hollow outlined hero headlines, horizontal overflow, missing `alt`/SEO tags, and hard dependence on a proprietary US FACTS SIS (`unverified` for Jiddah's current readiness — provide clean on-site admissions/contact forms plus lightweight portal hooks for future SIS phases).
