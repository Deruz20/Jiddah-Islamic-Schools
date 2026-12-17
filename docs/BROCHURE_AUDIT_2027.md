# Official Printed Brochure & Forms Audit (`2027`)

**Source Folder Audited:** `/mnt/backup/old-pc_desktop/deruz-private/brochure/`  
**Files Reviewed:** `DSC_0118.JPG`, `DSC_0119.JPG`, `DSC_0120.JPG`, `DSC_0121.JPG`, `DSC_0152.JPG`, `DSC_0153.JPG` (6 photographed printed school documents)

---

## 1. Document Inventory
| File(s) | Document Title | Purpose |
|---|---|---|
| `DSC_0119.JPG` + `DSC_0118.JPG` | **Registration Form** (2 pages) | Official paper admission form (14-field General Information, Parent Undertaking, Office Use Only document receipt & interview outcome). |
| `DSC_0121.JPG` + `DSC_0120.JPG` | **School Check List** (2 pages) | Reporting-day gate clearance sheet: `(A) 50% School Fees — Bursar's Office`, `(B) Office Requirements`, `(C) Classroom Requirements`, `(D) Personal Requirements (Boarding Section)`. |
| `DSC_0152.JPG` + `DSC_0153.JPG` | **Basic Requirements & School Fees Structure** (2 pages) | Printed fee tiers, uniform package fees, transport zone fares, general requirements buy-out, termly/annual charges, scholastic list, and colour-coded boarding personal checklist. |

---

## 2. Coverage Matrix — What We Already Have vs. What Was Missing or Conflicting

### A. Fees, Uniform Packages & Transport (`DSC_0152.JPG`)
| Brochure Fact | Exact Printed Value | Site / Docs Status | Where Covered / Action Needed |
|---|---|---|---|
| **Base School Fees Structure** | Nursery: Day `250,000` / Boarding `550,000` · P.1–P.4: Day `300,000` / Boarding `650,000` · P.5–P.7: Day `350,000` / Boarding `750,000` | **Already Live** | `/school-fees`, `FeesCalculator.astro`, `docs/OPEN_QUESTIONS.md` (`OQ-05`). |
| **School Uniform Packages** | Day Scholars: `UGX 190,000` · Boarding Scholars: `UGX 240,000` | **Already Live** | `/school-fees`, `/uniforms`, `UniformLookbook.astro`, `FeesCalculator.astro`. |
| **Admission & Interview Fees** | Admission: `UGX 30,000` · Interviews: `UGX 20,000` | **Already Live** | `/apply`, `/admissions-portal`, `/visit-jiddah`, `/school-fees`. |
| **Nursery Class Items** | `UGX 50,000` (*"All Nursery Class Items — Paid and Found at School"*) | **Already Live + Synced** | `/requirements-and-buy-out`, `/school-fees`, now synced in `FeesCalculator.astro` & `jiddah.ts`. |
| **Alternative to General Requirements (Cash Buy-Out)** | Day (P.1–P.7): **`UGX 100,000`** · Boarding (All classes): **`UGX 200,000`** | **FIXED NOW** *(was conflicting!)* | `/school-fees` text had `100k/200k`, but `FeesCalculator.astro` had `85k/130k` and `/school-fees` JS calculator had `210k/450k` — **both calculators fixed to `100,000 / 200,000` (and `50,000` Nursery)**. Still worth adding explicitly to `/requirements-and-buy-out` prose. |
| **Transport Fare Ranges (4 Zones)** | Butega/Nankonge/Nkungulutale `150,000` · Nalubudde/Kisozi `200,000` · Nakigalala/Kasenge `300,000` · Nakawuka/Kinaawa `350,000` | **Already Live** | `/transport-zones`, `/school-fees`. |

