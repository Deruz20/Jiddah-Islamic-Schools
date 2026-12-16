# Jiddah Islamic Schools — Official Public Website

> **Jiddah Islamic Nursery and Primary School** · *Strive For Life And Here After*  
> Nsaggu, Nakawuka Road, Wakiso District · P.O. Box 34008, Kampala, Uganda  
> **Stack:** Astro v7 (Static SSG) · TypeScript · Custom Enterprise CSS Design System · Playwright QA Suite

---

## Overview

This repository contains the complete, 59-route public website and interactive **Jiddah Family Portal (`JIS-UG`)** & **Admissions Online** prototypes for **Jiddah Islamic Nursery and Primary School**, uniting Uganda's NCDC primary curriculum, Early Childhood Development (Nursery), P.6 IPLE & P.7 UNEB PLE candidate preparation, Residential Boarding, CAPE & Four Houses co-curricular life, and Full-Time Residential Tahfeedh (30-Juz Hifdh + Six Classical Mutuun).

### Brand Palette & Typography
- **Primary Deep Forest:** `#0F2E20` / `#061A10` (institutional anchor — never pure `#000`)
- **Emerald Accent:** `#0B6E3B`
- **Uniform Burnt Orange:** `#E57217` (primary action & school uniform energy)
- **Honor Gold:** `#F2B830` (stat highlights, sacred hairlines, and honors)
- **Typography:** `ITC Leawood W03 Bold` (display serif), `Museo Sans` (UI & body), and **`Amiri`** (`400;700`, classical book Naskh for vocalized RTL Qur'anic Ayat and Sahih Hadiths).
- **CAPE House Colors:** Emerald Green (*Jiddah House*), Royal Blue, Crimson Red, and Burnt Orange — strictly isolated to CAPE & Sports Lookbook sections.

---

## Quick Start & Commands

> **Note for `/mnt/backup` (`noexec` mount):** All npm scripts invoke Astro directly via `node ./node_modules/astro/bin/astro.mjs`.

```bash
# 1. Start local development server (http://localhost:4321)
PREVIEW=1 npm run dev

# 2. Type-check all Astro & TypeScript files (must exit 0 with 0 errors/warnings)
npm run check

# 3. Production static build (outputs to ./dist/)
PREVIEW=1 npm run build

# 4. Run full 59-route Playwright + static hygiene enterprise audit
node scripts/audit-enterprise.mjs
```

---

## Repository Structure

```text
├── public/
│   ├── brand/                 # Vector school crest, light/dark logos & favicons
│   ├── docs/                  # 16 generated print-ready 2027 institutional & executive PDFs
│   ├── files/                 # 3 signed original 2027 school circulars (PDF)
│   └── images/
│       ├── about/             # About Jiddah editorial photography
│       ├── academics/         # Nursery ECD, Science Lab & Library photography
│       ├── admissions/        # Campus tours, van transport & Nsaggu SVG road map
│       ├── alumni/            # Graduation & Parent-Teacher photography
│       ├── megamenu/          # 7 curated 247×247 mega-menu feature thumbnails
│       ├── student-life/      # Halal dining & campus safety photography
│       ├── tahfeedh/          # Girls' halqa & classical Mutuun study photography
│       └── uniforms/          # Official daily, sweater, weekend & 4-house kits
├── scripts/
│   ├── audit-enterprise.mjs           # 56-route Playwright, overflow, image & hygiene gate
│   ├── build-*-pillar.mjs             # Reproducible pillar content generators
│   └── generate-*-pdf*.mjs            # Print-ready A4 PDF generators (Playwright)
├── src/
│   ├── components/            # Header, Footer, Mega-Menus, PageBanner, Calendar, Stats, etc.
│   ├── data/
│   │   ├── navigation.ts      # 7 Mega-Menus, Current Families (15 links) & Footer config
│   │   ├── home.ts            # Homepage stats, perspectives, testimonials & calendars
│   │   └── subpages.json      # Structured & rich-HTML content across 47 interior routes
│   ├── layouts/BaseLayout.astro
│   ├── pages/                 # Standalone pages (index, support, contact-us, calendar,
│   │                          # search, apply, visit-jiddah, admissions-portal, parent-portal,
│   │                          # family-portal, renewal-fund, donate) + dynamic [...slug].astro
│   ├── scripts/               # site.ts (nav, mega-menu, accordions) & jiddah.ts (interactive widgets)
│   └── styles/                # fonts.css, styles.css, jiddah.css, support.css
└── docs/
    ├── INSTITUTIONAL_HANDOFF_AND_SITE_GUIDE.md   # Complete 59-route & client handoff guide
    ├── STAKEHOLDER_PROPOSAL_AND_BUDGET_2027.md   # Uganda-verified budget, .sc.ug/PDPO/KYC & launch brief
    ├── JIDDAH_UNIFIED_SIS_BACKEND_SPEC.md        # Complete FACTS reverse-engineering, 18-table DB & Uganda payment APIs
    ├── SIS_FAMILY_PORTAL_ARCHITECTURE_BLUEPRINT.md # High-level SIS Family Portal summary
    ├── OPEN_QUESTIONS.md                         # Items pending Principal/Bursar sign-off
    ├── PREVIEW_ACCESS.md                         # Protected preview deployment instructions
    └── research/                                 # Ugandan & Islamic school research teardowns
```

---

## Full Documentation

For the complete 59-route sitemap, verified Term 1 2027 institutional facts ledger, 19-PDF document manifest, interactive widget reference, and school sign-off checklist, read **[docs/INSTITUTIONAL_HANDOFF_AND_SITE_GUIDE.md](docs/INSTITUTIONAL_HANDOFF_AND_SITE_GUIDE.md)** and **[docs/STAKEHOLDER_PROPOSAL_AND_BUDGET_2027.md](docs/STAKEHOLDER_PROPOSAL_AND_BUDGET_2027.md)**.
