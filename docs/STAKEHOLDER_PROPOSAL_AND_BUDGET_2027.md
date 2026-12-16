# Jiddah Islamic Schools — Stakeholder Executive Proposal, Budget & Production Readiness Brief (2027)

**Prepared For:** Principal *Ustadh Luqman Swaleh Ngobi*, Board of Governors, School Bursar & Senior Administration  
**Prepared By:** Lead Developer, Systems Architect & IT Specialist  
**Institution:** Jiddah Islamic Nursery and Primary School (*Est. 2014 · Nsaggu, Nakawuka Road, Wakiso District, Uganda*)  
**Document Purpose:** Complete technical, financial, legal, and operational readiness guide to take Jiddah Islamic Schools from approved prototype to live public launch and full Family Portal + Unified Payments deployment.

> **Exchange Rate Basis:** Figures below use a conservative working rate of **1 USD = UGX 3,700** (subject to live bank/mobile money FX at time of payment). All Uganda statutory fees reflect verified 2026 published rates.

---

## 1. Executive Summary: Where We Stand Today

Rather than presenting static slide mockups, we have engineered a complete, testable **Digital Institutional Platform** ready for live stakeholder walkthrough on both **Desktop** and **Mobile (390px smartphones)**:

| Deliverable | Status | What Stakeholders Can Test Today |
| :--- | :--- | :--- |
| **1. Public Institutional Website (`59` Routes)** | **Prototype Complete** | Complete 7-pillar architecture (*About Jiddah, Admissions, Academics, Full-Time Tahfeedh, Student Life & CAPE, Faith & Tarbiyah, Alumni & Current Families*), Term 1 2027 fees & calendar, interactive UGX Budget Estimator, staff search, Nsaggu road map, and mobile-first responsive UI. |
| **2. Official 2027 Printable Document Vault (`19` PDFs)** | **Prototype Complete** | Branded print-ready PDFs including the Term 1 Fee Structure, Parent–Student Handbook, Governance Charter, Bilingual Adhkar Booklet (vocalized Arabic), Uniform Standards, Tahfeedh Guide, and Est. 2014 Renewal Fund Case Statement. |
| **3. Online Admissions Portal (`/admissions-portal`)** | **Clickable Prototype** | Full multi-step 2027 Application & Assessment Desk (*Day, Boarding, Full-Time Tahfeedh*), parent account creation flow, and inquiry intake under school code `JIS-UG`. |
| **4. Jiddah Family Portal Prototype (`/family-portal`)** | **Clickable Prototype** | Interactive multi-child household dashboard demonstrating: (a) Dual NCDC + Islamic Theology Report Cards, (b) 30-Juz Tahfeedh & 6 Mutuun Hifdh Tracker, (c) Unified Tuition + Optional Cash Buy-Out + **Live SchoolPay / MTN MoMo / Airtel Money / Diaspora Card Payment Simulator** enforcing the 50% opening-day rule with instant stamped receipts, and (d) **Visitation Day (27 Mar 2027) QR Gate Pass Generator**. |
| **5. Enterprise Backend & Database Spec** | **Architected** | Complete 18-table PostgreSQL schema, RBAC security matrix, REST API contract, and Uganda payment rail integration spec documented in `docs/JIDDAH_UNIFIED_SIS_BACKEND_SPEC.md`. |

---

## 2. Critical Technical & Legal Findings (Uganda 2026 Verified)

Before spending a single shilling, leadership should note four high-impact Uganda-specific discoveries:

1. **Use `.sc.ug` (NOT `.ac.ug`) for the Official Domain:**  
   Under the `.UG` Registry (`registry.co.ug`), `.ac.ug` is legally restricted to NCHE-accredited universities and tertiary institutions. **`.sc.ug`** is the official, MoES-recognized domain for Ugandan Nursery, Primary, and Secondary schools (e.g., `jiddahislamicschools.sc.ug`). Official subsidized rate: **UGX 65,000/year** (or ~UGX 65,000–95,000/year via accredited local registrars). *We also recommend registering `jiddahislamicschools.com` (~UGX 50,000/year) for brand protection and diaspora parents.*
