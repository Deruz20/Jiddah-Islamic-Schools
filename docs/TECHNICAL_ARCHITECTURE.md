# Technical Architecture & Stack Recommendation

## 1. Recommended Stack & Architectural Principles
**Decision:** Retain and build cleanly on the workspace's upgraded **Astro 7 (`^7.4.14`) + TypeScript** foundation with **zero heavy client frameworks** (`static-first` HTML output + modular Astro components + tiny progressive TypeScript islands).

### Why This Stack Wins for Jiddah & Uganda
| Criterion | Recommendation | Evidence / Justification |
|---|---|---|
| **Mobile Data Efficiency** | Pure **Astro Static SSG** (`0 KB` JS shipped on content routes; `<12 KB` gzipped interactive JS total on Home/Forms) | Beats Bishop Foley (`14.9 MB`, `Perf 26`), Isar (`3.1 MB` Next.js bundle, `Perf 59`), and Bayan (`980 KiB`, `Perf 74`). Fits inside a single Ugandan `UGX 250` micro-bundle! |
| **Content Maintainability** | **Astro Content Collections** (`src/content/{news,circulars,faqs,programs}/`) + strongly typed `src/data/` (`navigation.ts`, `fees.ts`, `calendar.ts`, `openQuestions.ts`) | Eliminates raw DOM/CMS leaks (unlike Budo's `"admin dashboard can update..."`) and keeps Phase 2 updates declarative and Git-tracked. |
| **Zero Runtime Dependency Bloat** | Strip out jQuery, Slick, Magnific Popup, Animate.css, ScrollMagic, and Bootstrap Icons cleanly (reusing **only** the Astro layout/CSS patterns from Phase 1.5, rebuilt with clean semantic tokens). | Removes `4,180ms` render-blocking assets + `368 KB` unused JS observed on live `bishopfoley.org`. |
| **Accessibility Compliance** | Clean semantic landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`), strict single `<h1>`, pinch-to-zoom enabled (`width=device-width, initial-scale=1`), `[lang="ar" dir="rtl"]` spans, `100%` verified image `alt`s | Directly avoids Bishop Foley's WCAG zoom-lock + `12` contrast bugs, Bayan/Isar's `0` Home `<h1>`s, and Budo's `11/13` missing `alt`s. |

---

## 2. Performance & Low-Bandwidth Engineering Budgets
Every built route MUST pass these automated CI / Playwright / Lighthouse gates before deployment:

| Budget Metric | Target Limit | Enforcement Mechanism |
|---|---|---|
| **Mobile Lighthouse Scores** | Perf **`>= 95`**, A11y **`>= 95`**, Best Practices **`>= 95`**, SEO **`100`** | Automated Lighthouse run in QA phase (`Stage E`) |
| **First-Load Page Weight (Home)** | **`<= 300 KB`** compressed transfer (`HTML + CSS + Fonts + Hero Image`) | Inline critical header/hero CSS; self-host subsetted `.woff2` fonts; zero unrequested video preloads |
| **Interior Page Weight** | **`<= 180 KB`** compressed transfer | Lazy-load offscreen gallery images (`loading="lazy" decoding="async"`) |
| **Core Web Vitals (Simulated Slow 4G)** | **LCP `< 2.0s`**, **TBT `< 100ms`**, **CLS `0.00`** | Explicit `width`/`height` on every `<img>`/`<svg>`; zero layout-shifting sliders |
| **Viewport Fit** | **`0px` horizontal overflow** at `360px`, `390px`, `768px`, `1024px`, `1280px`, `1366px`, `1440px` | Fluid `clamp()` nav sizing + responsive tables wrapped in clean mobile cards/scroll containers |

---

## 3. Media, SVG & Video Pipeline (`/mnt/backup` Aware)
- **Invocation Note (`noexec` Partition):** Because `/mnt/backup` mounts `.bin` shims with `noexec`, keep all `package.json` CLI scripts invoking `node ./node_modules/...` explicitly (e.g., `node ./node_modules/astro/astro.js build`).
- **Image Pipeline (`astro:assets` + `sharp`):**
  - Source curated school photography (Phase B — excluding Budda burst, `.trashed-*`, and `1.69 GB` duplicate clip) -> transform cleanly into responsive **`AVIF` + `WebP`** `srcset` (`400w`, `800w`, `1200w`) capped at `80–120 KB` hero / `25–55 KB` card thumbnails.
  - Zero `.gif` loops (`Bishop Foley` shipped `1.4 MB` GIFs); zero raw multi-MB JPEGs (`Isar` shipped `586 KB` JPEGs).
- **Video Strategy (`Click-to-Play` Only):**
  - Never auto-fetch video bytes on initial load. Render an `<80 KB` AVIF campus poster + crisp play trigger; inject/play compressed `<video preload="none">` or embed only upon click.
- **Logo & Icon Pipeline:**
  - Vectorize `JIDDA ISLAMIC.pdf` into a crisp multi-variant `<link rel="icon">` / header SVG (`<= 15 KB` total via `svgo`).
  - Use inline semantic stroke `<Icon />` SVG components (`<= 1 KB` total) rather than loading external `119 KB` icon fonts.

---

## 4. Forms, Future SIS Integration & Security Architecture
- **Decoupled Public Forms (Zero Lock-In):**
  - Notice `bishopfoley.org` depends tightly on proprietary US FACTS SIS (`factsmgt.com`). Jiddah has an independent SIS under separate specification/development (`School Information System Specification Data.docx`).
  - Therefore, the public website implements **clean static Astro forms** (`/admissions/apply`, `/contact`, `/admissions/visit`) with client-side + server-side validation, honeypot spam protection, and an adaptable **`POST` adapter** (e.g., Cloudflare Worker / Formspree / lightweight Node mail relay forwarding to `jiddahislamicnurseryandpri@gmail.com` + optional future REST webhook into Jiddah SIS, pending `OQ-13`).
  - **Progressive WhatsApp & Phone Fallback:** Alongside form submission confirmation, generate a clean formatted WhatsApp summary prefill link (`https://wa.me/...` once `OQ-01` confirms WhatsApp number) so mobile parents with spotty data never lose an application!
- **Parent Portal & SchoolPay Hook:**
  - Dedicated `/families/portal` and `/admissions/fees` routes reserve clean entry slots for future Jiddah SIS sign-in and official SchoolPay codes (`OQ-06`, `OQ-13`)—never linking dead buttons.

---

## 5. SEO, Link Previews & Hosting Guidance
- **Structured Data (`application/ld+json`):** Inject validated **`School`** / **`EducationalOrganization`** schema on Home (`name`, `alternateName` Arabic, `Nsaggu, Nakawuka Road, Wakiso`, verified phones, email, logo, opening hours) + `FAQPage` schema on `/admissions/faq`.
- **WhatsApp & Facebook Link Cards:** WhatsApp is the #1 school sharing vector in Uganda. Every route gets unique `<title>`, `<meta name="description">`, `<link rel="canonical">`, `og:title`, `og:description`, and `1200×630` optimized `og:image`.
- **Hosting & Crawler Caution:** Deploy on fast edge static CDN (**Cloudflare Pages** or **Vercel / Netlify** — edge cached cleanly in East Africa/closest PoPs) with **bot-friendly rules**, strictly avoiding aggressive WAF rules like `budojunior.com`'s Hostinger `403` filter that blocks Googlebot, Lighthouse, and WhatsApp preview crawlers.
