# Competitive Synthesis: What to Copy, Avoid & Where Jiddah Wins

## 1. Evidence-Backed Cross-Site Benchmark Matrix
| Dimension | Bishop Foley (`bishopfoley.org`) | Bayan (`bayan.co.ug`) | Isar (`isarprimary.com`) | Budo Junior (`budojunior.com`) | **Jiddah Target (`>=` Benchmark)** |
|---|---|---|---|---|---|
| **Proximity / Role** | Structural & UX Reference (USA) | **Direct Neighbor** (Kitemu–Nsaggu Rd) | **Direct Neighbor** (Buddo–Nsaggu Rd) | Ugandan Primary Prestige Benchmark | Nsaggu, Nakawuka Rd, Wakiso |
| **Routes / Depth** | **`64`** routes, 7 MegaMenus | `31` routes | **Only `2`** routes (`/` + `/registration`) | `7` static PHP sections + news/events | ~`28–32` purposeful static Astro routes |
| **Lighthouse Mobile (v13.8)** | Perf **`26`** · A11y **`71`** · SEO **`67`** | Perf `74` · A11y `93` · SEO `100` | Perf `59` · A11y `91` · SEO `100` | **`UNVERIFIED`** (WAF HTTP `403`) | **Perf `>=95` · A11y `>=95` · SEO `100`** |
| **Mobile Page Weight** | **`14,875 KiB` (~14.5 MB)** | `980 KiB` | `3,079 KiB` (~3.0 MB) | `UNVERIFIED` | **`< 300 KiB` initial HTML+CSS+hero** |
| **Core Web Vitals** | LCP **`16.9s`**, TBT **`6,880ms`** | LCP `3.1s`, TBT `590ms` | LCP `4.3s`, TBT `610ms` | `UNVERIFIED` | **LCP `< 2.0s`**, **TBT `< 100ms`**, **CLS `0`** |
| **Viewport Overflow** | `40px` / `76px` / `100px` | `0px` / **`243px`** (tablet!) / `0px` | `0px` / `0px` / `0px` | Fallback mobile hero buttons collide | **`0px` across all breakpoints** |
| **Image Hygiene** | `12/20` missing `alt`, `1` broken | **`12/39` broken**, `0` missing `alt` | `2/14` broken, `1` missing `alt` | **`11/13` missing `alt`** on home | **`0` broken, `100%` valid `alt`** |
| **Admissions Flow** | External FACTS SIS portal | Static 2022–2024 PDFs | Inline Next.js form + camera capture | **Closed notice, `0` forms** | **Interactive Inquiry + Printable Checklists** |
| **Fees Transparency** | N/A (US Tuition/Aid page) | **No table**, 2-line `720k / 1.46M` blurb | `750k / 1.1M` radio inside registration | **Hidden (`0` UGX figures)** | **Full Day / Boarding / Tahfeedh / Buy-out tables** *(pending sign-off)* |
| **JSON-LD & Canonical** | Missing both | Missing both | Missing both (`<title>` empty on `/registration`) | Missing both + no meta description | Full `School` schema, canonicals, OG tags |

---

## 2. What to Copy (Validated Patterns)
1. **From Bishop Foley (`bishopfoley.org`):**
   - Two-tier desktop chrome: Top **Current Families** gold dropdown (adapted for circulars, term calendar, fee structure, uniform guide, daily routine, and future parent portal) + crisp 2-panel hover MegaMenus + clean mobile accordion drawer.
   - Homepage **Three-Pathway Gateway** (`Nursery`, `Primary P.1–P.7`, `Tahfeedh Boarding`) overlapping the hero edge.
   - **Verified Stats Switcher** (`Academics` / `Hifdh & Theology` / `Campus & CAPE`), interactive **Parent/Student Q&A Perspectives**, and interior contextual pillar sidebars.
   - Built-in accessibility toolbar patterns (without `user-scalable=no`).
2. **From Isar (`isarprimary.com`):**
   - Mobile-first **Admission Inquiry / Pre-Registration UX** supporting smartphone camera/file document hints and instant Day vs. Boarding selection—expanded for Jiddah to cover **Nursery, P.1–P.7, and Full-Time Tahfeedh**.
   - Clear parent utility triggers (*"Admissions & Fees"*, *"Term Calendar"*, *"Payment Guide"*).
