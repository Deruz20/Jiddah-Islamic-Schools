# Jiddah Islamic Schools — Institutional Site Architecture & Handoff Guide

**School:** Jiddah Islamic Nursery and Primary School (*مدرسة جدة الإسلامية للروضة والإبتدائية*)  
**Location:** Nsaggu, Nakawuka Road, Wakiso District · P.O. Box 34008, Kampala (U)  
**Motto:** *Strive For Life And Here After* · **Founded:** `2014`  
**Platform:** Astro v7 Static Site (`59` content routes + `404` page, `19` official 2027 PDFs + Clickable Family Portal Prototype)

---

## 1. Complete 59-Route Master Sitemap

### Core & Standalone Utility Pages (12 Routes)
| Route | Page Title | Source File | Key Interactive Features |
| :--- | :--- | :--- | :--- |
| `/` | Homepage | `src/pages/index.astro` | Looping hero video + modal, expandable Venture cards, 3-tab Stats counter, Student Perspectives, 6-scholar testimonial slider, dual Calendar widget |
| `/support` | Events & Support Launchpad | `src/pages/support.astro` | Full-viewport 3-panel cinematic Giving & Events launchpad (`Donate to Jiddah`, `Attend an Event`, `Est. 2014 Renewal Fund`) |
| `/renewal-fund` | Est. 2014 Renewal Fund & Anniversary | `src/pages/renewal-fund.astro` | Surah Al-Baqarah `2:261`, 2014→2027 timeline, `Circle of 2014` monthly fellowship (`UGX 20,140/mo`), Founders’ Anniversary RSVP |
| `/donate` | Donate & Sadaqah Jariyah | `src/pages/donate.astro` | Interactive one-time / monthly `Circle of 2014` UGX pledge calculator, fund designations, optional dedication & receipt desk |
| `/admissions-portal` | Online Admissions Portal | `src/pages/admissions-portal.astro` | Multi-view SIS portal (`JIS-UG`): Admissions Home, Direct Application, Account Registration, Login, Request Info |
| `/parent-portal` | SIS Family & Staff Portal | `src/pages/parent-portal.astro` | Current Families Quick Bar, `JIS-UG` login form, essential 2027 PDFs, 5-step First-Time Activation guide (launches `/family-portal`) |
| `/family-portal` | Interactive Family Portal Prototype | `src/pages/family-portal.astro` | Clickable stakeholder prototype: 3-child household switcher, Dual NCDC + Islamic Report Cards, 30-Juz Tahfeedh & 6 Mutuun tracker, Live SchoolPay/MoMo/Airtel/Pesapal 50% rule payment simulator with printable stamped receipts, and Visitation Day QR Gate Pass generator |
| `/apply` | Apply to Jiddah | `src/pages/apply.astro` | 4-step Admissions timeline, SIS Portal launch callout, full 2027 Pre-Registration & Assessment Booking form |
| `/visit-jiddah` | Visit Nsaggu Campus | `src/pages/visit-jiddah.astro` | Placement & Shadow Morning overview, interactive Campus Tour booking accordion, custom Nsaggu vector road map |
| `/calendar` | 2027 Academic Calendar | `src/pages/calendar.astro` | Interactive 2-tab School vs. Faith/CAPE calendar widget + 2027 Three-Term MoES overview table |
| `/contact-us` | Contact Main Office | `src/pages/contact-us.astro` | Direct phone/email directory, architectural Nsaggu Nakawuka Road corridor map + Google Maps pin, departmental contact form |
| `/search` | Site & PDF Search | `src/pages/search.astro` | Instant live search indexing all pages across 7 pillars plus official 2027 PDFs |