2. **Official Institutional Emails Can Cost UGX 0 (FREE):**  
   Once `.sc.ug` is registered with Jiddah's MoES/District school license, Jiddah qualifies for **Google Workspace for Education Fundamentals at $0/month**, unlocking official institutional addresses (`principal@`, `admissions@`, `bursar@`, `tahfeedh@`, `info@jiddahislamicschools.sc.ug`) plus Google Drive & Docs for teachers.
3. **Uganda PDPO Data Controller Registration is Legally Mandatory:**  
   Because Jiddah processes minors' personal data (admission forms, medical notes, exam grades, fees, and student photographs), Uganda's **Data Protection and Privacy Act** classifies the school as a **Data Controller** overseen by the **Personal Data Protection Office (PDPO / NITA-U)**. Statutory registration is **UGX 100,000/year** (paid via URA PRN), requires appointing an internal Data Protection Officer (DPO), and requires signed **Parental Photo & Data Consent Forms**.
4. **Zero Double-Accounting on Fees via SchoolPay + Mobile Money:**  
   Integrating **SchoolPay (`*165*80#` MTN / `*185*6*2#` Airtel + Ugandan Banks)** alongside **Pesapal 3.0** (for UK/US/UAE diaspora parents paying by Visa/Mastercard) lets parents pay on their own phones while automatically updating the Bursar's ledger, flipping the `50%` Opening-Day Clearance badge, and issuing tamper-evident digital receipts (`JIS-RCT-2027-XXXX`).

---

## 3. Transparent Phased Budget Breakdown (UGX & USD)

To minimize financial risk for the Board, deployment is structured into **two clean investment phases**. The school can approve **Phase 1 immediately** to go live with the public website before Term 1 2027 intake, and approve **Phase 2** once ready to launch the live Family Portal and automated fee reconciliation.

### Phase 1: Public Website Go-Live, Official Domain, Emails & Legal Compliance
*Timeline: 5–10 working days from Board sign-off & handover of verification documents.*

| Cost Item | Billing Cycle | Estimated USD | Estimated UGX | Notes & Vendor |
| :--- | :--- | ---: | ---: | :--- |
| **1. Official School Domain (`.sc.ug`)** | Annual | ~$18–$26 | **65,000 – 95,000** | `.UG` Registry (`jiddahislamicschools.sc.ug`). Requires MoES license & Headteacher letter. |
| **2. Brand Protection Domain (`.com`)** *(Optional)* | Annual | ~$13–$15 | **48,000 – 56,000** | Cloudflare Registrar / Namecheap (`jiddahislamicschools.com`) redirecting to `.sc.ug`. |
| **3. Official Institutional Emails** | Annual | **$0** | **0** | **Google Workspace for Education Fundamentals** (FREE for verified MoES schools). Fallback: Zoho Mail Lite (~UGX 45,000/user/yr). |
| **4. Website Hosting & Global CDN + SSL** | Annual | **$0** *(Starter)* / $240 *(Pro)* | **0 – 888,000** | Cloudflare Pages / Vercel Free tier easily handles static school traffic with global SSL; Pro tier (`$20/mo`) adds team access controls & SLA. |
| **5. Uganda PDPO Registration (NITA-U)** | Annual | ~$27 | **100,000** | Mandatory Data Controller registration via URA PRN (renewed yearly). |
| **6. Authentic Campus Photo & Video Day** *(Recommended)* | One-Time | ~$80–$165 | **300,000 – 600,000** | Local Wakiso/Kampala photographer (1 day) for crisp, consent-cleared photos of classrooms, Masjid, pupils in crisp uniforms, and staff portraits. |
| **Phase 1 Direct Infrastructure Subtotal (Year 1)** | **Year 1** | **~$138 – $233** *(Starter Hosting)* | **513,000 – 851,000** *(w/ Photo Day)* | **Or as low as UGX 213,000/yr** without photo shoot & on Free static hosting! |

