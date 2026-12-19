import fs from 'node:fs';
import path from 'node:path';

const { chromium } = await import('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const outDir = path.resolve('public/docs');
fs.mkdirSync(outDir, { recursive: true });
const crestSvg = fs.readFileSync(path.resolve('public/brand/jiddah-crest.svg'), 'utf8');
const crestDataUri = 'data:image/svg+xml;base64,' + Buffer.from(crestSvg).toString('base64');

const css = `
  @page { size: A4; margin: 9.5mm 12mm 9.5mm 12mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; color: #15211B; margin: 0; font-size: 8.3pt; line-height: 1.38; }
  .hdr { display: flex; align-items: center; gap: 11px; border-bottom: 3px solid #0F2E20; padding-bottom: 6px; margin-bottom: 8px; }
  .hdr img { width: auto; height: 52px; object-fit: contain; flex-shrink: 0; }
  .hdr h1 { margin: 0; font-size: 12.6pt; color: #0F2E20; letter-spacing: 0.025em; text-transform: uppercase; }
  .hdr .sub { font-family: Arial, sans-serif; font-size: 7.5pt; color: #0B6E3B; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; margin-top: 2px; }
  .hdr .meta { font-family: Arial, sans-serif; font-size: 7.2pt; color: #4A5952; margin-top: 1.5px; }
  .badgeRow { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 6px; }
  .badge { display: inline-block; background: #E57217; color: #fff; font-family: Arial, sans-serif; font-size: 7pt; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; padding: 2.5px 8px; border-radius: 3px; white-space: nowrap; }
  .fxTag { font-family: Arial, sans-serif; font-size: 7.1pt; color: #4A5952; font-weight: 700; white-space: nowrap; }
  h2 { font-family: Arial, sans-serif; font-size: 9.1pt; color: #0F2E20; border-left: 4px solid #E57217; padding-left: 7px; margin: 8px 0 4px; text-transform: uppercase; letter-spacing: 0.03em; }
  p { margin: 0 0 5px; }
  .kpiGrid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 5px 0 8px; font-family: Arial, sans-serif; }
  .kpi { background: #F5F9F6; border: 1px solid #C8D9CE; border-top: 3px solid #0F2E20; border-radius: 4px; padding: 5px 7px; }
  .kpi strong { display: block; font-size: 10.6pt; color: #0F2E20; }
  .kpi span { display: block; font-size: 6.9pt; color: #465B50; margin-top: 1px; line-height: 1.3; }
  table { width: 100%; border-collapse: collapse; margin: 4px 0 7px; font-family: Arial, sans-serif; font-size: 7.45pt; }
  th { background: #0F2E20; color: #fff; text-align: left; padding: 4px 6px; font-weight: 700; }
  td { border: 1px solid #D3DDD7; padding: 3.4px 6px; vertical-align: top; line-height: 1.32; }
  tr:nth-child(even) td { background: #F6FAF7; }
  .totRow td { background: #EAF3EC !important; font-weight: 700; color: #0F2E20; border-top: 1.5px solid #0F2E20; }
  .num { text-align: right; white-space: nowrap; }
  .heroBox { background: #0F2E20; color: #fff; border-radius: 5px; padding: 7.5px 11px; margin: 6px 0 7px; border-left: 4px solid #F2B830; font-family: Arial, sans-serif; }
  .heroBox h3 { margin: 0 0 2.5px; font-size: 8.4pt; color: #F2B830; text-transform: uppercase; letter-spacing: 0.05em; }
  .heroBox p { margin: 0; font-size: 7.45pt; color: #EEF5F0; line-height: 1.36; }
  .twoCol { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 4px; }
  .box { border: 1px solid #D3DDD7; border-radius: 5px; padding: 8px 10px; background: #FCFDFC; }
  .box h4 { margin: 0 0 5px; font-family: Arial, sans-serif; font-size: 8.4pt; color: #0F2E20; text-transform: uppercase; border-bottom: 1px solid #E2EAE5; padding-bottom: 3px; }
  ul { margin: 3px 0 4px 15px; padding: 0; font-family: Arial, sans-serif; font-size: 7.8pt; }
  li { margin-bottom: 3px; }
  .note { background: #FDF6E7; border: 1px solid #E5C17B; border-radius: 4px; padding: 7px 10px; font-family: Arial, sans-serif; font-size: 7.8pt; color: #2D2618; margin-top: 7px; }
  .signGrid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-top: 14px; font-family: Arial, sans-serif; font-size: 7.6pt; }
  .signBox { border-top: 1px solid #62756B; padding-top: 4px; color: #3A4D43; }
  .ftr { margin-top: 10px; padding-top: 6px; border-top: 1px solid #C8D4CC; font-family: Arial, sans-serif; font-size: 7.3pt; color: #5B6761; display: flex; justify-content: space-between; }
  .pageBreak { page-break-before: always; }
`;

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
  <div class="hdr">
    <img src="${crestDataUri}" alt="Jiddah Crest" />
    <div>
      <h1>Digital Platform Proposal, Budget &amp; Readiness Brief (2027)</h1>
      <div class="sub">Jiddah Islamic Nursery &amp; Primary School &middot; Website, Family Portal &amp; Unified Payments</div>
      <div class="meta">Prepared for the Principal, Board of Governors &amp; Bursar &middot; Nsaggu, Nakawuka Road, Wakiso District, Uganda</div>
    </div>
  </div>
  <div class="badgeRow">
    <span class="badge">Executive Stakeholder Brief &middot; Phase 1 Launch &amp; Phase 2 SIS Roadmap</span>
    <span class="fxTag">Working Rate: 1 USD &asymp; UGX 3,700 &middot; Verified 2026 Uganda Rates</span>
  </div>

  <p>This brief summarizes our completed digital platform prototype for <strong>Jiddah Islamic Schools (Est. 2014)</strong> and provides transparent, Uganda-verified cost estimates and legal requirements to launch the public website immediately and deploy the live <strong>Jiddah Family Portal (JIS-UG)</strong> with automated SchoolPay, MTN MoMo, Airtel Money, and Diaspora card reconciliation.</p>

  <div class="kpiGrid">
    <div class="kpi"><strong>59 Routes</strong><span>Complete 7-pillar desktop &amp; mobile public website built</span></div>
    <div class="kpi"><strong>19 PDFs</strong><span>Print-ready 2027 circulars, fees, handbook &amp; bilingual Adhkar</span></div>
    <div class="kpi"><strong>2 Portals</strong><span>Interactive Admissions Online &amp; Family Portal prototypes</span></div>
    <div class="kpi"><strong>18 Tables</strong><span>Full PostgreSQL SIS &amp; Payment Ledger backend blueprint</span></div>
  </div>

  <h2>1. Phase 1 Budget &mdash; Immediate Public Website Launch (5&ndash;10 Working Days)</h2>
  <table>
    <thead><tr><th style="width:36%">Line Item</th><th style="width:15%">Cycle</th><th class="num" style="width:15%">USD</th><th class="num" style="width:18%">UGX</th><th style="width:16%">Notes</th></tr></thead>
    <tbody>
      <tr><td><strong>Official School Domain (<code>.sc.ug</code>)</strong><br/><em>jiddahislamicschools.sc.ug</em></td><td>Annual</td><td class="num">$18 &ndash; $26</td><td class="num">65,000 &ndash; 95,000</td><td>MoES primary school domain (not <code>.ac.ug</code>)</td></tr>
      <tr><td><strong>Brand Protection Domain (<code>.com</code>)</strong> <em>(Opt.)</em></td><td>Annual</td><td class="num">$13 &ndash; $15</td><td class="num">48,000 &ndash; 56,000</td><td>Redirects diaspora traffic to <code>.sc.ug</code></td></tr>
      <tr><td><strong>Official School Emails (Google Workspace)</strong></td><td>Annual</td><td class="num"><strong>$0</strong></td><td class="num"><strong>0 (FREE)</strong></td><td>Google Education Fundamentals (MoES)</td></tr>
      <tr><td><strong>Website Hosting, Global CDN &amp; SSL</strong></td><td>Annual</td><td class="num">$0 &ndash; $240</td><td class="num">0 &ndash; 888,000</td><td>Starter tier $0; Pro SLA $20/mo</td></tr>
      <tr><td><strong>Uganda PDPO Registration (NITA-U)</strong></td><td>Annual</td><td class="num">~$27</td><td class="num">100,000</td><td>Statutory Data Controller fee (URA PRN)</td></tr>
      <tr><td><strong>Campus Photography &amp; Video Day</strong> <em>(Rec.)</em></td><td>One-Time</td><td class="num">$80 &ndash; $165</td><td class="num">300,000 &ndash; 600,000</td><td>Consent-cleared real campus &amp; staff shots</td></tr>
      <tr class="totRow"><td>Phase 1 Vendor Infrastructure Total (Year 1)</td><td>Year 1</td><td class="num">$138 &ndash; $233</td><td class="num">513,000 &ndash; 851,000</td><td><strong>UGX 213k/yr</strong> excl. photo shoot &amp; Pro</td></tr>
    </tbody>
  </table>

  <h2>2. Phase 2 Budget &mdash; Live Family Portal, Unified Payments &amp; SMS (12-Week Build)</h2>
  <table>
    <thead><tr><th style="width:36%">Recurring Cloud &amp; Engineering Item</th><th style="width:15%">Cycle</th><th class="num" style="width:15%">USD</th><th class="num" style="width:18%">UGX</th><th style="width:16%">Role</th></tr></thead>
    <tbody>
      <tr><td><strong>Managed PostgreSQL DB &amp; Auth</strong> (Supabase/VPS)</td><td>Monthly</td><td class="num">$15 &ndash; $25</td><td class="num">55,500 &ndash; 92,500</td><td>Encrypted SIS records &amp; daily backups</td></tr>
      <tr><td><strong>Private Document Storage</strong> (Cloudflare R2)</td><td>Monthly</td><td class="num">$0 &ndash; $5</td><td class="num">0 &ndash; 18,500</td><td>Report cards, receipts &amp; scans</td></tr>
      <tr><td><strong>Transactional Email</strong> (Resend / Postmark)</td><td>Monthly</td><td class="num">$0 &ndash; $20</td><td class="num">0 &ndash; 74,000</td><td>Admissions &amp; fee receipts</td></tr>
      <tr><td><strong>Uganda OTP &amp; Alert SMS</strong> (Africa&rsquo;s Talking)</td><td>Per Term</td><td class="num">$14 &ndash; $32</td><td class="num">50,000 &ndash; 120,000</td><td>UGX 25&ndash;32/SMS (OTPs &amp; receipts)</td></tr>
      <tr><td><strong>Payment Rails</strong> (SchoolPay / MoMo / Pesapal)</td><td>Per Txn</td><td class="num">0% / 3.5%</td><td class="num">Usage-based</td><td>USSD payer-side; Diaspora card ~3.5%</td></tr>
      <tr><td><strong>AI Engineering Tooling</strong> (Gemini Pro + Claude/Codex)</td><td>Build Sprint</td><td class="num">$20 &ndash; $40/mo</td><td class="num">74,000 &ndash; 148,000/mo</td><td>3&ndash;4 mo sprint acceleration (cuts agency cost)</td></tr>
      <tr class="totRow"><td>Phase 2 Live Portal Ops (Post-Launch Avg)</td><td>Monthly</td><td class="num">$35 &ndash; $58/mo</td><td class="num">130,000 &ndash; 215,000/mo</td><td><strong>&lt;UGX 800/pupil/term</strong> at 500 pupils</td></tr>
    </tbody>
  </table>

  <div class="heroBox">
    <h3>Lead Developer Professional Fee &amp; Support Retainer (Separate From Vendor Costs)</h3>
    <p>Vendor costs above are paid directly to registrars, NITA-U, and cloud providers in the school&rsquo;s name. Lead Developer professional fees are proposed separately as: <strong>(a) Phase 1 Launch Milestone</strong>, <strong>(b) Phase 2 SIS Backend &amp; Staff Training (40% / 30% / 30%)</strong>, and <strong>(c) Optional Monthly Maintenance &amp; Security SLA</strong>. Final figures to be agreed with the Board Finance Subcommittee.</p>
  </div>

  <div class="ftr"><span>Jiddah Islamic Schools &middot; Stakeholder Proposal &amp; Budget Brief (Page 1 of 2)</span><span>Prepared for Board of Governors &middot; 2027</span></div>

  <div class="pageBreak"></div>

  <div class="hdr">
    <img src="${crestDataUri}" alt="Jiddah Crest" />
    <div>
      <h1>Compliance, Handover Checklist &amp; Launch Roadmap</h1>
      <div class="sub">Legal Verification, Institutional Data Requirements &amp; Governance Safeguards</div>
      <div class="meta">Jiddah Islamic Nursery &amp; Primary School &middot; School Code: JIS-UG &middot; Nsaggu, Nakawuka Road</div>
    </div>
  </div>

  <h2>3. Critical Legal, KYC &amp; Institutional Handover Checklist</h2>
  <div class="twoCol">
    <div class="box">
      <h4>A. Legal, Domain &amp; Payment KYC Pack</h4>
      <ul>
        <li><strong>MoES / Wakiso School License:</strong> Required for <code>.sc.ug</code> domain, free Google Workspace for Education, and SchoolPay onboarding.</li>
        <li><strong>Headteacher Authorization Letter:</strong> Signed on official Jiddah letterhead approving <code>jiddahislamicschools.sc.ug</code>.</li>
        <li><strong>PDPO Registration (NITA-U):</strong> Annual Data Controller filing (UGX 100,000) + appointing an internal Data Protection Officer (DPO).</li>
        <li><strong>Parental Photo &amp; Data Consent Form:</strong> Added to Term 1 reporting pack before publishing identifiable student photos online.</li>
        <li><strong>SchoolPay / MoMo / Pesapal KYC:</strong> School Registration Cert, URA TIN, Directors&rsquo; NINs, Board Resolution, and School Bank Settlement Letter.</li>
      </ul>
    </div>
    <div class="box">
      <h4>B. Real School Content &amp; Data to Confirm</h4>
      <ul>
        <li><strong>Bursar Payment Coordinates:</strong> Final Bank Name, Account Number, and SchoolPay Institution Code to replace preview labels.</li>
        <li><strong>Verified Staff &amp; Leadership Roster:</strong> Full names, roles, and clean portraits for Headteacher, Deputies, Bursar, and Tahfeedh Sheikhs.</li>
        <li><strong>Academic &amp; House Confirmations:</strong> Verified PLE Division 1 counts (last 3&ndash;5 yrs) &amp; names of Blue, Red, and Orange Houses (Green = Jiddah House).</li>
        <li><strong>Term 2 &amp; Term 3 2027 Dates:</strong> Term 1 2027 dates are already reconciled with Principal Luqman Swaleh Ngobi&rsquo;s circular.</li>
        <li><strong>Student Master Excel (Phase 2):</strong> Pupil Name, Class, Day/Boarding/Tahfeedh status, Guardian Phone (for SMS OTP), and Opening Balance.</li>
      </ul>
    </div>
  </div>

  <h2>4. Security, Ownership &amp; Uganda Low-Bandwidth Guarantees</h2>
  <div class="twoCol">
    <div class="box">
      <h4>Governance &amp; Data Protection</h4>
      <ul>
        <li><strong>School Owns Everything:</strong> Domain, emails, and database registered under Jiddah Islamic Schools&rsquo; legal name; Lead Developer serves as Technical Admin.</li>
        <li><strong>Strict Role Isolation (RBAC):</strong> Parents see only their linked children; teachers enter marks/Hifdh logs; only Bursar &amp; Principal view financial ledgers.</li>
        <li><strong>Tamper-Evident Receipts:</strong> Every payment generates an immutable audit record and stamped receipt (<code>JIS-RCT-2027-XXXX</code>).</li>
      </ul>
    </div>
    <div class="box">
      <h4>Uganda Real-World Readiness</h4>
      <ul>
        <li><strong>Mobile-First Engineering:</strong> Verified at 390px smartphone viewports with lightweight WebP imagery for MTN/Airtel 3G/4G bundles.</li>
        <li><strong>Non-Smartphone Inclusion:</strong> Parents without smartphones pay via standard USSD (<code>*165*80#</code> / <code>*185*6*2#</code>) and still get automatic ledger sync &amp; SMS receipts!</li>
        <li><strong>1-Day Campus Training:</strong> Hands-on onboarding at Nsaggu for Bursar, Class Teachers, Tahfeedh Sheikhs, Matrons, and Gate Security (QR Pass scanning).</li>
      </ul>
    </div>
  </div>

  <h2>5. Recommended 4-Step Execution Roadmap</h2>
  <table>
    <thead><tr><th style="width:18%">Stage</th><th style="width:20%">Target Window</th><th style="width:40%">Deliverable</th><th style="width:22%">Sign-Off Owner</th></tr></thead>
    <tbody>
      <tr><td><strong>Step 1: Review</strong></td><td>Today</td><td>Stakeholder walkthrough of Public Website + Interactive Family Portal (<code>/family-portal</code>)</td><td>Principal &amp; Board</td></tr>
      <tr><td><strong>Step 2: Phase 1</strong></td><td>Days 1 &ndash; 10</td><td>Register <code>.sc.ug</code>, activate free Google Workspace emails, file PDPO, lock real Bursar/staff data &amp; launch live site</td><td>Board Finance &amp; Lead Dev</td></tr>
      <tr><td><strong>Step 3: KYC &amp; Data</strong></td><td>Weeks 2 &ndash; 4</td><td>Submit SchoolPay / MTN MoMo / Pesapal KYC pack &amp; clean 2027 student roster Excel sheet</td><td>Bursar &amp; Admin</td></tr>
      <tr><td><strong>Step 4: Phase 2</strong></td><td>Weeks 4 &ndash; 16</td><td>Deploy live PostgreSQL Family Portal, automated fee receipts, report cards, Tahfeedh logs &amp; staff training</td><td>Lead Dev &amp; Staff</td></tr>
    </tbody>
  </table>

  <div class="note"><strong>Interactive Prototype Access:</strong> Stakeholders can test the live interactive Family Portal demo (multi-child switching, 50% opening-day clearance simulator, instant stamped receipts, and Visitation Day QR Gate Pass) directly at <strong><code>/family-portal</code></strong> and the Online Admissions Desk at <strong><code>/admissions-portal</code></strong>. Full technical schema available in <code>docs/JIDDAH_UNIFIED_SIS_BACKEND_SPEC.md</code>.</div>

  <div class="signGrid">
    <div class="signBox"><strong>Prepared By (Lead Developer / IT)</strong><br/>Signature &amp; Date: _______________________</div>
    <div class="signBox"><strong>Reviewed By (Headteacher / Principal)</strong><br/>Ustadh Luqman Swaleh Ngobi &middot; Date: ________</div>
    <div class="signBox"><strong>Approved By (Board Finance / Bursar)</strong><br/>Phase 1 / Phase 2 Sign-Off &middot; Date: ________</div>
  </div>

  <div class="ftr"><span>Jiddah Islamic Schools &middot; Stakeholder Proposal &amp; Budget Brief (Page 2 of 2)</span><span>Nsaggu, Nakawuka Road &middot; +256 705 399 893 / +256 745 527 821</span></div>
</body></html>`;

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'networkidle' });
const target = path.join(outDir, 'Jiddah_Stakeholder_Executive_Brief_and_Budget_2027.pdf');
await page.pdf({ path: target, format: 'A4', printBackground: true });
console.log('Generated Jiddah_Stakeholder_Executive_Brief_and_Budget_2027.pdf (' + Math.round(fs.statSync(target).size / 1024) + ' KB)');
await browser.close();
