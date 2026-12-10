# Phase 2 Planning — Consolidated Research Findings

This report synthesizes all Phase 0 repository/asset audits and Phase 1 live competitive, educational, connectivity, and cultural research (`docs/research/*`) into concrete product decisions for **Jiddah Islamic Schools** (`Nsaggu, Nakawuka Road, Wakiso District`).

---

## 1. Competitive Landscape Summary (Nsaggu–Kampala Corridor)
Live multi-viewport Playwright audits (`1440px`, `768px`, `390px`), HTML inspection, and Mobile Lighthouse v13.8 measurements prove a wide digital execution gap among Jiddah's immediate rivals:

1. **Bishop Foley (`bishopfoley.org`) — Architectural Reference, Performance Antipattern:**
   - **Strengths:** Mature `64`-route institutional IA, parent-first `Current Families` drawer (`15` links), clean 2-panel hover MegaMenus, interactive homepage pathway cards, 3-tab stats, interactive Q&A guide (`Student Perspectives`), and contextual interior sidebars (`docs/research/bishop-foley-teardown.md`).
   - **Fatal Flaw for Uganda:** `14,875 KiB` (~`14.5 MB`) mobile load, **`16.9s` LCP**, **`6,880ms` TBT**, Lighthouse Perf **`26`**, `user-scalable=no` viewport zoom-lock, `12/20` missing `alt` attributes, and horizontal overflow across every screen (`40px`/`76px`/`100px`).

2. **Bayan Learning Center (`bayan.co.ug`) — Direct Road-Corridor Rival:**
   - **Overlap:** Same Kitemu–Nsaggu corridor offering integrated Nursery/Primary, Tahfith, and Holiday programs (`980 KiB`, Perf `74`).
   - **Failures:** **`12/39` broken images**, **`243px` horizontal overflow** clipping tablet nav (`bayan_tablet_768.png`), **`0` `<h1>` tags on Home**, `APPLY NOW` dead-ending in static `2022–2024` PDF/DOCX downloads, **no tables** on `/admissions/fees-structure` (`720k Day / 1.46M Boarding` blurb only), and a contact form lacking a phone/WhatsApp field.

3. **Isar Primary School (`isarprimary.com`) — Tech-Forward Local Rival:**
   - **Strengths:** Clean mobile-first Next.js registration intake (`/registration`) with camera-capture/file document uploads, transparent `750k Day / 1.1M Boarding` fee selector, and aerial campus Masjid photography (`isar_desktop_1440.png`).
   - **Failures:** **Only `2` routes site-wide** (`/` & `/registration`), **`0` main nav links**, **`3,079 KiB` (~3.0 MB)** weight for 2 pages (`Perf 59`, `LCP 4.3s`), **`0` `<h1>` tags on Home**, empty `<title>` on `/registration`, and zero Nursery intake option.

4. **Budo Junior School (`budojunior.com`) — Prestige Benchmark:**
   - **Strengths:** Confident mission hero, clear Ugandan `P.1–P.3 / P.4–P.5 / P.6–P.7` progression, and active `news.php` / `events.php` notices.
   - **Failures:** Hostinger WAF HTTP **`403`** blocks crawlers/Lighthouse (`UNVERIFIED` live score), `admissions.php` shows `"closed till further notice"` with **`0` forms** and **`0` fees**, missing `meta description` & `canonical` across all `7` pages, `11/13` images missing `alt` on Home, `"Visitaion Day"` typos, and leaked `"The admin dashboard can update these values"` copy.

---

## 2. Core User Personas & Decision Drivers (Uganda Context)
Grounded in `docs/research/uganda-education-and-parent-context.md`:

