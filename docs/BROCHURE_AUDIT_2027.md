# Official Brochure vs. Signed 2027 Circular Reconciliation Audit

**Legacy Brochure Audited:** `/mnt/backup/old-pc_desktop/deruz-private/brochure/` (`DSC_0118.JPG`–`DSC_0121.JPG`, `DSC_0152.JPG`–`DSC_0153.JPG`)  
**Authoritative Ground Truth (Always Wins):** Principal **Luqman Swaleh Ngobi’s** signed Term 1 2027 Circulars (`/mnt/backup/jiddah_islamic_schools/document(2).pdf` & `PROPOSED TAHFEEDH CIRCULAR 2027.pdf`)

---

## 1. Strict Precedence Rule (Zero-Conflict Governance)
Wherever the older printed brochure differs from Principal Luqman Swaleh Ngobi’s signed 2027 Circulars, **the signed 2027 Circular ALWAYS takes precedence**. Legacy brochure values that have been superseded are explicitly logged below so they are NEVER accidentally republished.

---

## 2. Conflicts Resolved (Legacy Brochure Superseded by Signed 2027 Circulars)
| Topic | Legacy Brochure (`DSC_0152`–`0153`, `DSC_0119`) | Signed 2027 Circular (`document(2).pdf` / `Tahfeedh 2027`) | Published Live on Site |
|---|---|---|---|
| **Requirements Cash Buy-Out** | Flat `UGX 100,000` (Day P.1–P.7) / `UGX 200,000` (Boarding) | Itemized **2027 Billed Cash Alternative** by class & entry status: Nursery Day `240k/210k`, Nursery Boarding `331.5k/301.5k`, P.1–P.3 Day `264.5k/214.5k`, P.1–P.3 Boarding `392k/356k`, P.4–P.5 Day `265k/215k`, P.4–P.5 Boarding `429.5k/376.5k`, P.6 Boarding `543k/493k`, P.7 Boarding `568k/518k` | **Signed 2027 Circular schedule** live across `/requirements-and-buy-out`, `FeesCalculator.astro`, and `/school-fees` calculator. |
| **Rice Contribution** | Not listed in old brochure | **5 kg clean rice per term (UGX 22,500)** for **ALL** Day & Boarding learners (`document(2).pdf` Sec. 13) | **Signed 2027 Circular** live on `/requirements-and-buy-out`. |
| **Non-School Wear / Casual Clothes** | Listed `Casual wear`, `2 Black Kanzus`, `2 Black Sharias & 2 Black Veils` | Explicitly prohibited (`document(2).pdf` Sec. 12: *"no learner shall be allowed to bring any non-school wear cloth with effect from next term"*) | **Signed 2027 Circular** rule live on `/requirements-and-buy-out`. |
| **Boarding Bedding Colours** | Boys `Light blue` sheets & mosquito net; Girls `Light pink` | `PROPOSED TAHFEEDH CIRCULAR 2027.pdf`: **Boys `green` bedsheets & `white` mosquito net; Girls `pink` bedsheets & `pink` mosquito net** | **Signed 2027 Tahfeedh Circular** colours live on Tahfeedh tab; legacy blue omitted to avoid conflict. |
| **Contact Phone Numbers** | `0705 316 961`, `0787 779 909 (Bursar)`, `0784 826 033`, `0742 102 920 (HM)` | `+256 705 399 893` (Main Office), `+256 745 527 821` (Headteacher — user confirmed), `+256 788 057 499` (Bursar) | **Signed 2027 Circular** phone numbers only; legacy brochure numbers excluded. |
| **Domain / Email** | `jiddahislamicnurseryandpri@gmail.com` · `www.jiddahislamicschools.com` | Formal institutional domain emails pending launch (`OQ-02`) | Formal preview addresses kept; legacy `.com`/Gmail excluded from public CTAs. |

---

## 3. Confirmed & Non-Conflicting Items Published Safely
1. **Both Fee Calculators (`FeesCalculator.astro` & `/school-fees` in `src/scripts/jiddah.ts`):** Synced to the **exact signed 2027 Circular Cash Alternative** (`UGX 210,000`–`UGX 568,000` by class, Day/Boarding, and New Comer vs Continuing), completely eliminating the old `85k/130k` and `100k/200k` mismatches.
2. **`/requirements-and-buy-out` (`src/data/subpages.json`):**
   - Full signed 2027 Billed Cash Alternative table (`Nursery`–`P.7`), exact signed 2027 annual/termly dues (`Development 50k`, `Medical 30k Boarding`, `Sanitation 15k`, `Dawa 10k`, `Hair 10k Boarding`, `V.D. & School ID 20k/30k`, `Holiday Package 10k`), `5 kg rice` for both Day & Boarding, `Rotatrim` ream frequency, `Nataraj` stationery & file specs, exact 2027 metallic-suitcase personal trunk list, CID zero-outside-snacks & zero-non-school-wear policy, and the non-conflicting **4-Part Reporting Day Gate Clearance Check List** (`Desk A–D`, from `DSC_0120`–`0121`).
3. **`/admissions-portal` (`src/pages/admissions-portal.astro`):**
   - Added non-conflicting fields from the Official Paper Registration Form (`DSC_0118`–`0119`) & `document(2).pdf` Sec. 3/8: **Emergency Contact (other than parents)**, **Existing Sibling(s) at Jiddah**, **Medical/Allergies disclosure prompt**, the **3+1 Required Interview Documents Checklist** (`Birth Certificate`, `Immunization Card` for Nursery, `Transfer Certificate` & `Progress Report Card`), and the **Parent / Guardian Undertaking checkbox**.
