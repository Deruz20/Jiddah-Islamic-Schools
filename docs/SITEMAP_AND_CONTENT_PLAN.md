# Sitemap & Content Plan: Jiddah Islamic Schools

This blueprint maps Bishop Foley's 64-route enterprise pattern cleanly down to **~28–30 purposeful, deeply written Ugandan Nursery/Primary/Tahfeedh pages**—eliminating empty stubs while answering every real parent question verified in Jiddah's circulars and Phase 1 research. Every unverified value explicitly references [`docs/OPEN_QUESTIONS.md`](./OPEN_QUESTIONS.md) (`OQ-*`).

---

## 1. Global Navigation Architecture (Desktop Two-Tier + Mobile Accordion)

### A. Top Utility Bar (`Dark Forest Green Bar`)
- **`Current Families ▾` (Gold Pill Dropdown — Ugandan Parent Hub):**
  1. `/families` — *Current Families Hub*
  2. `/families/circulars` — *Parent Circulars & Notices*
  3. `/admissions/fees` — *2027 Fee Structure & Bank/SchoolPay Guide* (`OQ-05`, `OQ-06`)
  4. `/admissions/requirements` — *Term Requirements & Cash Buy-Out Guide*
  5. `/families/uniforms` — *School & Tahfeedh Uniform Guide* (`OQ-11`)
  6. `/calendar` — *2027 Term Calendar & Ramadhan/Eid Dates* (`OQ-07`)
  7. `/campus-life/daily-programme` — *Boarding Daily Schedule (`04:00 AM–10:00 PM`)*
  8. `/campus-life/safety-and-nutrition` — *Meals, Health & Zero-External-Snacks Policy*
  9. `/families/visitation` — *Visitation & Careers Day Guidelines*
  10. `/families/portal` — *Parent Portal (Planned Phase / Coming Soon Notice)* (`OQ-13`)
- **Right-Side Utility Links:** `Home` (`/`) · `Calendar` (`/calendar`) · `Fees & Payments` (`/admissions/fees`) · `Tap to Call / WhatsApp` (`OQ-01`) · `Contact Us` (`/contact`).

### B. Main Header Navigation (6 Focused MegaMenus + Search + 2 Action Pills)
Replaces Bishop Foley's US High-School `Athletics`/`Alumni` standalone menus with Uganda Primary + Islamic priorities (while keeping clean alumni/sports coverage inside `Campus Life` and `About`):
1. **`About Us`** *(Left Links + Right Mint Panel w/ `Learn More` + Campus Photo)*:
   - `/about` (*Welcome & School Overview*)
   - `/about/mission-and-ethos` (*Motto, Creed & "Parent Teachers"*)
   - `/about/leadership` (*Headteacher Luqman Swaleh Ngobi & Admin — `OQ-08`, `OQ-10`*)
   - `/about/facilities` (*Classrooms, Masjid, Boarding & Swimming Pool*)
   - `/about/location` (*Nsaggu–Nakawuka Rd Map & Directions — `OQ-03`*)
   - `/news` (*School News & Announcements*)
   - `/calendar` (*Term Dates & Events*)
2. **`Admissions`**:
   - `/admissions` (*How to Apply & 2027 Intake Overview*)
   - `/admissions/apply` (*Online Pre-Registration & Interview Booking Form*)
   - `/admissions/fees` (*Day, Boarding & Tahfeedh Fee Tables — `OQ-04`, `OQ-05`*)
   - `/admissions/requirements` (*Physical Requirements vs. Buy-Out Packages*)
   - `/admissions/bursaries` (*Orphans & Merit Bursary Program*)
   - `/admissions/visit` (*Book a Campus Tour & Interviews `08:00 AM–05:00 PM`*)
   - `/admissions/faq` (*Admissions & Boarding FAQs*)