### Pillar 1 — About Jiddah (9 Routes)
- `/about-jiddah` — About Jiddah Overview (scroll-choreographed story cards & ethos portrait)
- `/mission-vision-values` — Mission, Vision & Core Values (vocalized Surah Al-Baqarah `2:201` band)
- `/headteachers-welcome` — Headteacher's Welcome (Ustadh Luqman Swaleh Ngobi)
- `/board-of-governors` — Board & School Governance (embedded 2027 Governance Charter PDF)
- `/staff-directory` — Leadership & Staff Directory (live client-side search filter)
- `/campus-and-facilities` — Campus & Facilities Tour
- `/community-events` — Community Events & Gatherings
- `/news` — School News & Announcements
- `/find-us` — Location & Nakawuka Road Directions

### Pillar 2 — Admissions (7 Interior Routes + `/admissions-portal` & `/visit-jiddah`)
- `/admissions` — Why Choose Jiddah (3-chevron band, 18 duotone studio SVG illustrations, Scholar Perspective spotlight, warm-gold Day/Boarding/Tahfeedh band)
- `/school-fees` — Tuition & 2027 Fee Structure (interactive **Term 1 2027 UGX Budget Estimator** with custom `.jbSelect` dropdown)
- `/requirements-and-buy-out` — Requirements & Optional Cash Buy-Out (complete tangible requirements vs. billed buy-out schedule)
- `/orphans-bursary` — Orphans Bursary & Confidential Aid (5 NIRA vetting requirements & Board confidentiality protocol)
- `/diaspora-and-transfers` — Diaspora & Transfer Pupils (3-step transfer accordion & downloadable checklists)
- `/transport-zones` — School Van Transport Routes & Zones (custom `nsaggu-roadmap.svg` corridor map)
- `/admissions-faq` — Admissions FAQ & Official Downloads