### B. Termly & Annual General Requirements Charges (`DSC_0152.JPG` & `DSC_0153.JPG`)
| Brochure Item | Exact Printed Spec & Frequency | Site / Docs Status | Gap / Next Action |
|---|---|---|---|
| **Development Fee** | Day `UGX 50,000` · Boarding `UGX 50,000` (**Once a year**) | **MISSING** | Add to `/school-fees` & `/requirements-and-buy-out` (confirm 2027 status with Bursar). |
| **Medical Fee** | Boarding `UGX 30,000` (**Termly**) | **Partial** | Mentioned on `/school-fees`; missing from `/requirements-and-buy-out`. |
| **Dawa Fee** | Day `UGX 10,000` · Boarding `UGX 10,000` (**Termly**) | **MISSING** | Add to `/school-fees` & `/requirements-and-buy-out`. |
| **Hair Fee** | Boarding `UGX 10,000` (**Termly**) | **MISSING** | Add to `/school-fees` & `/requirements-and-buy-out`. |
| **Holiday Package** | P.1–P.7 `UGX 10,000` (**Termly**) | **MISSING** | Add to `/school-fees`, `/requirements-and-buy-out`, and `/holidays-and-careers-day`. |
| **Ream (Dolphin / Rotatrim)** | Nursery–P.3: `1 or UGX 25,000` (**Once a year**) · P.4–P.7: `1 or UGX 25,000` (**Every term**) | **Partial** | Brand (`Dolphin/Rotatrim`) is on `/requirements-and-buy-out`, but the **Once a year (Nursery–P.3) vs Every term (P.4–P.7) & UGX 25,000 cash option** needs adding. |
| **Stationery Specs** | **Nataraj Pencils** (`1 doz` P.1–P.7, Nursery at school); **Files** (P.1–P.4 `1 spring file`, P.5–P.7 `1 box file`); **Books** (P.1–P.2 `2 doz 96pg`, P.3–P.7 `2 doz 96pg + 6 black books`); **Math Set** (P.3–P.7 `1 pc`); **Pens** (P.3–P.7 `1 doz`) | **MISSING exact brands/tiers** | Update `/requirements-and-buy-out` table with exact class-by-class quantities (`Nataraj`, spring vs box file, 6 black books for P.3–P.7). |
| **Consumables** | **Sugar**: Day `3 KG` (P.1–P.7), Boarding `5 KG` (Nursery–P.7) · **Soap (White Star)**: Boarding `5 Bars` · **Omo**: Boarding `Medium tin` · **Toilet Paper**: Day `6 rolls`, Boarding `10 rolls` · **Brooms**: `1 soft, 1 hard` | **Partial** | Brands (`White Star`, `Omo`) exist on `/requirements-and-buy-out`; verify exact Day vs Boarding roll/kg counts (`3 KG / 5 KG`, `6 rolls / 10 rolls`, `1 soft + 1 hard broom`). |

### C. Boarding Personal Requirements & Exact Colour Rules (`DSC_0153.JPG` + `DSC_0120.JPG`)
| Brochure Item | Exact Printed Spec | Site / Docs Status | Gap / Next Action |
|---|---|---|---|
| **Bed Sheets & Mosquito Net Colours** | **Bed sheets (2 pairs)** & **Round Mosquito Net**: **`Light blue for boys, Light pink for girls`** | **MISSING** | High-value parent info — add to `/requirements-and-buy-out` and `/boarding-life`! |
| **Boarding Prayer / Evening Wear** | **`2 Black Kanzus` (Boys)** · **`2 Black Sharias & 2 Black Veils` (Girls)** | **MISSING** | Add to `/requirements-and-buy-out`, `/boarding-life`, and `/uniforms`! |
| **Boarding Footwear** | **Black shoes (2 pairs)**, **Canvas (1 pair)**, **Sandals / Crocs (1 pair)** | **Partial** | Add exact pair counts (`2 black shoes, 1 canvas, 1 sandals/Crocs`) to `/requirements-and-buy-out` & `/boarding-life`. |
| **Full Boarding Toiletries & Kit** | Suitcase, Mattress, Blanket, Underwear (`Boxers` boys / `Knickers` girls), `Sanitary towels` (girls), Night wear, Towel, `Pant peg`, `Vests (3)`, `Handkerchiefs (2 pairs)`, `Bathing sponge (2)`, `Bathing soap (5)`, `Shoe polish (2 med)`, `Shoe brush (2)`, `Toothpaste (2 med)`, `Toothbrush (2)`, `Vaseline (500g)`, `Scrubbing comb`, `Nail cutter (1)`, `Bucket (Medium)` / `Jerrycan`, **`Quran / Yasaruna (1 piece each)`** | **Partial** | `Quran / Yasaruna` exists; add the full itemized boarding packing table to `/requirements-and-buy-out` & `/boarding-life`. |
| **Reporting Gate 4-Part Check List** | `(A) 50% School Fees — Bursar's Office`, `(B) Office Requirements`, `(C) Classroom Requirements`, `(D) Personal Requirements (Boarding)` | **Partial** | The `50%` reporting rule is live; add the downloadable/printable 4-part Reporting Day Checklist structure to `/requirements-and-buy-out` & `/parents`. |