| Persona | Primary Goals | Key Fears / Friction | Required Site Response |
|---|---|---|---|
| **Prospective Nsaggu / Wakiso Parent (Mobile 3G/4G)** | Evaluate Nursery/P.1–P.7 secular & Islamic quality, check exact all-in term cost, book campus visit, start admission | Hidden requirement fees, unsafe boarding food/care, slow heavy site draining daily data bundle | Sub-`300 KB` initial load, clear Day/Boarding/Tahfeedh fee & buy-out tables (no public competitor price claims), one-tap WhatsApp (`+256 745 527 821`) + Visit/Apply form |
| **Boarding / Full-Time Tahfeedh Guardian** | Understand `04:00 AM–10:00 PM` daily care, Qur'an & *Mutoon* syllabus, uniform rules, safety/health care | External snack contamination, weak secular UNEB prep alongside Hifdh | Dedicated **Tahfeedh** & **Daily Boarding Routine** pages explaining integrated P.6 IPLE + P.7 PLE + zero-outside-food policy |
| **Current Enrolled Parent** | Download latest circular, check Term 1 dates (Ramadhan, Eid, Visitation & Careers Day), uniform/fee payment details | Lost paper circulars, confusion on reporting days or visitation dates | Prominent top **`Current Families ▾`** menu + `/families` portal hub + printable PDF/HTML Term Calendar & Circulars archive |
| **Kampala / Diaspora Sponsor (Including Orphans Bursary)** | Evaluate institutional trustworthiness, verify school leadership (`Luqman Swaleh Ngobi`), support an orphan or contact admin | Stale 2022 notices, broken photos, unanswered forms | Clean governance & Bursary info (`document(2).pdf`), verified news/CAPE life (swimming, Careers Day), working email/phone contacts |

---

## 3. Verified Institutional Facts vs. Confirmed Open Questions
- **Verified Official Facts (`document(2).pdf`, `DAILY SCHOOL PROGRAMME.pdf`, `PROPOSED TAHFEEDH CIRCULAR 2027.pdf`, `JIDDA ISLAMIC.pdf`):**
  - **Identity:** *Jiddah Islamic Nursery and Primary School* (`مدرسة جدة الإسلامية للروضة الإبتدائية بنساغو - كامبالا`), Motto *"Strive For Life And Here After"*, Nsaggu, Nakawuka Road, Wakiso District, `P.O. Box 34008, Kampala (U)`, Email `jiddahislamicnurseryandpri@gmail.com`, Headteacher/Principal **Luqman / Lukuman Swaleh Ngobi**.
  - **Academic & Spiritual Pillars:** NCDC Nursery + Primary (`P.1–P.7`, **P.6–P.7 Boarding-only**), integrated Theology (*Yasarnah*, Qur'an, Aqeedah & Adab, Hadith, 5 daily prayers + Adhkar), **P.6 IPLE** (`100k + 25k`) + **P.7 UNEB PLE** (`150k`), Dedicated Full-Time Boarding **Tahfeedh** (`Kitaabu Tawheed`, `Al-Arba'uuna Al-Nawawiyyah`, `Umdatul Ahkaam`, `Buluughul Maraam`, `Mutuuni Al-Ilmiyyah`, `Usuul Thalaatha`), **2027 CAPE** (swimming, football, netball, fire safety, running), **Careers Day**, and **Orphans Bursary**.
  - **Term 1 2027 Calendar & Published Circular Figures *(Final Bursar Lock Required)*:** Interviews start **11 Jan 2027** (`08:00–17:00`, Interview `20k`, Admission `30k`); Boarding reports **30–31 Jan 2027**, Day **1 Feb 2027**; Ramadhan **8 Feb 2027** (`50k`), Eid **10 Mar 2027**; Visitation & Careers Day **27 Mar 2027**; Close **30 Apr 2027**. Circular Tuition: **Day `250k / 300k / 350k`**, **Boarding `550k / 650k / 750k`**, **Tahfeedh `750k` (New Comer `1,476,600`)**.
- **Unresolved Conflicts Logged in [`docs/OPEN_QUESTIONS.md`](./OPEN_QUESTIONS.md):** Phone number consolidation (`OQ-01`), canonical domain (`OQ-02`), GPS gate pin (`OQ-03`), Tahfeedh 2026/2027 + class-to-tuition mapping (`OQ-04`, `OQ-05`), SchoolPay/bank codes (`OQ-06`), Terms 2–3 dates (`OQ-07`), founder/history & PLE stats (`OQ-08`, `OQ-09`), staff directory portraits (`OQ-10`), examining board (`OQ-11`), SVG lockup (`OQ-12`), form backend (`OQ-13`), and guardian photo consent (`OQ-14`).

---

## 4. Strategic Recommendation
Build Jiddah's public website by combining **Bishop Foley's structural depth** and **Isar's frictionless mobile intake** onto an **ultra-lightweight Astro 7 static architecture (`< 300 KB` mobile first load)** rooted in **`JIDDA ISLAMIC.pdf`'s crisp emerald identity**—avoiding every competitor pitfall (`14.9 MB` bloat, broken images, tablet overflow, dead PDFs, and WAF `403` blocks).
