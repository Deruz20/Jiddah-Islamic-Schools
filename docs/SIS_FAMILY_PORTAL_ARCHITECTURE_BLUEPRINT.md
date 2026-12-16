# Jiddah SIS Family Portal & Unified Payment System — Backend Reverse-Engineering & Architecture Blueprint

**Target System:** Jiddah Unified School Management System (SIS) & Family Portal (`School Code: JIS-UG`)  
**Reference Studied:** FACTS Family Portal / RenWeb (`sis.factsmgt.com/family-portal`, `client.renweb.com/pwr/`, `logins2.renweb.com`) & `artifacts/FACTS_ADMISSIONS_SYSTEM_BLUEPRINT.md`  
**Scope:** End-to-end backend data model, authentication architecture, Uganda-first unified payment integration (`SchoolPay`, `MTN MoMo`, `Airtel Money`, Bank), and frontend prototype roadmap.

---

## 1. Reference Architecture Deciphered (FACTS Family Portal Pattern)

Public inspection of the FACTS SIS ecosystem (`sis.factsmgt.com`, `client.renweb.com/pwr/`, and our captured Admissions flow in `artifacts/FACTS_ADMISSIONS_SYSTEM_BLUEPRINT.md`) reveals a clean **multi-tenant household-centric architecture**:

1. **Tenant Resolution (`districtCode` / `School Code`):**
   - Every login request scopes credentials to a school tenant code (`JIS-UG` for Jiddah Islamic Schools), allowing future multi-campus expansion (e.g., future Jiddah Secondary or Branch campuses) on one unified backend without schema rewrites.
2. **Household-First Identity Model (Not Single-Student Logins):**
   - One Parent/Guardian account links to a **Household (`family_id`)** which maps `1:N` to all enrolled siblings (e.g., a Nursery Baby Class pupil, a Primary 5 boarder, and a Full-Time Tahfeedh scholar all visible under ONE parent login with a clean child-switcher!).
3. **Separated Role Surfaces:**
   - **Parent / Guardian Portal:** Grades, Hifdh logs, Attendance, Boarding Welfare, Unified Billing & Payments, Circulars, Forms, Authorized Visitors.
   - **Staff / Teacher Portal:** Daily Attendance Roll-Call, NCDC & Theology Mark Entry, Hifdh Juz Sign-Off, Parent-Teacher Notes, Sick-Bay Logging.
   - **Bursar / Admin Console:** Fee Structure Setup, Auto-Invoicing, Requirements Cash Buy-Out Tracking, SchoolPay / Mobile Money Reconciliation, Stamped PDF Receipt Issuance, Orphans Bursary Ledger.
4. **Deferred Activation Security:**
   - Self-registration validates the parent's email/phone strictly against an **admitted guardian record** in the Admissions table, then issues a time-limited (`6-hour`) signed activation token/OTP before allowing password creation — preventing unauthorized account enumeration.

---

## 2. Core Modules for Jiddah's Unified Family Portal Prototype