3. **From Bayan (`bayan.co.ug`):**
   - Prominent **Nsaggu Road landmark directions** + **Office Hours** (`8:00 AM–5:00 PM` interviews noted in `document(2).pdf`) right above/near navigation, explicit **Holiday & Qur'an Tahfeedh** recognition, and authentic modest student photography.
4. **From Budo Junior (`budojunior.com`):**
   - Crisp Ugandan **Lower / Middle / Upper Primary progression** narrative + active **News / Circulars & Events** pages (Visitation Day, Careers Day, Academic notices).

---

## 3. What to Avoid (Competitor Traps Observed Live)
- **Fatal Mobile Bloat:** Bishop Foley's `14.9 MB` (`.webm` + `.gif` + `1.5 MB` PNGs) and Isar's `3.1 MB` raw JPEG R2 images are hostile to Ugandan parents on prepaid mobile bundles (`UGX 250–1,000` micro-bundles).
- **Content Decay & Broken Media:** Bayan's `12/39` broken images and `2022–2024` PDFs signal neglect; Budo's `"Visitaion Day"` typos and leaked `"admin dashboard"` note destroy institutional credibility; Isar's `2`-route shell leaves basic parent questions unanswered.
- **Technical / SEO Self-Sabotage:** Hostinger WAF `403` blocking Google/WhatsApp previews (`budojunior.com`), missing `<h1>` tags (`bayan.co.ug`, `isarprimary.com`), missing phone fields on Bayan's contact form, opaque fee tables, and Bishop Foley's `user-scalable=no` viewport lock.

---

## 4. Where Jiddah Wins on the Nsaggu–Nakawuka Corridor
With both **Bayan** and **Isar** literally along the same Nsaggu corridor, a parent comparing all three schools on WhatsApp or Google will discover clear, verifiable differentiators on Jiddah's site—provided the school confirms all open questions in `/docs/OPEN_QUESTIONS.md`:
1. **Integrated Dual Excellence Without Trade-Offs:** Both **UNEB Primary (Nursery–P.7)** and **UMSC/UQSA Theology + Dedicated Full-Time Boarding Tahfeedh** (`04:00 AM` Tahajjud/Subhi through evening preps, 5 daily congregation prayers, *Kitaabu Tawheed*, *Al-Arba'uuna Al-Nawawiyyah*, *Umdatul Ahkaam*, *Buluughul Maraam*, documented in `DAILY SCHOOL PROGRAMME.pdf` & `PROPOSED TAHFEEDH CIRCULAR 2027.pdf`).
2. **2x+ Better Value with Radical Transparency:** Subject to final Bursar confirmation, Jiddah's circular tuition (**UGX 250k–350k Day / 550k–750k Boarding**) sits **~50–65% lower than Bayan (`720k / 1.46M`) and ~32–67% lower than Isar (`750k / 1.1M`)**, with zero surprise fees because Uniform, PLE/IPLE fees, Ramadhan allowance, and Cash-Buyout Requirements are clearly published upfront.
3. **Whole-Child Care, Safety & Compassion:**
   - **2027 CAPE Enrichment:** Swimming (`swim-pics/`, `swimming day/`), Football, Netball, Fire Safety training, Running, Careers Day (`document(2).pdf`).
   - **Campus Food-Safety Promise:** Clear zero-external-snacks rule + balanced school catering (anti-poisoning safeguard parents deeply value for boarding children) + Sunnah Mon/Thu fasts for P.4–P.7 (`document(2).pdf`).
   - **Orphans Bursary Program:** Documented merit/needs pathway (`document(2).pdf`) rarely articulated cleanly by competitors.
4. **Fastest, Cleanest Mobile Parent Experience in Wakiso:** Sub-`300 KB` initial load, tap-to-call / WhatsApp action bar, interactive Admissions/Visit form, printable circular archives, and clear map landmarks (`Nsaggu, Nakawuka Road`).