### D. Official Paper Registration Form (`DSC_0119.JPG` + `DSC_0118.JPG`)
| Form Section | Exact Printed Fields | Site / Portal Status | Gap / Next Action |
|---|---|---|---|
| **14 General Info Fields** | Student Name, DOB, **District of Birth**, Son/Daughter, Nationality, **Student NIN**, Class, Day/Boarding, Transport (Y/N), Father & Mother Nationality, **Educational Qualification**, **NIN**, **Occupation**, Mobile No., Residential Street/Road, Email, **Emergency Contact (other than parents)**, **Existing Siblings at Jiddah (Name & Class)**, Previous School, **Detailed Health / Allergies / Medications** | **Partial** | `/admissions-portal` currently captures core learner & guardian fields; add **District of Birth, Parent NIN/Qualification/Occupation, Emergency Contact, Existing Jiddah Siblings, and Medical/Allergies** to the Phase 2 SIS Admissions schema (`docs/SIS_FAMILY_PORTAL_ARCHITECTURE_BLUEPRINT.md`). |
| **Section B — Parent Undertaking** | Full legal undertaking certifying truthfulness and agreeing to school rules & code of conduct | **MISSING** | Add verbatim undertaking checkbox to `/admissions-portal` and `/apply` when moving to Phase 2 live intake. |
| **Section C — 3 Required Documents** | 1. **Birth Certificate** (Original/Copy) · 2. **Transfer Certificate** (Original/Copy) · 3. **Progress Report Card** (Original/Copy) | **Partial** | Documented in general terms; list all 3 explicitly on `/admissions`, `/apply`, and `/admissions-portal`. |

---

## 3. Conflicts Flagged for School Sign-Off
1. **Printed Phone Numbers (`DSC_0119` & `DSC_0152`) vs. Term 1 2027 Circular:**
   - Old brochure & registration form print: `0705 316 961`, `0787 779 909 (Bursar)`, `0784 826 033`, `0742 102 920 (HM)`.
   - Newer circular & current website use: `+256 705 399 893` (Main Office), `+256 745 527 821` (Headteacher — user-confirmed active), `+256 788 057 499` (Bursar).
   - **Action:** Keep the newer confirmed numbers live; do NOT publish the legacy brochure phone numbers unless the Headteacher confirms any are still active.
2. **Legacy Domain & Gmail (`DSC_0119`):**
   - Prints `jiddahislamicnurseryandpri@gmail.com` and `http://www.jiddahislamicschools.com`. Kept out of public pages per your instruction to use formal domain emails (`OQ-02`).
3. **Printed Brochure Tagline (`DSC_0153`):**
   - Footer prints `"QUALITY IS GUARANTEED."` alongside the official crest motto `"Strive For Life And Here After"`.
