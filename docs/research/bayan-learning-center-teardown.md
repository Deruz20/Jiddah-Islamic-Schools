# Competitor Teardown: Bayan Learning Center (`bayan.co.ug`)

**Competitive Proximity:** **Direct Number-One Neighbor.** Located on **Kitemu–Nsaggu Road, 1 km from Kisozi Trading Center**—virtually the same catchment corridor as Jiddah Islamic Schools (Nsaggu, Nakawuka Road, Wakiso District).

## 1. Evidence & Audit Sources
- **Live Site Inspected:** `https://bayan.co.ug/` (status `200`, `finalUrl: https://bayan.co.ug/`), plus sub-routes `/about-us`, `/about-us/message-from-founder`, `/about-us/contact-us`, `/about-us/our-team`, `/about-us/mission-vision`, `/about-us/frequent-questions`, `/about-us/location`, `/admissions/admission-document`, and `/admissions/fees-structure`.
- **Captured Screenshots:**
  - Desktop (`1440×900`): [`docs/research/screenshots/bayan_desktop_1440.png`](./screenshots/bayan_desktop_1440.png)
  - Tablet (`768×1024`): [`docs/research/screenshots/bayan_tablet_768.png`](./screenshots/bayan_tablet_768.png)
  - Mobile (`390×844`): [`docs/research/screenshots/bayan_mobile_390.png`](./screenshots/bayan_mobile_390.png)
- **Workspace Overlap Note:** `/mnt/backup/jiddah_islamic_schools/bayan-holiday-students-requirements-2022.docx` shows Bayan's own holiday requirements doc was used as a reference file in Jiddah's early archive—confirming direct market overlap on **Holiday & Tahfith programs**.
- **Mobile Lighthouse Audit (v13.8):** Perf `74`, A11y `93`, Best Practices `100`, SEO `100`.

---

## 2. Sitemap, Navigation & Page Templates
- **Total Discovered Internal Routes:** `31` routes (`38` links inside nav/top bar).
- **Navigation Pillars:**
  - Top Royal-Blue Info Bar (`bayan_desktop_1440.png`): `Address: Kitemu-Nsaggu Road, 1 km from Kisozi trading center`, `School Office Hours: Mon - Fri 7:00am to 6:00pm`, `Contacts: info@bayan.co.ug / Tel: +256 704 776731 / +256 779 776 731`, and yellow `APPLY NOW` button (`/admissions/admission-document`).
  - Main Nav Bar: `Home`, `About Us` (Founder, Contact, Team, Mission & Vision, FAQ, Location, Policies), `School Programs` (Tahfith, ECD, Computer Study, Holiday Program, Summer Program for diaspora, Islamic Programs, Lower Primary), `Admissions` (Admission Document, Fees Structure), `School Life` (Transport, Sports, Visitations, School Meals), `Media` (Gallery, Events, News), `Careers`.
- **Stack & Templates:** Traditional multi-page Laravel/PHP Bootstrap template with `AOS` (Animate On Scroll) and Bootstrap Icons (`119 KB` font payload).

---

## 3. Admissions Flow, Forms, Trust Signals & Content Gaps
- **Admissions Flow & Friction:** Clicking `APPLY NOW` in the top header does **not** open a web application or inquiry form. It drops parents onto `/admissions/admission-document`—a static list of stale downloadable PDFs/DOCX files:
  - `BAYAN Tahfith Student Application Form 2023 - 2024.pdf`
  - `2024 Lower School Fees and Requirements`
  - `bayan-holiday-students-requirements-2022.docx`
  - `BAYAN medical Form 2023 - 2024`
- **Fees Transparency Gap (`/admissions/fees-structure`):** Returns HTTP `200` with **`0` HTML tables** and only two lines of text (`"Lower Primary Program As of January 2025, our school fees is 720,000 per term for day students and UGX 1,460,000 per term for Boarding students. Please note that the fees includes Medical Fees and Scholastic requirements."`). There is **no Nursery breakdown, no Upper Primary table, no Tahfith fee schedule, and no SchoolPay/MoMo instructions**.
- **Contact Form (`/about-us/contact-us`):** Active CSRF-protected `<form>` with `first_name` (placeholder `"John"`), `last_name` (placeholder `"Deo"`), `subject`, `email_address`, and `message`. Missing a **phone number / WhatsApp field**—a major usability flaw for Ugandan parents who communicate via phone/WhatsApp rather than desktop email!
- **Trust Signals Present:** Dedicated `Frequent Questions`, `Location` near King's College Budo, `Our Team`, clear office hours, real student photography showing modest Islamic dress (hijab/kanzus), and diaspora `Summer Program` + `Computer Study` differentiators.

---

## 4. Accessibility, SEO, Visual & Performance Audit
| Metric / Check | Observed Value (Live `bayan.co.ug`) | Assessment |
|---|---|---|
| **Mobile Lighthouse Scores** | Perf **`74`** · A11y **`93`** · Best Practices **`100`** · SEO **`100`** | Respectable speed, broken by asset/HTML bugs |
| **Core Web Vitals (Mobile)** | FCP **`1.6s`** · LCP **`3.1s`** · TBT **`590ms`** · CLS **`0`** · SI **`5.3s`** | Total payload **`980 KiB`** (`977 KB`, `31` requests) |
| **Horizontal Overflow** | Desktop **`0px`**, Mobile **`0px`**, Tablet (`768px`) **`243px`** | Severe tablet breakpoint bug (`SCHOOL LIF...` clipped in `bayan_tablet_768.png`) |
| **Broken Images** | **`12 / 39` images failed to load (`brokenImgs: 12`)**; **`0` missing `alt`** | Severe content rot; damages parent confidence |
| **Heading Hierarchy & Hero** | **`0` `<h1>` tags on Home** (`headingOrder` jumps straight into `H2`); Lighthouse flags `heading-order` + `3` `color-contrast` issues | Look at `bayan_desktop_1440.png` / `mobile_390.png`: washed-out white/grey hero text on light photo, plus blue/yellow gradient banner |
| **SEO Hygiene** | Meta description present; **`canonical: null`**, **`0` JSON-LD schemas**; `1` browser console error; stale 2022–2025 dates | Missing structured `School` schema |
| **Other Visual Defects** | `bayan_mobile_390.png` top bar hides contact bar without replacing with quick tap-to-call button; vertical radio dots overlay hero text on mobile | Fix sticky mobile call/apply bar |

---

## 5. How Jiddah Can Win Against Bayan
1. **Live 2027 Currency & Interactive Admissions:** Bayan's downloads stop in 2022–2024 and require printing/emailing PDFs. Jiddah can publish **verified 2027 Term 1 dates, interview dates (Jan 11, 2027+), and an interactive online admissions/visit inquiry form + downloadable checklists**.
2. **Dramatically Better Affordability Storytelling:** Bayan charges **UGX 720,000 Day / 1,460,000 Boarding** (Lower Primary, Jan 2025), whereas Jiddah's verified 2027 structure ranges **UGX 250k–350k Day / 550k–750k Boarding / 750k Tahfeedh** with transparent Uniform, PLE/IPLE, and Requirements buy-out tables—over **2x more accessible** for Nsaggu/Wakiso families while offering swimming, fire safety, Orphans Bursary, and structured daily Salah/Qur'an!
3. **Zero Broken Media & Tablet Polish:** Fix the broken-image (`12/39`) and tablet overflow (`243px`) failures cleanly and replace Bayan's generic template look with crisp, cohesive green/gold visual discipline.