| Module | Reference Equivalent | Jiddah Uganda & Islamic Upgrade |
| :--- | :--- | :--- |
| **1. Family Dashboard** | School Home & Announcements | Live Term 1 2027 countdown, unread circulars, child switcher, fee balance summary card, next Visitation Day (`27 Mar 2027`) |
| **2. Academics & Report Cards** | Gradebook & Report Cards | Dual **NCDC Secular** (English, Maths, Science, SST) + **Islamic Theology** (Qur'an, Arabic, Fiqh, Aqeedah, Seerah) term reports, P.6 IPLE & P.7 UNEB PLE mock trackers, signed PDF download |
| **3. Tahfeedh & Hifdh Tracker** | *(Unique to Jiddah)* | Visual 30-Juz progress ring, weekly Sabak (new lines) / Sabqi (recent) / Manzil (revision) scores, Tajweed rating, and 6 Classical Mutuun sign-off checklist |
| **4. Attendance & Boarding Care** | Attendance & Behavior | Day school-van pickup/drop-off check-in, Boarding dormitory roll-call, Matron/Warden wellness notes, Sick-Bay medical log, and **Visitation Day QR Gate Pass** |
| **5. Unified Tuition & Payments** | FACTS Financial / Tuition | Real-time ledger combining **Tuition + Optional Cash Buy-Out + Ramadhan Care (`UGX 50,000`) + Exam Fees**, instant **SchoolPay Code**, **MTN MoMo / Airtel Money** push checkout, Bank slip upload, and automatic stamped PDF receipts |
| **6. Family Profile & Re-Enrollment** | Web Forms & Family Directory | Update emergency contacts, authorized Visitation Day visitors, chronic medical notes, transport zone selection, and one-click next-term re-enrollment |

---

## 3. Recommended Relational Backend Schema (PostgreSQL + Prisma / Drizzle)

```sql
-- 1. Multi-tenant institution & academic term configuration
schools (id, code UNIQUE /* 'JIS-UG' */, name, address, phones_json, created_at)
academic_terms (id, school_id, year, term_number /* 1|2|3 */, boarding_report_date, day_open_date, visitation_date, close_date, is_active)

-- 2. Household, guardian & authentication layer
households (id, school_id, family_code UNIQUE, transport_zone, primary_phone, email)
users (id, school_id, role /* 'PARENT'|'TEACHER'|'BURSAR'|'HEADTEACHER'|'ADMIN' */, email UNIQUE, phone UNIQUE, password_hash, status, last_login_at)
household_guardians (household_id, user_id, relationship, is_financial_responsible, is_authorized_pickup)

-- 3. Learners & wing enrollment
learners (id, school_id, household_id, student_no UNIQUE, schoolpay_code UNIQUE, full_name, gender, dob, wing /* 'NURSERY'|'PRIMARY'|'TAHFEEDH' */, class_level, residency /* 'DAY'|'BOARDING' */, house /* 'JIDDAH'|'BLUE'|'RED'|'ORANGE' */, medical_notes, status)

-- 4. Dual Academic & Hifdh Assessment Engine
assessments (id, learner_id, term_id, track /* 'SECULAR'|'THEOLOGY' */, exam_type /* 'BOT'|'MID'|'EOT'|'MOCK' */, subject_code, score, grade, teacher_comment, recorded_by)
hifdh_logs (id, learner_id, term_id, week_start, current_juz, juz_completed_count, sabak_pages, murajaah_rating, tajweed_rating, mutuun_progress_json, ustadh_id)

-- 5. Attendance, Boarding Welfare & Visitation Gate Pass
attendance_events (id, learner_id, date, session /* 'MORNING'|'VAN_AM'|'VAN_PM'|'DORM_PM' */, status /* 'PRESENT'|'ABSENT'|'LATE'|'SICKBAY' */, note, recorded_by)
welfare_logs (id, learner_id, category /* 'SICKBAY'|'MATRON'|'MENTORING'|'ADAB' */, summary, parent_notified_at, recorded_by)
visitation_passes (id, learner_id, term_id, visitor_name, visitor_nin, qr_token UNIQUE, checked_in_at)

-- 6. Unified Uganda Tuition, Buy-Out & Payment Reconciliation Ledger
fee_structures (id, term_id, class_band, residency, tuition_ugx, buyout_new_ugx, buyout_old_ugx, medical_ugx, ramadhan_ugx, exam_reg_ugx)
student_invoices (id, learner_id, term_id, invoice_no UNIQUE, line_items_json, total_billed_ugx, total_paid_ugx, balance_ugx, bursary_discount_ugx, status /* 'UNPAID'|'PARTIAL'|'CLEARED' */)
payment_transactions (id, invoice_id, provider /* 'SCHOOLPAY'|'MTN_MOMO'|'AIRTEL_MONEY'|'BANK'|'CASH_BURSAR' */, external_ref UNIQUE, amount_ugx, status /* 'PENDING'|'CONFIRMED'|'FAILED'|'REVERSED' */, raw_webhook_json, confirmed_at)
official_receipts (id, transaction_id, receipt_no UNIQUE, issued_by, pdf_url, issued_at)
```

---

## 4. Unified Payment Reconciliation Flow (Uganda-First)

1. **Single Learner Payment Identity:** Every admitted learner is assigned a unique `schoolpay_code` and `invoice_no`.
2. **Multi-Channel Payment Initiation:**
   - **SchoolPay:** Parent pays via `*165*80#` (MTN), `*185*6*2#` (Airtel), or any Ugandan partner bank using `schoolpay_code`. SchoolPay webhook hits `POST /api/v1/webhooks/schoolpay` (verified via HMAC signature).
   - **Direct Mobile Money Push (Optional Phase 2):** Parent taps **"Pay Balance Now"** inside Jiddah Family Portal → enters MTN/Airtel number → receives USSD PIN prompt directly on phone → webhook confirms transaction in `<10s`.
   - **Diaspora Card / Bank Transfer:** Parents in UK/UAE/US pay via Flutterwave/Pesapal or bank wire → Bursar reconciles reference in 1 click.
3. **Immutable Double-Entry Receipting:** On `CONFIRMED`, the backend atomically updates `student_invoices.total_paid_ugx`, recalculates `balance_ugx`, generates a serialized stamped PDF receipt (`JIS-2027-XXXX`), and pushes an SMS/email confirmation to the parent.

---

## 5. Next Phase Prototype Roadmap (When Ready to Build)

1. **Stage P1 — Interactive Frontend Family Portal Prototype (Inside Astro / React Island or Dedicated App):**
   - Authenticated demo workspace (`JIS-UG`) with realistic multi-child household switcher (e.g., a Primary 6 Boarding candidate + Primary 2 Day scholar + Tahfeedh scholar), interactive Report Card viewer, 30-Juz Hifdh tracker, Attendance calendar, and live Unified Fee & SchoolPay Receipt simulator.
2. **Stage P2 — Live Backend API & Database:**
   - PostgreSQL + Prisma/Drizzle backend (Supabase or self-hosted Node/Fastify API), JWT/session auth with RBAC, SchoolPay & Mobile Money webhook listeners, and automated PDF report/receipt generation.
3. **Stage P3 — Bursar & Teacher Consoles:**
   - Fast mobile-first Teacher mark entry & attendance roll-call, plus Bursar reconciliation & 50%-clearance reporting dashboard for Reporting Weekend.