3. **`Academics`**:
   - `/academics` (*Integrated Secular & Theology Model*)
   - `/academics/nursery` (*ECD / Baby, Middle & Top Class*)
   - `/academics/lower-primary` (*P.1 – P.3 NCDC Thematic Curriculum*)
   - `/academics/upper-primary` (*P.4 – P.7 UNEB PLE & Mandatory P.6–P.7 Boarding*)
   - `/academics/theology-and-iple` (*Yasarnah, Qur'an, Aqeedah, Hadith & P.6 IPLE*)
   - `/academics/results` (*UNEB PLE & IPLE Academic Benchmarks — `OQ-09`*)
4. **`Tahfeedh`**:
   - `/tahfeedh` (*Full-Time Residential Qur'an Memorization Programme*)
   - `/tahfeedh/curriculum` (*Hifdh Track + Classical Islamic Texts / Mutoon*)
   - `/tahfeedh/admissions-and-fees` (*Age Limits `<18 / <15`, New Comer Breakdown, Uniforms — `OQ-04`, `OQ-11`*)
5. **`Campus Life`**:
   - `/campus-life` (*Whole-Child Boarding & Day Experience*)
   - `/campus-life/daily-programme` (*`04:00 AM–10:00 PM` Interactive Daily Timetable*)
   - `/campus-life/cape-and-sports` (*2027 CAPE: Swimming, Football, Netball, Fire Safety, Running*)
   - `/campus-life/safety-and-nutrition` (*5kg Rice/Meals, Sunnah Mon/Thu Fasts & Campus Security*)
   - `/campus-life/holidays-and-careers` (*Careers Day & Holiday/Remedial Support*)
6. **`Faith & Tarbiyah`**:
   - `/faith` (*Islamic Upbringing & Five Daily Prayers*)
   - `/faith/ramadhan-and-eid` (*Ramadhan Care, Sunnah Fasts & Community Eid*)
   - `/faith/adab-and-mentoring` (*"Parent Teachers" Mentorship & Mosque Life*)
- **Header Actions:** Search Overlay (`/search`) · Gold **`APPLY NOW`** (`/admissions/apply`) · Deep-Green **`FEES & VISIT`** (`/admissions/fees` or `/admissions/visit`).

---

## 2. Homepage Content Flow (Adapting Bishop Foley's 9-Band Cadence)
1. **Hero Stage + 3-Pathway Venture Cards:**
   - Clean solid serif `<h1>`: *"Raising Confident Learners for This Life and the Hereafter"* + verified campus photo banner (optional `"Campus Tour"` video modal loaded on click) + primary CTAs (`Apply for 2027` · `View Fee Structure`).
   - Overlapping **3-Card Academic Gateway:**
     - **Nursery (`ECD`)** -> `/academics/nursery`
     - **Primary (`P.1–P.7 Day & Boarding`)** -> `/academics/upper-primary`
     - **Full-Time Tahfeedh (`Hifdh Boarding`)** -> `/tahfeedh`
2. **Welcome Crest Band:**
   - Official green shield crest + bilingual Arabic title (`مدرسة جدة الإسلامية للروضة الإبتدائية بنساغو - كامبالا`) + concise welcome note referencing Headteacher **Luqman Swaleh Ngobi** & *About Us* / *Apply Now* links (`OQ-08` for founding year).
3. **Verifiable Benchmarks Band (`"By the Numbers"` 3-Tab Switcher — Zero Invented/Derived Stats):**
   - **Strict Rule:** Every stat must be verbatim-sourced from official school records; anything unsourced renders as a flagged `TBC` placeholder blocking production build.
   - **Tab 1 — Academics:** `[TBC: OQ-09 Verified UNEB PLE results]` · `P.6 IPLE + P.7 PLE` Dual Sitting (`document(2).pdf`) · `[TBC: OQ-09 Verified pupil-teacher ratio]`.
   - **Tab 2 — Tahfeedh & Faith:** `5` Daily Congregation Prayers (`DAILY SCHOOL PROGRAMME.pdf`) · `6` Classical Texts listed (`PROPOSED TAHFEEDH CIRCULAR 2027.pdf`) · `[TBC: OQ-09 Verified Hifdh cohort metric]`.
   - **Tab 3 — Campus & CAPE:** `5` Core CAPE Activities (`document(2).pdf`) · `04:00–22:00` Boarding Routine (`DAILY SCHOOL PROGRAMME.pdf`) · `P.6–P.7` Boarding Preparation (`document(2).pdf`).
4. **Campus Visit & Boarding Assurance Split:**
   - *"Experience Nsaggu Campus in Person"* — highlights interview hours (`08:00 AM–05:00 PM`, starting `11 Jan 2027` for Term 1 intake) with `Book a Visit` & `Fee & Requirements Guide` actions.
5. **Parent & Learner Perspectives (`Community Voices`):**
   - Replaces *"Ask Charlie/Olivia/Brian"* with **3 Question Lenses (`Ask a Boarding Parent`, `Ask the Headteacher`, `Ask a Tahfeedh Tutor`)** featuring 6 interactive topic tabs each (*Morning Routine*, *Food & Safety*, *PLE + IPLE Balance*, *Uniforms & Fees*, *Swimming & CAPE*, *Communication*). *(Quotes marked `[APPROVED QUOTES PENDING — OQ-10/OQ-14]` until verified.)*
6. **Our Mission Band (Full-Width Emerald Sanctuary Banner w/ Hairline Geometric Frame):**
   - Highlights official motto *"Strive For Life And Here After"* + balanced Islamic character & academic excellence.
7. **2027 Term Calendar Preview + Latest Circulars:**
   - Toggle between **`Term 1 Dates`** (`11 Jan` Interviews, `30–31 Jan` Boarding Report, `1 Feb` Day Report, `8 Feb` Ramadhan, `10 Mar` Eid, `27 Mar` Visitation & Careers Day, `30 Apr` Close) and **`Daily Routine`** highlights (`04:00` Subhi, `07:00` Breakfast, `16:00` Asr/Games, `20:00` Isha/Preps) + WhatsApp/Email Circular Alert sign-up.
8. **Pre-Footer CTA & Accredited Footer:**
   - Pre-Footer: *"Admissions Open for 2027 Intake — Schedule Your Assessment"* (`/admissions/apply`).
   - Footer: Crest, Nsaggu Nakawuka Rd (`P.O. Box 34008 Kampala`), verified phones (`OQ-01`), official email (`jiddahislamicnurseryandpri@gmail.com`), concise 3-column links, and newsletter/circular notice bar.

---

## 3. Core Content Modules & Data Schemas
- **Fee & Requirements Calculator (`/admissions/fees` & `/admissions/requirements`):**
  - Renders verified circular fee matrices (`document(2).pdf`, `PROPOSED TAHFEEDH CIRCULAR 2027.pdf`) cleanly flagged `[PENDING BURSAR FINAL SIGN-OFF — OQ-04/OQ-05]`:
    - **Day Tuition:** `250,000 / 300,000 / 350,000` (confirm Nursery/Lower/Upper mapping `OQ-05`), Uniform `190,000`.
    - **Boarding Tuition:** `550,000 / 650,000 / 750,000`, Uniform `240,000`. *(Note: P.6 & P.7 strictly Boarding).*
    - **Full-Time Tahfeedh:** `750,000/term` (`1,476,600` itemized New Comer Package).
    - **One-Off & Exam Items:** Interview `20,000`, Admission Form `30,000`, P.6 IPLE `100,000 + 25,000`, P.7 PLE & Mock `150,000`, Ramadhan `50,000`, Orphans Bursary eligibility checklist.
    - **Interactive Day/Boarding Cash Buy-Out Toggle:** Shows itemized shopping requirements vs. `210,000–568,000` cash buy-out schedule cleanly.
- **Online Admissions Inquiry & Pre-Registration Form (`/admissions/apply`):**
  - Adapts Isar's clean mobile flow + Jiddah's circular fields:
    1. **Learner Section:** Full Name `*`, Gender `*`, Date of Birth `*`, Previous School, Program Track `*` (`Nursery ECD` / `Primary P.1–P.5` / `Upper Primary P.6–P.7 Boarding` / `Full-Time Tahfeedh`), Residency (`Day` / `Boarding`).
    2. **Guardian Section:** Parent/Guardian Full Name `*`, Primary Phone / WhatsApp `*`, Alternative Phone, Email, Residential Address (`Sub-county / Village`), Relationship `*`.
    3. **Preferred Interview Date & Documents Checklist:** Interactive selector starting `11 Jan 2027`, reminding guardians to carry NIRA Birth Certificate copy, 2 passport photos, previous report card (and NIRA death certs if applying for Orphans Bursary) — optionally accepting smartphone photo uploads once backend `OQ-13` is confirmed.