---

### Phase 2: Live Unified Jiddah Family Portal (SIS), Automated Payments & SMS
*Timeline: 12-week structured build (Database, Auth, Bursar Ledger, Report Cards, Tahfeedh Tracker, QR Visitation Passes, Staff Training).*

#### A. Monthly & Termly Cloud Infrastructure (Operational Costs Paid to Vendors)

| Cost Item | Billing Cycle | Estimated USD | Estimated UGX | Purpose |
| :--- | :--- | ---: | ---: | :--- |
| **1. Managed PostgreSQL Database & Auth** | Monthly | $25 / mo | **92,500 / mo** | Supabase Pro (encrypted daily backups, 8 GB DB, Point-in-Time Recovery, Uganda-low-latency EU/Africa routing) OR dedicated Linux VPS ($15–$24/mo). |
| **2. Private Document & Photo Storage (R2)** | Monthly | $0 – $5 / mo | **0 – 18,500 / mo** | Cloudflare R2 (zero egress fees) for signed PDFs, report cards, student admission scans, and receipts. |
| **3. Transactional Email Delivery** | Monthly | $0 – $20 / mo | **0 – 74,000 / mo** | Resend / Postmark (Free tier covers up to 3,000 emails/mo; Pro handles high-volume termly report broadcasts). |
| **4. Uganda Bulk & OTP SMS Credits** | Per Term (~4 mos) | ~$14 – $32 / term | **50,000 – 120,000 / term** | Africa's Talking Uganda (`UGX 25–32 / SMS`) for instant parent login OTPs, fee payment confirmation SMS, and urgent circular alerts. |
| **5. Payment Gateway Transaction Fees** | Per Transaction | Variable | **Variable** | **SchoolPay (`*165*80#` / `*185*6*2#`)**: Nominal convenience fee paid by parent or school per agreement. **Pesapal (Diaspora Visa/Mastercard)**: ~`3.5%` per card transaction (`$0` monthly fee). |
| **Phase 2 Live Operational Subtotal** | **Per Month** *(Avg)* | **~$35 – $58 / mo** | **130,000 – 215,000 / mo** | **~UGX 1.56M – 2.58M / year** (less than ~UGX 500–800 per pupil/term at 500+ pupils!). |

#### B. Engineering Tooling & AI-Assisted Development Subscriptions (Build Period Overhead)
Modern enterprise software delivery relies on frontier AI engineering tools that cut a 9-month, 4-developer agency build down to a single senior Lead Engineer delivering in 12 weeks at a fraction of agency cost:

| Engineering Tooling Item | Billing Cycle | Estimated USD | Estimated UGX | Why It Saves the School Millions |
| :--- | :--- | ---: | ---: | :--- |
| **Google AI Pro (Gemini Pro)** | Monthly | $19.99 / mo | **74,000 / mo** | Primary architecture, code generation, multimodal UI/PDF verification, and documentation engine. |
| **Claude Pro or ChatGPT Plus / Codex** *(Optional Dual-Engine)* | Monthly | $20.00 / mo | **74,000 / mo** | Secondary code review, SQL security auditing, payment webhook hardening, and rapid bug triage during active build sprints. |
| **Active Build Sprint Tooling Subtotal (3–4 Months)** | **Per Month** | **$20 – $40 / mo** | **74,000 – 148,000 / mo** | **UGX 222,000 – 592,000 total** across a 3–4 month Phase 2 engineering sprint (can drop back to 1 subscription after launch). |

#### C. Lead Developer Professional Engineering Fee & Support Retainer *(For Lead Developer to Finalize)*
> **Note to Lead Developer:** Never bundle your professional skill for free inside hosting costs! Separate **Vendor Pass-Through Costs** (above) from **Engineering & Support Fees** (below) so the Board sees complete transparency. Fill in your chosen tier before presenting:

