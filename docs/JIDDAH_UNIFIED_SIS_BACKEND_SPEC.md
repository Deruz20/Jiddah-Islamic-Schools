# Jiddah Unified SIS, Family Portal & Payment Engine — Reverse-Engineering & Backend Specification

**Institution:** Jiddah Islamic Nursery and Primary School (Est. 2014 · `School Code: JIS-UG`)  
**Evidence Sources:**
1. Direct live HTTP/OIDC trace of `sis.factsmgt.com/family-portal`, `bfchs-mi.client.renweb.com/pwr/`, and `logins2.renweb.com/logins/ParentsWeb-Login.aspx` (Dec 2026).
2. Full visual & field-level teardown of 37 sequential FACTS Admissions & Identity screenshots (`artifacts/FACTS_ADMISSIONS_SYSTEM_BLUEPRINT.md`).
3. Signed `Jiddah_Term1_2027_Parent_Circular.pdf` & `Jiddah_Tahfeedh_Circular_2027.pdf` institutional financial & academic rules.
4. Live Uganda payment rail research: **SchoolPay Uganda** (`schoolpay.co.ug`), **MTN MoMo Open API Uganda**, **Airtel Money Uganda Open API**, and **Pesapal API 3.0**.

---

## 1. Reverse-Engineering Findings: FACTS SIS Architecture vs. Jiddah's Clean Rebuild

### 1.1 Observed Live FACTS Backend Topology
Live trace of Bishop Foley's portal entry points exposed a **4-layer legacy-plus-modern stack**:
1. **Legacy Client Tier (`*.client.factsmgt.com/pwr/` & `/oa/`):** ColdFusion (`CFID`/`CFTOKEN`, `.cfm` endpoints like `app_edit.cfm`, `index.cfm`) hosted behind Azure Application Gateway (`ApplicationGatewayAffinity`).
2. **Modern OIDC Gateway (`sis.factsmgt.com/accounts/`):** ASP.NET Core Identity / OpenID Connect (`/accounts/connect/authorize`, `.AspNetCore.OpenIdConnect.Nonce`, `.AspNetCore.Correlation`, `__RequestVerificationToken`, cross-subdomain `facts-sis-district=bfchs-mi` cookie).
3. **Federated Identity Provider (`login.nelnet.net`):** Separate SSO domain handling WebAuthn Passkeys, TOTP/Email MFA, 12-character complexity rules, 2 security questions, and 30-day invite tokens.
4. **Decoupled Billing & External Integrations:** Tuition Management, Lunch (`MealMagic`), Transcripts (`Parchment`), and Placement Exams (`stsusers.com`) live on separate third-party platforms — causing multi-hop redirects and fragmented UX.

### 1.2 What Jiddah Keeps vs. What Jiddah Eliminates
| Dimension | Keep & Elevate (Strengths) | Eliminate (Legacy Technical Debt) |
| :--- | :--- | :--- |
| **Tenant & Identity** | `School Code (JIS-UG)` scoping, Household-first `1:N` sibling model, Passkeys/OTP MFA, 6-hour deferred parent account activation | 5-hop cross-domain redirects (`renweb` → `factsmgt` → `nelnet`), ColdFusion session cookies |
| **Admissions Engine** | Stateful 13-step draft wizard with partial saves, `!`/`✔` section badges, automated referral emails, Review PDF audit, post-submit doc lock | Separate unlinked admissions DB — Jiddah promotes `ACCEPTED` applicant → active `Learner` + `SchoolPay Code` in 1 click |
| **Financial & Payments** | Transparent termly ledger, instalment tracking, automated digital receipts | US credit-card-only silos — Jiddah unifies **SchoolPay + MTN MoMo + Airtel Money + Bank + Diaspora Card (Pesapal)** in ONE ledger |
| **Islamic & Ugandan Academics** | Real-time gradebook, attendance, web forms, announcements | Generic secular-only gradebook — Jiddah adds native **Dual NCDC + Theology Reports**, **30-Juz Tahfeedh & 6 Mutuun Tracker**, **50% Reporting Clearance Gate**, and **Visitation Day QR Passes** |

---

## 2. Recommended Production Stack (Uganda Mobile & Low-Bandwidth First)

