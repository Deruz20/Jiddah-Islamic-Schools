# Design Direction & Brand System: Jiddah Islamic Schools

**Core Aesthetic North Star:** *"Sunlit Sanctuary of Learning & Adab"* — combining the multi-column institutional clarity of our Bishop Foley structural baseline with an authentic Ugandan-Islamic academic elegance anchored in the school's official emerald crest (`JIDDA ISLAMIC.pdf`). Zero AI slop, zero kitsch gradients, zero dark-heavy bloat.

---

## 1. Visual Identity & Brand Tokens

### Official Crest Integration (`OQ-12` Pending Approval)
- **Primary Emblem:** Vectorized SVG recreation of `/mnt/backup/jiddah_islamic_schools/JIDDA ISLAMIC.pdf` (double shield, crescent & star, pen over open book, `"JIDDAH ISLAMIC NUR.& PRI."`, ribbon *"Strive For Life And Here After"*), rendered crisp on both light and dark emerald surfaces (`#009440` emerald variant + `#FFFFFF` monochrome variant for deep-emerald bars).
- **Header Lockup:** Crest mark (`44–52px`) paired cleanly with set wordmark **`Jiddah Islamic Schools`** + subtle Arabic subtitle `مدرسة جدة الإسلامية` (`lang="ar" dir="rtl"`) on hero/about signatures.

### Color System (WCAG 2.1 AA Verified — Replaces Earlier Draft)
Sampled directly from the real Adobe Illustrator crest (`JIDDA ISLAMIC.pdf`: `#099847`), brochure (`brochure/DSC_0290.JPG` & `DSC_0291.JPG`: forest `#1B412D` / `#2A5634`), and student uniform courtyard photo (`STORYPIC_00003285_BURST260312171156.jpg`: uniform orange shirt `#EA7945` / `#D56537`, uniform forest bottoms `#153D26` / `#246240`). **No pure `#000000` anywhere.**

- **Primary Color:** **Forest Green** (`--color-forest-primary`, `--color-forest-deep`) anchors header chrome, section bands, headings, and institutional authority.
- **Action & Energy Accent:** **School Uniform Orange** (`--color-orange-action` deepened to WCAG AA `>= 5.2:1` with white text; raw sampled `#EA7945` used for dark-ink badges/energy accents) powers `APPLY NOW`, primary form submits, active highlights, and call-to-action energy.
- **Gold (Sparingly Only):** **Heritage Gold** (`--color-gold-honor`) is strictly reserved for **honors, crest hairlines, and stat underlines**—never general button fills or broad surfaces.
- **Neutrals:** **Near-Black Forest Ink** (`#0B2015` / `#0C1F15`) and **Warm White** (`#FAF8F3` / `#FCFBF8`) + **Paper Cream** (`#F2EFE6`).
- **CAPE Sports House Colors (Strictly Scoped):** Blue (`#1E348A`), Green (`#1D5E2A`), Red (`#A3262E`), and Orange (`#B84414`) — sampled from real courtyard jerseys — are **house/team tags on CAPE & sports pages ONLY**, never part of the global brand palette.

Full verified WCAG 2.1 AA contrast ratios for every text/background pair are recorded directly in [`src/styles/tokens.css`](../src/styles/tokens.css) and evaluated visually across 3 directions in `/design-lab`.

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