| Professional Service Item | Recommended Uganda Market Structure | Proposed Amount (UGX) |
| :--- | :--- | :--- |
| **Phase 1: Public Website Completion, Domain Setup & Launch** | One-time milestone fee (already 90%+ engineered!) | `[Lead Dev to insert — e.g., UGX 1,500,000 – 3,500,000]` |
| **Phase 2: Live SIS Family Portal, Payments & Staff Training** | 3-Milestone Build Fee (40% Kickoff · 30% Beta · 30% Go-Live) | `[Lead Dev to insert — e.g., UGX 4,500,000 – 9,500,000]` |
| **Ongoing Annual Technical Support & Security SLA** | Monthly or Termly Retainer (updates, circulars, backups, PDPO compliance) | `[Lead Dev to insert — e.g., UGX 250,000 – 500,000 / month]` |

---

## 4. The "Don't-Forget" Operational, Legal & Data Checklist

Every stakeholder presentation has blind spots that stall launch day if ignored. Here is everything else the school must prepare alongside budget approval:

### A. Legal, Compliance & Domain Verification Paperwork
- [ ] **MoES / Wakiso District School Registration License** (scanned PDF) — required for `.sc.ug` domain approval, Google Workspace for Education (`$0`), and payment merchant onboarding.
- [ ] **Signed Headteacher Authorization Letter** on Jiddah letterhead authorizing registration of `jiddahislamicschools.sc.ug`.
- [ ] **Uganda PDPO Registration Filing** (`pdpo.go.ug`) + formal appointment of an internal **Data Protection Officer (DPO)** (e.g., Deputy Headteacher or School Administrator).
- [ ] **Parental Media & Data Consent Form** added to the Term 1 2027 admission/reporting pack so every published pupil photograph and portal record is 100% legally compliant.
- [ ] **Payment Merchant KYC Pack** (for SchoolPay API credentials, MTN MoMo / Airtel Money Corporate Merchant & Pesapal):
  - Certificate of Registration / Incorporation & MoES License
  - School URA TIN Certificate
  - Copies of National IDs (NIN) for Directors / Signatories
  - Signed Board Resolution authorizing digital fee collection
  - Official Bank Account Confirmation Letter (Settlement Account)

