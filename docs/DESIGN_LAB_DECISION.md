# Design Lab Evaluation & Recommendation (`Non-Shipped /design-lab`)

**Route Status:** Live in `npm run dev` at `/design-lab`; automatically stripped from `dist/` during `npm run build` by `jiddahBuildGuard()` in `astro.config.mjs`.

## 1. Sampled Color Provenance (Read-Only from School Originals)
- **Official Crest (`JIDDA ISLAMIC.pdf`, native Illustrator vector):** `#099847` (`rgb(9, 152, 71)`).
- **Printed Brochure (`brochure/DSC_0290.JPG`, `DSC_0291.JPG`):** Deep forest banner `#1B412D` / `#2A5634`; bus & brochure orange `#D0804F` / `#C47F4E`.
- **Courtyard Uniform Photo (`STORYPIC_00003285_BURST260312171156.jpg`):**
  - Uniform orange shirts: `#EA7945` (sunlit) / `#D56537` (mid-tone) — calibrated for WCAG AA white-text buttons (`#BC4512`–`#B23F12`).
  - Uniform forest bottoms & courtyard fascia: `#153D26` / `#246240`.
  - Sports house jerseys *(strictly scoped to CAPE & sports pages ONLY)*: Blue `#1E348A`, Green `#1D5E2A`, Red `#A3262E`, Orange `#B84414`.
- **Zero Pure `#000000`:** Enforced in `src/styles/tokens.css` and automated CSS check in `astro.config.mjs`.

---

## 2. Three Directions Evaluated on Real Components
Every direction was evaluated live inside `/design-lab` on the real **Header + Hover MegaMenus**, **Hero + 3-Pathway Venture Bar**, **2027 Fee Matrix**, and **WhatsApp Pre-Registration Form** across two self-hosted variable font pairings:

| Direction | Palette System | Font Pairing | Font Payload (`.woff2`) | Key Contrast Ratios | Verdict |
|---|---|---|---|---|---|
| **01. Sanctuary Editorial** *(Recommended)* | Forest `#0D2B1B` / `#13472B`, Uniform Action `#BC4512`, Raw Uniform Chip `#EA7945`, Honor Gold `#B58310`, Warm White `#FAF8F3`, Ink `#0B2015` | **Pairing A:** `Fraunces` + `Plus Jakarta Sans` + subset `Amiri` | **`92.4 KB`** Latin (+ `32.6 KB` Arabic) | Ink/Warm `16.06:1`, Forest/Warm `10.07:1`, White/Orange `5.25:1`, Gold/Deep `4.51:1` | **Selected Default** |
| **02. Scholar's Courtyard** | Botanical Forest `#0A2B1A` / `#0F462A`, Vivid Orange `#BA4411`, Honor Gold `#B88614`, Warm Ivory `#FCFBF8`, Ink `#0C1F15` | **Pairing B:** `Newsreader` + `DM Sans` + subset `Amiri` | `165.0 KB` Latin (+ `32.6 KB` Arabic) | Ink/Ivory `16.60:1`, Forest/Ivory `10.52:1`, White/Orange `5.35:1`, Gold/Deep `4.70:1` | Strong runner-up (`+72.6 KB` heavier font budget) |
| **03. Highland Heritage** | Highland Pine `#0D241A` / `#163D2C`, Kiln Rust-Orange `#B23F12`, Antique Gold `#A47812`, Alabaster `#F9F7F2`, Ink `#0F1E17` | **Pairing A** (with daylight-hardened calibration) | **`92.4 KB`** Latin (+ `32.6 KB` Arabic) | Ink/Alabaster `16.10:1`, Pine/Alabaster `11.29:1`, White/Kiln `5.81:1` | Slightly quieter than the lively orange uniform energy |

---

## 3. Why We Proceeded with Direction 01 (`Sanctuary Editorial` + Pairing A)
1. **Uganda Mobile Data Budget:** Pairing A saves **`72.6 KB`** over Pairing B, keeping total gzipped first load well under half of our `300 KB` budget (`~170 KB` gzipped including fonts, vector crests, HTML, CSS, and `1.8 KB` JS) with generous headroom for Stage B real campus AVIF photography.
2. **Warmth + Institutional Prestige:** `Fraunces` gives unmistakable editorial craft and harmonizes organically with `Amiri` Arabic script and Nursery–P.7 family warmth, while `Plus Jakarta Sans` keeps tabular UGX fee tables razor-legible on budget Android screens.
3. **Faithful Uniform & Crest Identity:** Deep forest green leads with calm academic authority; sampled uniform orange drives clear calls-to-action at `5.25:1` AA contrast; heritage gold appears strictly on crest rules, honors, and stat underlines.
