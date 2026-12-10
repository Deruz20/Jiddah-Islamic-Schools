# Design Direction & Brand System: Jiddah Islamic Schools

**Core Aesthetic North Star:** *"Sunlit Sanctuary of Learning & Adab"* — combining the multi-column institutional clarity of our Bishop Foley structural baseline with an authentic Ugandan-Islamic academic elegance anchored in the school's official emerald crest (`JIDDA ISLAMIC.pdf`). Zero AI slop, zero kitsch gradients, zero dark-heavy bloat.

---

## 1. Visual Identity & Brand Tokens

### Official Crest Integration (`OQ-12` Pending Approval)
- **Primary Emblem:** Vectorized SVG recreation of `/mnt/backup/jiddah_islamic_schools/JIDDA ISLAMIC.pdf` (double shield, crescent & star, pen over open book, `"JIDDAH ISLAMIC NUR.& PRI."`, ribbon *"Strive For Life And Here After"*), rendered crisp on both light and dark emerald surfaces (`#009440` emerald variant + `#FFFFFF` monochrome variant for deep-emerald bars).
- **Header Lockup:** Crest mark (`44–52px`) paired cleanly with set wordmark **`Jiddah Islamic Schools`** + subtle Arabic subtitle `مدرسة جدة الإسلامية` (`lang="ar" dir="rtl"`) on hero/about signatures.

### Color System (WCAG 2.1 AA Verified Contrast)
Derived directly from pixel analysis of `JIDDA ISLAMIC.pdf` (`#009440` / `#099847`) paired with warm parchment & heritage brass:

| Role | Token | Hex | Contrast & Usage Rules |
|---|---|---|---|
| **Crest Emerald (Brand Mark)** | `--color-brand-emerald` | `#009440` | Official logo fill, thin active indicators, geometric linework |
| **Deep Sanctuary Green (Primary UI)** | `--color-primary-800` | `#065F32` | Primary CTAs (`APPLY NOW`), top nav surfaces, footer/dark bands (`7.7:1` contrast with `#FFFFFF`) |
| **Forest Pine (Ink / Headings)** | `--color-primary-950` | `#04391F` | Hero overlays, MegaMenu headings, sidebar active titles (`12.6:1` on cream) |
| **Heritage Gold (Accent)** | `--color-accent-500` | `#B8860B` | Secondary badges, `Current Families` utility pill (paired with `#111827` dark text for `>= 4.5:1`), stat underlines |
| **Soft Mint Tint (Card / MegaMenu Panel)** | `--color-surface-mint` | `#ECF7F0` | Right-hand MegaMenu info column, callout alerts, daily timetable highlights |
| **Warm Parchment (Alternating Surface)** | `--color-surface-cream` | `#FAF8F2` | Alternating content sections—warm, sunlit, clean paper feel |
| **Pure White** | `--color-surface-white` | `#FFFFFF` | Primary reading background, sticky scrolled header, cards |
| **Slate Charcoal (Body Text)** | `--color-ink-body` | `#1E2923` | Body copy (`13.8:1` on white) |
| **Muted Sage Gray** | `--color-ink-muted` | `#4B5B52` | Captions, metadata, breadcrumbing (`6.5:1` on white) |
| **Semantic Borders / Errors** | `--color-border-subtle` / `--color-danger` | `#D7E4DC` / `#B91C1C` | Table rules, form validation states |

*(Strict Accessibility Fix vs. Benchmarks: Never use bright `#099847` directly behind white small copy (`3.7:1` fails AA); always step to `--color-primary-800` `#065F32` for white text buttons and headers, avoiding Bayan's low-contrast white-on-sky text and Bishop Foley's 12 Lighthouse contrast defects.)*

---

## 2. Typography & Multilingual RTL Pairing
- **Display & Editorial Serif (`Headings`):** **`Fraunces`** or **`Playfair Display`** (variable/subsetted static `.woff2`, `600`/`700` weights) — preserves the editorial stature of the Bishop Foley serif headers without dark heavy outlines (`ADVENTURE?` hollow-outline legibility bug fixed with clean solid type).
- **UI & Body Sans (`Interface, Tables, Navigation`):** **`Plus Jakarta Sans`** or **`Inter`** (subsetted Latin `.woff2`, crisp `16px–18px` body base, tabular numerals `font-variant-numeric: tabular-nums` for UGX Fee Tables and timetables).
- **Arabic Institutional & Islamic Script (`[lang="ar"]`):** **`Amiri`** (subsetted strictly for Arabic letterhead, *Bismillah* header option if approved, and specific subject terms), always wrapped cleanly in `<span lang="ar" dir="rtl">`.
- **Fluid Scale (`clamp()`):**
  - Hero `<h1>`: `clamp(2.1rem, 4.5vw, 3.6rem)` (`line-height: 1.12`)
  - Section `<h2>`: `clamp(1.6rem, 2.8vw, 2.35rem)`
  - Body text: `1rem` (`16px` floor), `line-height: 1.65`, line measure `60–72ch`.