- **Backend API:** **Node.js 22+ / TypeScript** with **Fastify** (or **Hono**) + **Zod** schema validation (shares exact Zod schemas between frontend forms and backend endpoints!).
- **Database:** **PostgreSQL 16** (managed via Supabase, Neon, or self-hosted VPS) + **Drizzle ORM** or **Prisma** with strict foreign keys and row-level audit trails.
- **Auth & Sessions:** `Argon2id` password hashing + `HttpOnly; Secure; SameSite=Lax` opaque session cookies (Redis-backed) + **SMS/WhatsApp/Email OTP** & optional **WebAuthn Passkeys** (crucial for Ugandan parents who prefer phone-number + OTP login over long emails!).
- **Background Jobs & Notifications:** **BullMQ + Redis** for reliable retries on SchoolPay/MoMo webhooks, SMS alerts (Africa's Talking Uganda), email dispatches, and PDF generation.
- **File & Document Storage:** **Cloudflare R2** or **AWS S3** (private buckets with short-lived pre-signed URLs for birth certificates, NIRA orphan vetting docs, medical forms, and signed report cards).
- **PDF Engine:** **Playwright / PDFKit** server worker generating tamper-evident serialized PDFs (`Official Fee Receipt`, `Dual NCDC & Theology Report Card`, `Tahfeedh Hifdh Certificate`, `Visitation QR Pass`).

---

## 3. Complete 18-Table Relational Database Schema (PostgreSQL)

### A. Institution, Auth & Multi-Child Household Layer
1. **`schools`**: `id`, `code` (`'JIS-UG'` UNIQUE), `name`, `founding_year` (`2014`), `address`, `phones_json`, `schoolpay_merchant_code`, `created_at`
2. **`academic_terms`**: `id`, `school_id`, `year` (`2027`), `term_number` (`1|2|3`), `interviews_open_date`, `boarding_report_date`, `day_open_date`, `ramadhan_start_date`, `visitation_date`, `close_date`, `is_active`
3. **`users`**: `id`, `school_id`, `role` (`PARENT|TEACHER|USTADH|MATRON|BURSAR|HEADTEACHER|ADMIN`), `email`, `phone_e164` (`+256...`), `password_hash`, `mfa_method`, `passkey_json`, `status`, `verified_at`, `last_login_at`
4. **`households`**: `id`, `school_id`, `family_code` UNIQUE, `primary_residence_json`, `secondary_residence_json`, `transport_zone`, `created_at`
5. **`household_guardians`**: `id`, `household_id`, `user_id`, `full_name`, `relationship`, `is_primary_contact`, `has_custodial_rights`, `has_financial_responsibility`, `is_authorized_pickup`, `nin_or_passport_ref`

### B. Stateful Admissions Pipeline (Unified with Enrolled SIS!)
6. **`admissions_applications`**: `id`, `school_id`, `household_id`, `applicant_ref` (`JIS-2027-XXXX`), `target_term_id`, `wing` (`NURSERY|PRIMARY|TAHFEEDH`), `target_class`, `residency` (`DAY|BOARDING`), `learner_seed_json`, `status` (`OPEN|SUBMITTED|ASSESSED|ACCEPTED|ENROLLED|DECLINED`), `interview_fee_paid`, `admission_form_fee_paid`, `submitted_at`, `promoted_learner_id`
7. **`application_sections`**: `id`, `application_id`, `section_key`, `payload_jsonb`, `is_valid`, `missing_fields_array`, `updated_at` *(Powers partial saves + live `!`/`✔` sidebar badges from the 13-step blueprint!)*
8. **`application_documents`**: `id`, `application_id`, `doc_type` (`BIRTH_CERT|IMMUNIZATION|PREVIOUS_REPORT|NIRA_ORPHAN_PACK|MEDICAL_FORM|TRANSFER_LETTER`), `storage_key`, `filename`, `verified_by`, `locked_at`

### C. Enrolled Learners, Dual Academics & Full-Time Tahfeedh
9. **`learners`**: `id`, `school_id`, `household_id`, `student_no` UNIQUE, `schoolpay_code` UNIQUE, `full_name`, `gender`, `dob`, `wing`, `class_level`, `stream`, `residency`, `house` (`JIDDAH|BLUE|RED|ORANGE`), `is_orphan_bursary`, `bursary_tier`, `medical_alert_json`, `status` (`ACTIVE|GRADUATED|TRANSFERRED`)
10. **`assessments`**: `id`, `learner_id`, `term_id`, `track` (`NCDC_SECULAR|ISLAMIC_THEOLOGY`), `exam_type` (`BOT|MID|EOT|MOCK_PLE|MOCK_IPLE`), `subject_code`, `score_num`, `grade_code` (`D1..F9`), `teacher_comment`, `recorded_by`, `published_at`
11. **`term_reports`**: `id`, `learner_id`, `term_id`, `secular_aggregate`, `secular_division`, `theology_aggregate`, `theology_division`, `class_teacher_remark`, `headteacher_remark`, `conduct_rating`, `pdf_storage_key`, `released_at`
12. **`tahfeedh_hifdh_logs`**: `id`, `learner_id`, `term_id`, `week_start`, `current_juz` (`1..30`), `juz_completed_count`, `sabak_lines`, `sabqi_rating`, `manzil_rating`, `tajweed_rating`, `mutuun_progress_json` (`Tuhfat al-Atfal`, `Al-Jazariyyah`, `Usool ath-Thalaathah`, `Al-Qawaid al-Arba`, `Kitab at-Tawheed`, `Al-Arbaeen an-Nawawiyyah`), `ustadh_id`

### D. Attendance, Boarding Care, Sick Bay & Visitation Gate Passes
13. **`attendance_events`**: `id`, `learner_id`, `event_date`, `session` (`CLASS_AM|VAN_PICKUP|VAN_DROP|DORM_NIGHT|MASJID_SUBHI`), `status` (`PRESENT|ABSENT|LATE|SICKBAY|EXCUSED`), `note`, `recorded_by`
14. **`welfare_and_medical_logs`**: `id`, `learner_id`, `category` (`SICKBAY|MATRON_NOTE|TARBIYAH_COMMENDATION|DISCIPLINE|COUNSELING`), `summary`, `treatment_or_action`, `parent_notified_at`, `recorded_by`
15. **`visitation_gate_passes`**: `id`, `learner_id`, `term_id`, `visitation_date`, `visitor_name`, `visitor_phone`, `visitor_nin`, `qr_token` UNIQUE, `status` (`ISSUED|CHECKED_IN|CHECKED_OUT`), `checked_in_by`, `checked_in_at`

### E. Uganda-First Unified Billing, Cash Buy-Out & Multi-Rail Payments
16. **`fee_schedules`**: `id`, `term_id`, `class_band` (`NURSERY|P1_P3|P4_P5|P6|P7|TAHFEEDH`), `residency`, `tuition_ugx`, `buyout_new_ugx`, `buyout_old_ugx`, `uniform_ugx`, `medical_ugx` (`30000`), `ramadhan_ugx` (`50000`), `exam_reg_ugx` (`100000`/`150000`), `other_fees_json`
17. **`student_invoices`**: `id`, `learner_id`, `term_id`, `invoice_no` UNIQUE, `tangible_buyout_opted` (`boolean`), `line_items_jsonb`, `gross_billed_ugx`, `bursary_credit_ugx`, `net_payable_ugx`, `total_paid_ugx`, `balance_ugx`, `clearance_pct` (`GENERATED`), `is_reporting_cleared` (`clearance_pct >= 50` per Term 1 Circular!), `status` (`UNPAID|PARTIAL|CLEARED|OVERPAID`)
18. **`payment_transactions`**: `id`, `invoice_id`, `learner_id`, `provider` (`SCHOOLPAY|MTN_MOMO|AIRTEL_MONEY|PESAPAL_CARD|BANK_SLIP|CASH_BURSAR`), `external_ref` UNIQUE, `idempotency_key` UNIQUE, `payer_msisdn`, `amount_ugx`, `currency` (`UGX`), `status` (`PENDING|CONFIRMED|FAILED|REVERSED`), `webhook_payload_jsonb`, `receipt_no` UNIQUE, `receipt_pdf_key`, `confirmed_at`

---

## 4. Uganda Payment Rail Integration Contracts

### 4.1 SchoolPay Uganda (Primary Local Rail)
- **Parent Experience:** Parent dials `*165*80#` (MTN) or `*185*6*2#` (Airtel) or visits partner bank using learner's 10-digit `schoolpay_code`.
- **Inbound Webhook (`POST /api/v1/webhooks/schoolpay`):**
  - Verifies signature/shared secret + checks `external_ref` uniqueness for strict idempotency.
  - Credits `student_invoices` inside a PostgreSQL `SERIALIZABLE` transaction, recalculates `clearance_pct` (`>= 50%` unlocks Reporting Clearance badge!), generates `receipt_no`, and enqueues SMS receipt to parent.
- **Nightly Reconciliation Cron (`02:00 EAT`):** Calls SchoolPay Transaction Sync API using server-side `MD5(schoolCode + transactionDate + secretPassword)` to catch any dropped webhook notifications automatically.

### 4.2 Direct MTN MoMo & Airtel Money Push ("Pay Balance Now" Inside Portal)
- **Endpoint (`POST /api/v1/finance/payments/initiate`):**
  - Accepts `{ invoiceId, provider: "MTN_MOMO" | "AIRTEL_MONEY", msisdn: "2567XXXXXXXX", amountUgx }` + `Idempotency-Key` header.
  - Inserts `PENDING` row in `payment_transactions`.
  - **MTN MoMo:** Obtains Bearer token (`POST /collection/token/`) → dispatches `POST /collection/v1_0/requesttopay` with `X-Reference-Id: uuid` → parent enters MoMo PIN on handset → callback hits `POST /api/v1/webhooks/mtn-momo` (plus 15s status poller fallback for up to 2 minutes).
  - **Airtel Money:** Obtains OAuth2 token (`https://openapi.airtel.africa/auth/oauth2/token`) → triggers USSD push collection → callback hits `POST /api/v1/webhooks/airtel-money`.

### 4.3 Pesapal API 3.0 (UK / UAE / US Diaspora Card & Multi-Rail Checkout)
- **Endpoint (`POST /api/v1/finance/payments/pesapal-checkout`):**
  - Submits `SubmitOrderRequest` with `invoice_no`, `UGX` (or USD equivalent), and registered IPN URL (`POST /api/v1/webhooks/pesapal`).
  - Redirects diaspora parent cleanly to Visa/Mastercard 3DS checkout → IPN triggers `GetTransactionStatus` verification → confirms invoice + emails stamped PDF receipt immediately.

---

## 5. REST API Surface & RBAC Permission Matrix

### Core Endpoints (`/api/v1/...`)
- **Auth:** `POST /auth/activate/request`, `POST /auth/activate/complete`, `POST /auth/login`, `POST /auth/otp/verify`, `POST /auth/logout`, `GET /auth/me`
- **Family Portal (Scoped Strictly to `household_id`):**
  - `GET /family/dashboard` *(all linked learners, unread notices, combined balance, next Visitation date)*
  - `GET /family/learners/:id/academics?termId=...` *(NCDC + Theology grades, PLE/IPLE mocks, report PDF)*
  - `GET /family/learners/:id/tahfeedh` *(30-Juz progress, weekly Sabak/Sabqi/Manzil, 6 Mutuun)*
  - `GET /family/learners/:id/attendance-welfare` *(roll-call, bus check-ins, sick-bay & matron notes)*
  - `GET /family/learners/:id/invoices` + `GET /family/receipts/:receiptNo/pdf`
  - `POST /family/learners/:id/visitation-pass` *(generates Visitation Day QR Gate Pass)*
- **Staff / Teacher / Ustadh:**
  - `POST /staff/attendance/batch`, `POST /staff/assessments/batch`, `POST /staff/tahfeedh/log`, `POST /staff/welfare/log`
- **Bursar & Administration:**
  - `POST /bursar/invoices/generate-term`, `POST /bursar/payments/manual-receipt`, `GET /bursar/reporting-clearance` *(live 50% clearance gate list for Reporting Weekend!)*, `POST /admissions/:id/promote-to-learner`

### Strict Role-Based Access Control (RBAC)
- **`PARENT`:** Read-only on own `household_id` learners' grades/Hifdh/attendance/invoices; Write on payment initiation, Visitation QR pass request, contact updates, and Admissions drafts. **Zero** access to other households or Bursary confidentiality flags of other learners.
- **`TEACHER` / `USTADH`:** Scoped strictly to assigned classes/halqas for attendance, marks, and Hifdh logs. Zero financial ledger access.
- **`MATRON`:** Dormitory roll-call, sick-bay logs, and Visitation Gate Pass scanning.
- **`BURSAR`:** Full invoicing, Cash Buy-Out toggles, manual bank/cash receipts, SchoolPay/MoMo reconciliation, and reporting clearance lists.
- **`HEADTEACHER` / `ADMIN`:** Full institutional oversight, report card release lock, confidential Orphans Bursary approvals, and audit log viewer.

---

## 6. Next Milestone: Interactive Jiddah Family Portal Prototype

Before writing backend infrastructure, we will build an **interactive, clickable Jiddah Family Portal Prototype** (modeled on the best of FACTS Family Portal + Jiddah's Forest Green / Burnt Orange / Gold design system) featuring:
1. **Multi-Child Household Switcher** (e.g., *Bilal — Primary 7 Boarding Candidate*, *Amina — Primary 3 Day Scholar*, *Yusuf — Full-Time Tahfeedh Wing*).
2. **Dual NCDC + Islamic Theology Report Card & Printable View** (including P.7 PLE / P.6 IPLE mock readiness).
3. **30-Juz Tahfeedh & 6 Classical Mutuun Progress Dashboard**.
4. **Attendance, Boarding Welfare & Live Visitation Day (`27 Mar 2027`) QR Gate Pass Generator**.
5. **Unified Tuition & Requirements Buy-Out Ledger** with interactive **SchoolPay Code / MTN MoMo / Airtel Money / Diaspora Card Simulator** that updates the 50% Reporting Clearance gauge and produces an instant printable stamped receipt!