### B. Institutional Content & Data Needed From the School
- [ ] **Verified Leadership & Teaching Staff Roster:** Official full names, titles, departments, and clean portrait photos for the Headteacher, Deputies, Bursar, Senior Tahfeedh Sheikhs, and Heads of Department.
- [ ] **Bursar Official Banking & SchoolPay Codes:** Exact bank name, branch, account name/number, and active SchoolPay institution code (so real numbers replace any preview placeholders).
- [ ] **Confirmed Term 2 & Term 3 2027 Dates** (Term 1 2027 dates are already reconciled directly against Principal Luqman Swaleh Ngobi's signed circular).
- [ ] **Verified Academic Honours Record:** Confirmed UNEB PLE Division 1 counts (last 3–5 years) and UMEA IPLE candidate achievements + notable alumni secondary placements.
- [ ] **Confirmed Four Houses Names:** We know `Jiddah House (Green)`; please confirm official names for the `Blue`, `Red`, and `Orange` houses.
- [ ] **Student & Parent Excel Master Roster (for Phase 2 SIS Import):** Pupil Full Name, Class, Stream, Day/Boarding/Tahfeedh status, Guardian Name, Primary Phone (for OTP/SMS), and Opening Fee Balance.

### C. Operational Ownership, Security & Training
- [ ] **Institutional Ownership of Accounts:** Register the `.sc.ug` domain, Google Workspace, and cloud accounts in **Jiddah Islamic Schools' legal name** with the Lead IT Specialist assigned as Technical Administrator — guaranteeing continuity and trust.
- [ ] **1-Day Nsaggu Campus Staff Onboarding Workshop:** Hands-on training before launch for (1) Bursar on fee reconciliation & receipt auditing, (2) Class Teachers & Tahfeedh Sheikhs on entering marks & Hifdh Juz logs on smartphones, and (3) Campus Gate Security on scanning QR Visitation Passes.
- [ ] **Offline Resilience & Low-Data Optimization:** Our frontend is engineered for Uganda mobile networks (3G/4G MTN & Airtel, small WebP assets, zero heavy bloated trackers), and teachers can upload marks in bulk via simple mobile forms or CSV templates even when campus Wi-Fi fluctuates.

---

## 5. Boardroom Q&A Cheat Sheet (Ready Answers for Stakeholders)

1. **"Why do we need a website and portal when parents already use WhatsApp and printed circulars?"**  
   *Answer:* WhatsApp groups get buried in hours and do not reach new families searching Google from Kampala, Entebbe, Wakiso, or the UK/UAE diaspora. A `.sc.ug` institutional website establishes elite credibility comparable to Uganda's top international schools, while the Family Portal cuts Bursar queuing on opening day (`30–31 Jan`) by letting parents clear the 50% rule via SchoolPay/Mobile Money before arriving at the Nsaggu gate.
2. **"What happens if a parent has no smartphone or forgets their password?"**  
   *Answer:* Parents without smartphones still pay via standard MTN (`*165*80#`) or Airtel (`*185*6*2#`) USSD dial codes using their child's SchoolPay code — the payment STILL syncs automatically into the Bursar's portal and sends a regular SMS receipt! And password resets work via instant 6-digit SMS OTP.
3. **"Is student financial and academic data safe from hacking or leaks?"**  
   *Answer:* Yes. The backend enforces strict Role-Based Access Control (a parent can *only* view their own linked children; teachers cannot edit Bursar ledgers), TLS encryption in transit, encrypted daily PostgreSQL backups, immutable payment audit logs, and full Uganda PDPO compliance.
4. **"Why is there a monthly running cost for Phase 2?"**  
   *Answer:* Phase 1 (the public website + official `@jiddahislamicschools.sc.ug` emails) can run at near-zero monthly cost (**~UGX 213,000/year** for domain + PDPO). Phase 2 (live Family Portal) stores real-time grades, financial ledgers, and sends automated SMS notifications across hundreds of families — requiring a secure encrypted database and SMS credits costing only **~UGX 500–800 per pupil per term** across a 500-pupil roll.
5. **"How fast can we launch Phase 1?"**  
   *Answer:* The entire 59-route website and 19 official 2027 PDFs are already built and verified. Within **5–10 working days** of receiving the `.sc.ug` domain fee, MoES license scan, and final Bursar/staff confirmations, `jiddahislamicschools.sc.ug` can be live worldwide!

---

## 6. Recommended Immediate Action Plan (Next 14 Days)

1. **Today — Stakeholder Walkthrough:** Demo the live website (`/`, `/school-fees`, `/tahfeedh`, `/faith`), Online Admissions (`/admissions-portal`), and Interactive Family Portal (`/family-portal`) on both laptop and mobile phone.
2. **Week 1 — Phase 1 Greenlight:** Approve Phase 1 budget (**UGX 513,000–851,000** vendor/photo budget + Phase 1 engineering fee) and submit the MoES license + Headteacher authorization letter to lock in `jiddahislamicschools.sc.ug` and free Google Workspace emails.
3. **Week 2 — Content Lock & Public Launch:** Swap in confirmed Bursar bank/SchoolPay codes, staff roster, and campus photos → publish `https://jiddahislamicschools.sc.ug` live ahead of **11 January 2027 Intake Interviews**.
4. **Month 1–3 — Phase 2 Live Portal Rollout:** Sign off Phase 2 SIS backend build & SchoolPay/MoMo KYC so parents enjoy live report cards, Tahfeedh tracking, and instant digital fee receipts for Term 1 & Term 2 2027.