### Pillar 3 — Academics (9 Routes)
- `/academics` — Academic Programmes Overview (Surah Al-Mujadilah `58:11` band + interactive department filter)
- `/nursery-ecd` — Nursery & Early Childhood Development (Baby, Middle, Top Class)
- `/lower-primary` — Lower Primary (`P.1 – P.4` Foundation Wing)
- `/upper-primary` — Upper Primary (`P.5 – P.7` Candidate Wing)
- `/islamic-studies` — Theology & Arabic Studies (Yasarnah, Qur'an, Aqeedah, Fiqh, Seerah, Arabic)
- `/ict-and-library` — ICT Lab, Science Practicals & Library
- `/ple-and-iple` — P.6 UMEA IPLE & P.7 UNEB PLE Candidate Preparation
- `/academic-results` — Academic Honors & Assessment Standards
- `/holidays-and-careers-day` — Holiday Qur'an & Practical Skills Camp

### Pillar 4 — Full-Time Residential Tahfeedh (3 Routes)
- `/tahfeedh` — Tahfeedh Programme Overview (Surah Al-Qamar `54:17`, Sahih al-Bukhari `5027`, 04:00–22:00 rhythm)
- `/tahfeedh-curriculum` — 30-Juz Hifdh & Six Classical Mutuun (interactive showcase with vocalized Arabic titles)
- `/tahfeedh-admissions-and-fees` — Tahfeedh Entry Vetting & 22-Item `UGX 1,476,600` Fee Schedule

### Pillar 5 — Student Life & CAPE (8 Routes)
- `/campus-life` — Campus Life Overview
- `/daily-programme` — 23-Slot Daily Boarding Programme (`04:00 AM – 10:00 PM`)
- `/boarding-life` — Residential Boarding Care & Dormitory Standards
- `/cape-and-sports` — CAPE, Sports & Four Houses (*Jiddah Green*, *Blue*, *Red*, *Orange*)
- `/safety-and-nutrition` — Balanced Halal Dining, CID Food-Safety Directive & Campus Health
- `/student-parent-handbook` — Student & Parent Handbook (embedded 2027 Handbook PDF + Honor Code)
- `/spirit-shop` — Uniform & Scholastic Campus Store
- `/photo-albums` — Campus Photo Albums (4-col gallery grid)

### Pillar 6 — Faith & Tarbiyah (5 Routes)
- `/faith` — Islamic Identity & Tarbiyah Overview (alternating hairline kicker blocks, 4-col scholar reflection strip, Surah Al-Imran `3:103`, Campus Masjid Sanctuary sheet)
- `/salah-and-quran` — Daily Salah, Qur'an & Adhkar (Surah Al-Ankabut `29:45`, 6-row prayer timetable, embedded bilingual Adhkar Booklet PDF)
- `/adab-and-mentoring` — Prophetic Adab & Mentoring (Musnad Ahmad `8952`, 3 Tarbiyah pillars, Termly Character Themes & Family Archive)
- `/ramadhan-and-eid` — Ramadhan, Iftar & Eid Life (Surah Al-Baqarah `2:183`, warm gold Term 1 Ramadhan strip, 3-tab underline card)
- `/masjid-endowment` — Masjid & Waqf Endowment (Sahih Muslim `1631`, Waqf allocation tabs, embedded Waqf Prospectus PDF)

### Pillar 7 — Alumni & Current Families (6 Interior Routes + `/parent-portal`)
- `/parents` — Parents & Family Hub (Top Quick Bar, 6 studio-icon service tiles, Term 1 milestones gold band, 3 direct phone helpdesks)
- `/alumni` — Graduates & Alumni Network (Surah Al-Qasas `28:77`, interactive Alumni Registry Form, Transcript Desk, Secondary Pathways, Alumni Office card)
- `/circulars` — Circulars & Official Downloads (Term 1 2027 Campus Bulletin + live category-filtered & searchable **17-PDF Official Vault**)
- `/uniforms` — Uniform & Modesty Guidelines (interactive 3-tab Uniform & Four Houses Lookbook, grooming & labelling rules, embedded Uniform Standards PDF)
- `/visitation-day` — Visitation & Careers Day (3 large documentary event showcases + 5-item Visitation Etiquette accordion)
- `/parent-teacher-partnership` — Parent–Teacher Partnership (Sahih al-Bukhari `893`, 3 PTA pillars, embedded PTA Charter PDF, interactive PTA Volunteer Form)

---

## 2. Verified Term 1 2027 Institutional Facts Ledger
*(Reconciled directly against the signed `Jiddah_Term1_2027_Parent_Circular.pdf` by Principal Luqman Swaleh Ngobi)*

- **2027 Intake Interviews Open:** Monday, `11 January 2027` (`08:00 AM – 05:00 PM`; Interview `UGX 20,000`, Admission Form `UGX 30,000`)
- **Boarding & Tahfeedh Reporting:** Saturday–Sunday, `30–31 January 2027`
- **Day Scholars Term 1 Opening:** Monday, `1 February 2027` (`07:00 AM`)
- **Expected Start of Ramadhan 2027:** Monday, `8 February 2027` (Ramadhan Care Fee: `UGX 50,000`)
- **Beginning-of-Term Tests:** Theology `14–15 Feb 2027` · Secular `17–18 Feb 2027`
- **Eid al-Fitr (Iddi Day):** `10 March 2027`
- **Mid-Term Exams:** Theology `22–23 Mar 2027` · Secular `24–25 Mar 2027`
- **Visitation Day & Careers Day:** Saturday, `27 March 2027`
- **End-of-Term 1 Exams:** Theology `20–21 Apr 2027` · Secular `22–23 Apr 2027`
- **Term 1 Breaking Off / Closing:** Friday, `30 April 2027`
- **Termly Tuition:** Nursery (`UGX 250,000` Day / `550,000` Boarding) · `P.1–P.4` (`UGX 300,000` Day / `650,000` Boarding) · `P.5–P.7` (`UGX 350,000` Day / `750,000` Boarding; `P.6` & `P.7` strictly Boarding)
- **Official Uniform Packages:** Day Scholar `UGX 190,000` · Boarding Scholar `UGX 240,000` · Tahfeedh Allocation `UGX 250,000` (inside `UGX 1,476,600` New Comer 22-item Tahfeedh package)
- **Candidate Exam Fees:** P.6 IPLE Registration `UGX 100,000` (+ `UGX 25,000` question banks) · P.7 UNEB PLE Registration `UGX 150,000`
- **Verified Contact Lines:** Main Office `+256 705 399 893` / `+256 774 893 168` · Headteacher Direct `+256 745 527 821` · Bursar `+256 788 057 499`

---

## 3. Complete Official 2027 PDF Library (17 Verified Documents)

### Original Signed School Circulars (`public/files/`)
1. `Jiddah_Term1_2027_Parent_Circular.pdf`
2. `Jiddah_Daily_School_Programme_2027.pdf`
3. `Jiddah_Tahfeedh_Circular_2027.pdf`

### Generated Institutional 2027 Publications (`public/docs/`)
4. `Jiddah_2027_Admissions_Application_and_Checklist.pdf` (`scripts/generate-admissions-pdfs.mjs`)
5. `Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf` (`scripts/generate-admissions-pdfs.mjs`)
6. `Jiddah_Boarding_Requirements_Packing_List_2027.pdf` (`scripts/generate-admissions-pdfs.mjs`)
7. `Jiddah_Orphans_Bursary_Application_Guide_2027.pdf` (`scripts/generate-admissions-pdfs.mjs`)
8. `Jiddah_2027_Curriculum_and_Subject_Prospectus.pdf` (`scripts/generate-academics-pdfs.mjs`)
9. `Jiddah_PLE_and_IPLE_Candidate_Roadmap_2027.pdf` (`scripts/generate-academics-pdfs.mjs`)
10. `Jiddah_Holiday_Quran_and_Skills_Camp_Brochure_2027.pdf` (`scripts/generate-academics-pdfs.mjs`)
11. `Jiddah_Student_and_Parent_Handbook_2027.pdf` (`scripts/generate-student-life-pdf.mjs`)
12. `Jiddah_Daily_Adhkar_and_Duas_Booklet_2027.pdf` (`scripts/generate-adhkar-pdf.mjs` — embedded `Amiri` vocalized Arabic)
13. `Jiddah_Masjid_and_Waqf_Endowment_2027.pdf` (`scripts/generate-faith-pdf.mjs`)
14. `Jiddah_Uniform_and_Dress_Code_Standards_2027.pdf` (`scripts/generate-alumni-family-pdfs.mjs`)
15. `Jiddah_Parent_Teacher_Partnership_Charter_2027.pdf` (`scripts/generate-alumni-family-pdfs.mjs`)
16. `Jiddah_Board_of_Governors_Charter_2027.pdf` (`scripts/generate-about-pdfs.mjs`)
17. `Jiddah_Visual_Brand_Guidelines_2027.pdf` (`scripts/generate-about-pdfs.mjs`)
18. `Jiddah_Est_2014_Renewal_Fund_and_Anniversary_Case_2027.pdf` (`scripts/generate-renewal-pdf.mjs`)

---

## 4. Client Sign-Off Checklist Before Custom `.ac.ug` Production Launch
1. **Domain & Official Emails:** Register `jiddahislamicschools.ac.ug` (or chosen domain) and provision `info@` and `admissions@` mailboxes to replace `@gmail.com` on official forms.
2. **Form Backend Endpoint:** Connect all `data-orthodox-form` forms (`/contact-us`, `/apply`, `/visit-jiddah`, `/admissions-portal`, `/parent-portal`, `/alumni`, `/parent-teacher-partnership`) to the school's production email/webhook or SIS API endpoint.
3. **Bursar & SchoolPay Confirmation:** Confirm official SchoolPay merchant instructions, bank account details, and Terms 2–3 2027 calendars once issued by MoES.
4. **Staff & Governance Portraits:** Supply real names, titles, and consent-approved staff/Board portraits for `/staff-directory` and `/board-of-governors`.
5. **Consent-Safe Campus Photography:** Optionally swap editorial documentary illustrations with high-resolution, parent-consented campus photography captured during Term 1 2027.