- **Self-Hosted `.woff2` Fonts Only:** Eliminates Google Fonts external DNS waterfalls that hurt Lighthouse FCP on slow Ugandan 3G networks.

---

## 3. Islamic Geometric Motifs & Component Design Rules
- **Hairline *Khatam* Divider & Frame System:** Use crisp CSS/inline-SVG 8-point star corner accents (`1px` stroke, `#065F32` at `8%` opacity or `#B8860B` at `25%` opacity) only as quiet structural accents around the crest welcome section, Mission band, and `Tahfeedh` highlight card. **Zero heavy arabesque wallpapers.**
- **Motion & Interaction Discipline:**
  - Replace Bishop Foley's heavy ScrollMagic/Animate.css/Slick/jQuery bundle with **pure CSS Scroll/Hover transitions + lightweight `IntersectionObserver` reveals** respecting `@media (prefers-reduced-motion: reduce)` (`accessible-animation` skill compliance).
  - **Header Viewport Fit Rule:** Fluid spacing (`clamp()`) guarantees `APPLY NOW` + `BOOK A VISIT` + top utility links fit `1024px–1920px` cleanly with **zero right-edge clipping** or overflow (`0px` overflow across all breakpoints).
  - **Accessible Text-Scale Widget:** Retain the clean 1-click font-resize / high-contrast toggle inside the accessibility menu without floating collisions over header buttons and **with pinch-to-zoom (`user-scalable=yes`) fully enabled**.

---

## 4. Photography, Media & Asset Governance Rules
Grounded directly in Phase 0's raw media inventory (`../old-pc_desktop/...`, `../brochure/`) and User Media Directives:

1. **Strict Exclusions (Hard Blocklist):**
   - **DO NOT USE** `"Budda Islamic Junior"` contaminated burst photos (`CapCut-videos/images/STORYPIC_00109313_BURST250725...` and matching burst batch).
   - **DO NOT USE** any `.trashed-*` files in `swimming day/`.
   - **DO NOT PROCESS OR EMBED** the duplicate `1.69 GB` video clip (`VID_20260302_135234 - Copy.mp4`).
   - **DO NOT USE** AI-generated fake student/campus portraits (`anti-slop`). Use real Jiddah photography once consent-verified (`OQ-14`).

2. **Verified Candidate Pools (Pending Phase B Processing & `OQ-14` Consent):**
   - **Hero & Campus Architecture:** Authentic courtyard/building shot (`CapCut-videos/STORYPIC_00003285_BURST260312171156.jpg`) and selected `brochure/` campus shots (`DSC_0118..0153`, `DSC_0290..0292`) showing pupils in clean emerald uniforms.
   - **CAPE & Swimming:** Verified safe, wide action shots from `swim-pics/` (`IMG_20260424_133742.jpg`, `154222.jpg`) after resolution/modesty review.
   - **Graduation & Milestones:** Curated ceremony moments from `grad/` (avoiding watermarked social cuts or crop TikTok handles like `@jiddahislamicnurseryandp` cleanly only if original unwatermarked master exists).
   - **Optional Short Video (`<= 1.2 MB` MP4/WebM poster-first):** Hero uses an optimized static **AVIF/WebP hero banner** (`< 65 KB`) for instant LCP! Optional campus tour video only loads **after user clicks `"Watch Campus Tour"`**, protecting mobile data bundles.

3. **Consistency Rule for Icons:**
   - Replace all mixed raw Unicode emojis (`📌`, `📞`) with a single cohesive **inline crisp stroke SVG icon pack** (Lucide / Phosphor-style `1.75px` stroke SVGs cleanly integrated in Astro `<Icon />` component—zero external icon font bloat like Bayan's `119 KB` Bootstrap Icon font).

---

## 5. Astro Component Architecture Approach
Keep the clean modular structure inherited from the Bishop Foley baseline while completely replacing content/styling with Jiddah design tokens:
- `src/layouts/BaseLayout.astro` (Meta/OG/JSON-LD, global Header, Mobile Drawer, Accessibility Bar, Footer, zero-JS fallback).
- `src/layouts/InteriorLayout.astro` (Hero banner + Breadcrumbs + Contextual Pillar Sidebar + Structured Page Slot).
- `src/components/nav/Header.astro`, `MegaMenu.astro`, `UtilityBar.astro`, `MobileDrawer.astro` (Data-driven from `src/data/navigation.ts`).
- `src/components/home/HeroVenture.astro`, `WelcomeCrest.astro`, `StatsTabs.astro`, `CampusExperience.astro`, `CommunityVoices.astro`, `MissionBanner.astro`, `TermCalendarPreview.astro`, `PreFooterCta.astro`.
- `src/components/admissions/FeeMatrixTable.astro`, `RequirementsBuyoutToggle.astro`, `InquiryForm.astro`.
- `src/components/ui/Icon.astro`, `GeometricDivider.astro`, `Accordion.astro`, `CircularCard.astro`.
