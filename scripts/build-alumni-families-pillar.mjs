import fs from 'node:fs';
import path from 'node:path';

const dataPath = path.resolve('src/data/subpages.json');
const subpages = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const FAMILY_QUICK_BAR = `<div class="jbFamilyQuickBar">
  <div class="container">
    <div class="jbFamilyQuickInner">
      <div class="jbFamilyQuickTag">Current Families</div>
      <div class="jbFamilyQuickLinks">
        <a href="/parents">Family Hub</a>
        <a href="/circulars">Circulars &amp; PDFs</a>
        <a href="/parent-portal">SIS Portal</a>
        <a href="/calendar">2027 Calendar</a>
        <a href="/uniforms">Uniforms</a>
        <a href="/visitation-day">Visitation Day</a>
        <a href="/parent-teacher-partnership">Parent&ndash;Teacher PTA</a>
      </div>
    </div>
  </div>
</div>`;

const QUICK_MENU = `<div class="contentArea contentAreaSmall _bg-white content-style jbQuickMenuBand">
  <div class="contentAreaWrap">
    <div class="container">
      <h2 class="jbNextHeading" style="text-align: center;">Where will you explore next?</h2>
      <div class="quickMenuHolder jbQuickMenuBar">
        <h5>Quick Menu</h5>
        <div class="qmHolder">
          <div class="mwPageBlock Menu"><div class="blockContents">
            <ul>
              <li class="no-children"><a href="/parents"><span class="Title">Family Hub</span></a></li>
              <li class="no-children"><a href="/alumni"><span class="Title">Graduates &amp; Alumni</span></a></li>
              <li class="no-children"><a href="/circulars"><span class="Title">Circulars &amp; Downloads</span></a></li>
              <li class="no-children"><a href="/uniforms"><span class="Title">Uniform Guidelines</span></a></li>
              <li class="no-children"><a href="/visitation-day"><span class="Title">Visitation &amp; Careers Day</span></a></li>
              <li class="no-children"><a href="/parent-teacher-partnership"><span class="Title">Parent&ndash;Teacher PTA</span></a></li>
              <li class="no-children"><a href="/parent-portal"><span class="Title">SIS Portal</span></a></li>
            </ul>
          </div></div>
        </div>
      </div>
    </div>
  </div>
</div>`;

/* Crisp dual-weight duotone studio icons (56x56) */
const ICON_DOC = `<svg class="jbServiceIcon" viewBox="0 0 56 56" fill="none" aria-hidden="true"><rect x="11" y="7" width="34" height="42" rx="5" fill="#FDF3E2" stroke="#0F2E20" stroke-width="2"/><path d="M19 19h18M19 27h18M19 35h12" stroke="#E57217" stroke-width="2.2" stroke-linecap="round"/><circle cx="38" cy="39" r="7" fill="#0F2E20"/><path d="M35.5 39l1.8 1.8 3.2-3.6" stroke="#F2B830" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const ICON_PORTAL = `<svg class="jbServiceIcon" viewBox="0 0 56 56" fill="none" aria-hidden="true"><rect x="7" y="11" width="42" height="29" rx="5" fill="#EEF6F1" stroke="#0F2E20" stroke-width="2"/><path d="M20 46h16M28 40v6" stroke="#0F2E20" stroke-width="2.2" stroke-linecap="round"/><circle cx="28" cy="23" r="4.5" stroke="#E57217" stroke-width="2"/><path d="M20.5 34c1.4-3.8 4.2-5.5 7.5-5.5s6.1 1.7 7.5 5.5" stroke="#E57217" stroke-width="2" stroke-linecap="round"/></svg>`;
const ICON_CAL = `<svg class="jbServiceIcon" viewBox="0 0 56 56" fill="none" aria-hidden="true"><rect x="8" y="13" width="40" height="34" rx="5" fill="#FDF3E2" stroke="#0F2E20" stroke-width="2"/><path d="M8 23h40M19 8v9M37 8v9" stroke="#0F2E20" stroke-width="2.2" stroke-linecap="round"/><rect x="16" y="29" width="7" height="6" rx="1.5" fill="#E57217"/><rect x="27" y="29" width="7" height="6" rx="1.5" fill="#0F2E20" opacity="0.25"/><rect x="38" y="29" width="5" height="6" rx="1.5" fill="#0F2E20" opacity="0.25"/></svg>`;
const ICON_UNIFORM = `<svg class="jbServiceIcon" viewBox="0 0 56 56" fill="none" aria-hidden="true"><path d="M19 10l9 5 9-5 10 8-5 9-5-3v23H19V24l-5 3-5-9 10-8z" fill="#EEF6F1" stroke="#0F2E20" stroke-width="2" stroke-linejoin="round"/><path d="M28 15v32" stroke="#E57217" stroke-width="2" stroke-dasharray="3 3"/><circle cx="33" cy="24" r="2.5" fill="#E57217"/></svg>`;
const ICON_VISIT = `<svg class="jbServiceIcon" viewBox="0 0 56 56" fill="none" aria-hidden="true"><circle cx="20" cy="21" r="6" fill="#FDF3E2" stroke="#0F2E20" stroke-width="2"/><circle cx="37" cy="22" r="5" fill="#EEF6F1" stroke="#E57217" stroke-width="2"/><path d="M10 43c1.6-7 5.5-10.5 10-10.5s8.4 3.5 10 10.5" stroke="#0F2E20" stroke-width="2.2" stroke-linecap="round"/><path d="M31 43c1.2-5.4 3.8-8 6.8-8 3.2 0 5.8 2.6 7.2 8" stroke="#E57217" stroke-width="2.2" stroke-linecap="round"/></svg>`;
const ICON_PTA = `<svg class="jbServiceIcon" viewBox="0 0 56 56" fill="none" aria-hidden="true"><path d="M28 47s-16-9.6-16-22.5C12 17.6 17.2 13 22.8 13c3.2 0 5.2 1.8 5.2 1.8S30 13 33.2 13C38.8 13 44 17.6 44 24.5 44 37.4 28 47 28 47z" fill="#FDF3E2" stroke="#0F2E20" stroke-width="2" stroke-linejoin="round"/><path d="M22 27.5l4.2 4.2 8-8.4" stroke="#E57217" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/* =========================================================================
   1. /parents — PARENTS & FAMILY HUB
   ========================================================================= */
subpages.parents = {
  mode: 'rich-html',
  title: 'Parents & Family Hub | Jiddah Islamic Schools',
  hasSubfooter: false,
  banner: {
    title: 'Parents & Family Hub',
    description: 'Your central command desk for Term 1 2027 circulars, SIS Portal access, Visitation Day planning, uniform standards, and direct communication with Nsaggu Campus.',
    background: '/images/alumni/parent-teacher-visit.webp',
  },
  sections: [
    FAMILY_QUICK_BAR,
    `<div class="contentArea contentAreaLarge _bg-white content-style" style="padding: 58px 0 42px;">
      <div class="container">
        <div style="text-align:center;max-width:740px;margin:0 auto 40px;">
          <span class="jbKickerLabel" style="color:#B87209;">| ESSENTIAL CURRENT FAMILY SERVICES |</span>
          <h2 style="font-size:clamp(26px,3vw,35px);margin-bottom:10px;">Everything Jiddah Families Need in One Place</h2>
          <p style="font-size:15.5px;color:#3D4B44;margin:0;">Whether your child is a Day learner riding our morning school vans or a residential boarder in our Primary or Tahfeedh wings, every policy, circular, and campus contact sits right here.</p>
        </div>

        <div class="jbServiceGrid6">
          <a href="/circulars" class="jbServiceCard">
            ${ICON_DOC}
            <h4>Official Circulars &amp; PDFs</h4>
            <p>Search and download all 18 official 2027 parent circulars, fee schedules, packing lists, Adhkar booklets, and renewal guides.</p>
            <span class="jbServiceArrow">Open Document Vault &rarr;</span>
          </a>
          <a href="/parent-portal" class="jbServiceCard">
            ${ICON_PORTAL}
            <h4>SIS Family Portal</h4>
            <p>Access termly NCDC &amp; Theology report cards, Hifdh Juz tracking, attendance summaries, and SchoolPay fee reconciliation (Code: JIS-UG).</p>
            <span class="jbServiceArrow">Sign In to Portal &rarr;</span>
          </a>
          <a href="/calendar" class="jbServiceCard">
            ${ICON_CAL}
            <h4>2027 Term 1 Calendar</h4>
            <p>Track Term 1 Opening (30&ndash;31 Jan / 1 Feb 2027), Blessed Ramadhan (8 Feb &ndash; 10 Mar), Visitation &amp; Careers Day (27 Mar), and Closing (30 Apr).</p>
            <span class="jbServiceArrow">View 2027 Calendar &rarr;</span>
          </a>
          <a href="/uniforms" class="jbServiceCard">
            ${ICON_UNIFORM}
            <h4>Uniform &amp; Modesty Guide</h4>
            <p>Explore our burnt-orange &amp; forest-green weekday kit, Four Houses CAPE sportswear, all-green weekend wear, and Campus Store pricing.</p>
            <span class="jbServiceArrow">View Uniform Lookbook &rarr;</span>
          </a>
          <a href="/visitation-day" class="jbServiceCard">
            ${ICON_VISIT}
            <h4>Visitation &amp; Careers Day</h4>
            <p>Prepare smoothly for mid-term Visitation Sunday, 1-on-1 teacher progress reviews, boarding parcel etiquette, and Careers Mentorship Day.</p>
            <span class="jbServiceArrow">Plan Your Visit &rarr;</span>
          </a>
          <a href="/parent-teacher-partnership" class="jbServiceCard">
            ${ICON_PTA}
            <h4>Parent&ndash;Teacher Partnership</h4>
            <p>Read our 2027 Parent&ndash;Teachers Charter, join Class Parent Committees, or volunteer as a guest mentor for young scholars.</p>
            <span class="jbServiceArrow">Join Our PTA &rarr;</span>
          </a>
        </div>
      </div>
    </div>`,

    `<div class="jbFamilyGoldBand" style="padding:46px 0;">
      <div class="container jbFamilyGoldInner">
        <p style="font-size:18px !important;font-weight:700;margin-bottom:8px !important;">Term 1 2027 Key Reporting &amp; Ramadhan Family Milestones</p>
        <p style="font-size:15.5px !important;margin-bottom:22px !important;">Boarders &amp; Tahfeedh report <strong>30&ndash;31 January 2027</strong> &middot; Day classes open <strong>1 February 2027</strong> &middot; Expected Ramadhan <strong>8 Feb &ndash; 10 Mar 2027</strong> (UGX 50,000) &middot; Visitation &amp; Careers Day <strong>27 March 2027</strong> &middot; Term Closes <strong>30 April 2027</strong>.</p>
        <div style="display:flex;flex-wrap:wrap;gap:14px;justify-content:center;">
          <a href="/files/Jiddah_Term1_2027_Parent_Circular.pdf" target="_blank" class="jbWhitePillBtn">DOWNLOAD TERM 1 CIRCULAR (PDF)</a>
          <a href="/school-fees" class="jbWhitePillBtn">OPEN 2027 FEE ESTIMATOR</a>
        </div>
      </div>
    </div>`,

    `<div class="contentArea contentAreaLarge _bg-white content-style" style="padding: 58px 0 24px;">
      <div class="container">
        <div class="twoCol row" style="align-items:center;margin-bottom:46px;">
          <div class="twoColLeft col-lg-5 _mb-20">
            <img src="/images/alumni/parent-teacher-visit.webp" alt="Parents meeting a Jiddah class teacher on the sunlit Nsaggu campus veranda" style="width:100%;border-radius:6px;box-shadow:0 16px 36px rgba(10,34,21,0.14);display:block;" />
          </div>
          <div class="twoColRight col-lg-7">
            <span class="jbKickerLabel" style="color:#B87209;">| DIRECT COMMUNICATION DESKS |</span>
            <h3 style="font-size:clamp(22px,2.4vw,29px);margin-bottom:12px;">Reach the Right Office Immediately</h3>
            <p>We believe parents should never wonder who to call when a question arises about fees, boarding health, school vans, or academic progress. Contact the dedicated desk below Monday&ndash;Saturday (08:00 AM &ndash; 05:00 PM EAT):</p>
            <div style="margin-top:18px;display:flex;flex-wrap:wrap;gap:12px;">
              <a href="/boarding-life" class="jbBoardPill jbBoardPill--solid" style="padding:10px 24px;">BOARDING &amp; ATTENDANCE GUIDE</a>
              <a href="/safety-and-nutrition" class="jbBoardPill jbBoardPill--outline" style="padding:10px 24px;">HALAL MENU &amp; CAMPUS SAFETY</a>
            </div>
          </div>
        </div>

        <div class="jbDeskGrid3">
          <div class="jbDeskCard">
            <span>General Inquiries &amp; Transport</span>
            <h4>Main Reception &amp; Admissions</h4>
            <p>Daily notices, Visitation Day sign-in, school van pickup zones, and campus tour bookings.</p>
            <a href="tel:+256705399893" class="jbDeskPhone">+256 705 399 893 / +256 774 893 168</a>
          </div>
          <div class="jbDeskCard">
            <span>Leadership &amp; Child Welfare</span>
            <h4>Headteacher Direct Line</h4>
            <p>Direct counsel with Ustadh Luqman Swaleh Ngobi on scholar mentorship, discipline, or confidential bursaries.</p>
            <a href="tel:+256745527821" class="jbDeskPhone">+256 745 527 821</a>
          </div>
          <div class="jbDeskCard">
            <span>Tuition, SchoolPay &amp; Buy-Out</span>
            <h4>School Bursar &amp; Accounts</h4>
            <p>Fee structure queries, SchoolPay student codes, instalment plans, and Cash Buy-Out receipts.</p>
            <a href="tel:+256788057499" class="jbDeskPhone">+256 788 057 499</a>
          </div>
        </div>
      </div>
    </div>`,
    QUICK_MENU,
  ],
};

/* =========================================================================
   2. /alumni — GRADUATES & ALUMNI NETWORK
   ========================================================================= */
subpages.alumni = {
  mode: 'rich-html',
  title: 'Graduates & Alumni Network | Jiddah Islamic Schools',
  hasSubfooter: false,
  banner: {
    title: 'Graduates & Alumni Network',
    description: 'Once a Jiddah scholar, always part of our Nsaggu family. Stay connected as you excel across Uganda’s top secondary schools, universities, and Hifdh circles.',
    background: '/images/alumni/graduation-scholars.webp',
  },
  sections: [
    /* Sacred Qur'anic Legacy Band (Directly echoing Jiddah's motto: Strive For Life And Here After) */
    `<div class="jbAyahBand">
      <div class="container jbAyahInner">
        <div class="jbAyahOrnament" aria-hidden="true"><span></span></div>
        <p class="jbAyahArabic jbArabic" lang="ar" dir="rtl">وَابْتَغِ فِيمَا آتَاكَ اللَّهُ الدَّارَ الْآخِرَةَ وَلَا تَنسَ نَصِيبَكَ مِنَ الدُّنْيَا</p>
        <p class="jbAyahTrans">&ldquo;And seek, through that which Allah has given you, the home of the Hereafter; and yet do not forget your share of this world.&rdquo;</p>
        <span class="jbAyahCite">Surah Al-Qasas &middot; 28:77 &mdash; Anchoring &ldquo;Strive For Life And Here After&rdquo;</span>
      </div>
    </div>`,

    /* Alumni Actions Editorial Rows (Exact Reference Alumni Actions Rhythm + Live Registry Form) */
    `<div class="contentArea contentAreaLarge _bg-white content-style" style="padding: 62px 0 36px;">
      <div class="container">
        <div class="jbFaithIntroGrid" style="margin-bottom: 54px;">
          <div class="jbFaithIntroCopy">
            <h3>Striving Beyond Nsaggu</h3>
            <p>From their first letters of Yasarnah and Nursery phonics to sitting both the P.6 IPLE and P.7 UNEB Primary Leaving Examinations, Jiddah graduates carry a rare dual foundation: sharp analytical mastery paired with serene Islamic conviction.</p>
            <p>Our Alumni Network keeps graduates, parents of alumni, and returning Huffadh connected — opening doors for Careers Day mentorship, official transcript support, and lasting community brotherhood.</p>
          </div>
          <div class="jbFaithIntroImg">
            <img src="/images/alumni/graduation-scholars.webp" alt="Proud Jiddah Islamic Schools primary graduates in forest-green gowns and gold stoles on campus" />
          </div>
        </div>

        <hr style="border-color:#E2EAE5;margin:0 0 44px;" />

        <!-- Action Row 1: Update Your Alumni Record (Interactive Registry Form) -->
        <div class="twoCol row" style="margin-bottom: 48px;">
          <div class="twoColLeft col-lg-4 _mb-20">
            <h2 style="font-size:clamp(22px,2.4vw,28px);margin-bottom:10px;">Update Your Alumni Record</h2>
            <p style="font-size:15px;color:#3D4B44;">Graduated from Primary 7 or our Full-Time Tahfeedh wing? Register your current secondary school, university, or profession so we can invite you to Careers Day and Alumni Homecoming.</p>
          </div>
          <div class="twoColRight col-lg-8">
            <div style="background:#FAF8F2;border:1px solid #E5DEC8;border-top:4px solid var(--jb-orange);border-radius:8px;padding:28px 30px;">
              <form class="jbForm" data-orthodox-form="alumni-registry" method="post">
                <div class="mwFormStatus" aria-live="polite"></div>
                <div class="row">
                  <div class="col-md-6" style="margin-bottom:14px;">
                    <label for="al_name">Graduate Full Name <span class="req">*</span></label>
                    <input id="al_name" name="fullName" type="text" placeholder="e.g. Amina Namukasa" required />
                  </div>
                  <div class="col-md-6" style="margin-bottom:14px;">
                    <label for="al_year">Graduation Year (P.7 / Hifdh) <span class="req">*</span></label>
                    <input id="al_year" name="gradYear" type="text" placeholder="e.g. 2024" required />
                  </div>
                  <div class="col-md-6" style="margin-bottom:14px;">
                    <label for="al_track">Jiddah Programme Track <span class="req">*</span></label>
                    <select id="al_track" name="track" required>
                      <option value="P.7 UNEB PLE & P.6 IPLE Graduate">P.7 UNEB PLE &amp; P.6 IPLE Graduate</option>
                      <option value="Full-Time Residential Tahfeedh Hafidh">Full-Time Residential Tahfeedh Hafidh</option>
                      <option value="Dual Primary & Tahfeedh Alumnus">Dual Primary &amp; Tahfeedh Alumnus</option>
                      <option value="Parent of a Jiddah Graduate">Parent of a Jiddah Graduate</option>
                    </select>
                  </div>
                  <div class="col-md-6" style="margin-bottom:14px;">
                    <label for="al_dest">Current Secondary School / University <span class="req">*</span></label>
                    <input id="al_dest" name="destination" type="text" placeholder="e.g. Kibuli S.S. / Makerere University" required />
                  </div>
                  <div class="col-md-6" style="margin-bottom:14px;">
                    <label for="al_email">Email Address <span class="req">*</span></label>
                    <input id="al_email" name="email" type="email" placeholder="graduate@example.com" required />
                  </div>
                  <div class="col-md-6" style="margin-bottom:14px;">
                    <label for="al_phone">Parent / Graduate Phone</label>
                    <input id="al_phone" name="phone" type="tel" placeholder="+256 7XX XXX XXX" />
                  </div>
                  <div class="col-12" style="margin-bottom:16px;">
                    <label for="al_note">Milestone or Mentorship Interest</label>
                    <textarea id="al_note" name="note" rows="3" placeholder="Share a recent academic milestone, or let us know if you would like to speak at Careers Day..."></textarea>
                  </div>
                </div>
                <button type="submit" class="jbBoardPill jbBoardPill--solid" style="padding:11px 28px;border:0;cursor:pointer;">SUBMIT ALUMNI UPDATE</button>
              </form>
            </div>
          </div>
        </div>

        <hr style="border-color:#E2EAE5;margin:0 0 44px;" />

        <!-- Action Row 2: Official Transcripts & Letters -->
        <div class="twoCol row" style="margin-bottom: 44px;">
          <div class="twoColLeft col-lg-4 _mb-20">
            <h2 style="font-size:clamp(22px,2.4vw,28px);margin-bottom:10px;">Request Official Transcripts &amp; Letters</h2>
          </div>
          <div class="twoColRight col-lg-8">
            <p>Need certified copies of your <strong>UNEB PLE Pass Slip verification</strong>, <strong>UMEA P.6 IPLE Certificate letter</strong>, <strong>Tahfeedh Completion / Hifdh Testimonial</strong>, or a sealed Headteacher recommendation letter for secondary school or overseas admission?</p>
            <ul class="jbChevronList" style="margin-top:12px;margin-bottom:18px;">
              <li><strong>Turnaround:</strong> Official stamped letters are prepared by the Academic Registrar within <strong>48 working hours</strong>.</li>
              <li><strong>Collection or Courier:</strong> Pick up in person at Nsaggu Main Reception or request verified digital PDF dispatch directly to your receiving secondary school.</li>
            </ul>
            <a href="/contact-us" class="jbBoardPill jbBoardPill--solid" style="padding:10px 24px;">REQUEST VERIFIED ACADEMIC RECORD</a>
          </div>
        </div>

        <hr style="border-color:#E2EAE5;margin:0 0 44px;" />

        <!-- Action Row 3: Get Involved -->
        <div class="twoCol row">
          <div class="twoColLeft col-lg-4 _mb-20">
            <h2 style="font-size:clamp(22px,2.4vw,28px);margin-bottom:10px;">Get Involved &amp; Give Back</h2>
          </div>
          <div class="twoColRight col-lg-8">
            <p>Older Jiddah scholars and alumni families play a deeply inspiring role in showing our current Nursery and Primary children what disciplined faith and study can achieve:</p>
            <ul class="jbChevronList" style="margin-top:12px;margin-bottom:20px;">
              <li><strong>Volunteer as a Careers Day Mentor:</strong> Visit Nsaggu during Careers Day to share your journey in secondary school, medicine, engineering, law, education, or Islamic scholarship.</li>
              <li><strong>Sponsor an Orphan Scholar or Young Hafidh:</strong> Contribute toward our confidential <a href="/orphans-bursary">Orphans Bursary</a> or <a href="/masjid-endowment">Masjid &amp; Waqf Endowment</a>.</li>
              <li><strong>Join Ramadhan Iftar &amp; Graduation Nights:</strong> Return to campus each Term 1 Ramadhan and Term 3 Graduation to break fast and make Du&rsquo;a with your teachers.</li>
              <li><strong>Spread the Word:</strong> Recommend Jiddah Islamic Schools to Muslim families seeking a warm, high-achieving Day, Boarding, or Tahfeedh community in Wakiso and Kampala.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>`,

    /* 3-Column Secondary Pathways & Voices Band */
    `<div class="contentArea contentAreaLarge _bg-light-grey content-style" style="padding: 58px 0;">
      <div class="container">
        <div style="text-align:center;max-width:740px;margin:0 auto 38px;">
          <span class="jbKickerLabel" style="color:#B87209;">| VOICES &amp; SECONDARY PATHWAYS |</span>
          <h2 style="font-size:clamp(25px,2.8vw,33px);margin-bottom:10px;">Where Jiddah Graduates Strive Next</h2>
          <p style="font-size:15.5px;color:#3D4B44;margin:0;">Our dual NCDC and Theology preparation equips Primary 7 and Tahfeedh graduates to step seamlessly into Uganda’s most respected Islamic and national secondary institutions.</p>
        </div>

        <div class="jbPathwayGrid3">
          <div class="jbPathwayCard">
            <span class="jbPathwayTag">National &amp; Islamic Secondary</span>
            <h4>First-Grade PLE Entry</h4>
            <p>Graduates transition confidently into Uganda’s premier Islamic and national secondary schools — including Kibuli S.S., Kawempe Muslim S.S., Gombe S.S., Nabisunsa Girls, and leading Wakiso academies.</p>
            <p class="jbPathwayQuote">&ldquo;My teachers at Nsaggu trained us to treat Mathematics and Science with the same discipline we brought to Fajr prayer — S.1 felt natural from week one.&rdquo;</p>
          </div>
          <div class="jbPathwayCard">
            <span class="jbPathwayTag">Hifdh &amp; Classical Scholarship</span>
            <h4>Young Huffadh &amp; Thanawi Track</h4>
            <p>Full-Time Tahfeedh alumni who complete the 30 Juz and six classical Mutuun progress either into combined O-Level secondary boarding or advanced Arabic &amp; Islamic Theology institutes with strong Tajweed grounding.</p>
            <p class="jbPathwayQuote">&ldquo;Leading Taraweeh in our family mosque after graduating from Jiddah’s Tahfeedh wing remains the proudest gift I have ever given my parents.&rdquo;</p>
          </div>
          <div class="jbPathwayCard">
            <span class="jbPathwayTag">Character &amp; Leadership</span>
            <h4>Student Prefects &amp; Mentors</h4>
            <p>Secondary school headteachers consistently remark on Jiddah alumni’s calm Adab, punctual prayer habits, tidy grooming, and leadership readiness inside dormitories and student councils.</p>
            <p class="jbPathwayQuote">&ldquo;At Jiddah we learned that true leadership starts with serving younger pupils kindly and keeping our word — habits that stay with us everywhere.&rdquo;</p>
          </div>
        </div>
      </div>
    </div>`,

    /* Centered Alumni & Family Relations Office Card */
    `<div class="contentArea contentAreaLarge _bg-white content-style" style="padding: 54px 0 18px;">
      <div class="container">
        <div class="jbAlumniOfficeCard">
          <span class="jbKickerLabel" style="color:#B87209;">| ALUMNI &amp; FAMILY RELATIONS OFFICE |</span>
          <h3>Stay Close to Your Nsaggu Home</h3>
          <p style="font-size:15px;color:#3A4741;margin-bottom:16px;">For alumni reunions, Careers Day guest invitations, secondary school verification letters, or graduate spotlight submissions, reach our Nsaggu Campus Office directly:</p>
          <p style="font-weight:800;font-size:16px;color:#0F2E20;margin-bottom:18px;">+256 705 399 893 &nbsp;&middot;&nbsp; +256 745 527 821 &nbsp;&middot;&nbsp; info@jiddahislamicschools.ac.ug</p>
          <a href="/visitation-day" class="jbBoardPill jbBoardPill--solid" style="padding:10px 26px;">EXPLORE HOMECOMING &amp; CAREERS DAY</a>
        </div>
      </div>
    </div>`,
    QUICK_MENU,
  ],
};

/* =========================================================================
   3. /circulars — OFFICIAL CIRCULARS & 17-DOCUMENT 2027 VAULT
   ========================================================================= */
const ALL_DOCS = [
  ['circulars', 'Official Circular', 'Term 1 2027 Official Parent Circular', 'Complete Term 1 opening dates (30–31 Jan / 1 Feb 2027), Ramadhan care guidance, Visitation (27 Mar), and fee schedules.', '/files/Jiddah_Term1_2027_Parent_Circular.pdf'],
  ['circulars', 'Daily Schedule', 'Daily Boarding & School Programme (04:00 AM – 10:00 PM)', 'Hour-by-hour residential routine covering Subhi prayer, classes, halal meals, CAPE sports, and prep.', '/files/Jiddah_Daily_School_Programme_2027.pdf'],
  ['tahfeedh', 'Tahfeedh Circular', 'Full-Time Residential Tahfeedh Admissions Circular', 'Official 2027 Hifdh wing entry requirements, UGX 1,476,600 New Comer 22-item schedule, and vetting list.', '/files/Jiddah_Tahfeedh_Circular_2027.pdf'],
  ['admissions', 'Fees & Buy-Out', '2027 Tuition Fee Structure & Optional Cash Buy-Out Schedule', 'Transparent Nursery, Lower Primary, Upper Primary, P.6/P.7 Candidate, and Boarding fee breakdown.', '/docs/Jiddah_2027_Fee_Structure_and_BuyOut_Schedule.pdf'],
  ['admissions', 'Application Pack', '2027 Admissions Application & Document Checklist', 'Step-by-step new pupil registration checklist, interview fee (UGX 20,000), and required birth/transfer records.', '/docs/Jiddah_2027_Admissions_Application_and_Checklist.pdf'],
  ['admissions', 'Boarding Packing', '2027 Boarding Requirements & Packing List', 'Official dormitory bedding, toiletries, name-labelling protocol, and optional Requirements Cash Buy-Out guide.', '/docs/Jiddah_Boarding_Requirements_Packing_List_2027.pdf'],
  ['admissions', 'Bursary Aid', '2027 Orphans Bursary & Confidential Aid Guide', 'Eligibility, confidential Board vetting, and support tiers for bereaved families and orphaned learners.', '/docs/Jiddah_Orphans_Bursary_Application_Guide_2027.pdf'],
  ['academics', 'Curriculum Guide', '2027 NCDC & Islamic Theology Curriculum Prospectus', 'Subject matrix from Baby Class through Primary 7 covering English, Maths, Science, SST, Qur’an, Arabic & Fiqh.', '/docs/Jiddah_2027_Curriculum_and_Subject_Prospectus.pdf'],
  ['academics', 'Candidate Guide', 'P.6 IPLE & P.7 UNEB PLE Candidate Roadmap (2027)', 'Dual national examination timeline, mandatory candidate boarding schedule, mock milestones, and revision strategy.', '/docs/Jiddah_PLE_and_IPLE_Candidate_Roadmap_2027.pdf'],
  ['academics', 'Holiday Camp', '2027 Holiday Qur’an, Reading & Practical Skills Camp Brochure', 'Safe, joyful school-holiday enrichment combining Juz Amma mastery, swimming, coding, and crafts.', '/docs/Jiddah_Holiday_Quran_and_Skills_Camp_Brochure_2027.pdf'],
  ['student-life', 'Official Handbook', '2027 Student & Parent Handbook', 'Campus Honor Code, Adab expectations, boarding care protocols, sick-bay policy, and communication standards.', '/docs/Jiddah_Student_and_Parent_Handbook_2027.pdf'],
  ['student-life', 'Uniform Guide', '2027 Official Uniform & Modesty Standards', 'Boys & Girls weekday orange-and-green kit, Four Houses CAPE sportswear, weekend boarding wear, and store pricing.', '/docs/Jiddah_Uniform_and_Dress_Code_Standards_2027.pdf'],
  ['faith', 'Bilingual Booklet', 'Daily Adhkar & Du’as Pocket Booklet (Vocalized Arabic)', 'Six authentic morning, class, Masjid, dining, and bedtime supplications with Amiri Arabic, transliteration & Hadith.', '/docs/Jiddah_Daily_Adhkar_and_Duas_Booklet_2027.pdf'],
  ['faith', 'Waqf Prospectus', '2027 Masjid, Tahfeedh & Orphans Waqf Endowment Prospectus', 'Sadaqah Jariyah sponsorship channels, transparent receipt accountability, and Ramadhan Iftar hosting.', '/docs/Jiddah_Masjid_and_Waqf_Endowment_2027.pdf'],
  ['faith', 'Est. 2014 Campaign', 'Est. 2014 Campus Renewal Fund & Founders’ Anniversary Case Statement', 'Honouring our 2014 founding year: Circle of 2014 monthly giving (UGX 20,140/mo), renewal pillars, and 2027 Anniversary blueprint.', '/docs/Jiddah_Est_2014_Renewal_Fund_and_Anniversary_Case_2027.pdf'],
  ['governance', 'Family Charter', '2027 Parent–Teacher Partnership Charter (PTA)', 'Termly parent touchpoints, direct school desks, boarding call rules, and our mutual Home–School Covenant.', '/docs/Jiddah_Parent_Teacher_Partnership_Charter_2027.pdf'],
  ['governance', 'Governance', 'Board of Governors Charter & Accountability Framework (2027)', 'Institutional governance subcommittees overseeing Islamic identity, academic standards, finance, and child welfare.', '/docs/Jiddah_Board_of_Governors_Charter_2027.pdf'],
  ['governance', 'Brand Identity', 'Jiddah Visual Brand & Crest Guidelines (2027)', 'Official school crest geometry, forest-green & burnt-orange palette tokens, and institutional typography.', '/docs/Jiddah_Visual_Brand_Guidelines_2027.pdf'],
];

subpages.circulars = {
  mode: 'rich-html',
  title: 'Circulars & Official Downloads | Jiddah Islamic Schools',
  hasSubfooter: false,
  banner: {
    title: 'Circulars & Downloads',
    description: 'Stay informed with Term 1 2027 campus announcements and instant access to all 18 official circulars, fee schedules, handbooks, and Islamic booklets.',
    background: '/images/academics/library-reading.webp',
  },
  sections: [
    FAMILY_QUICK_BAR,
    /* Part 1: Chronological Term 1 2027 Notices (Left-Title / Right-Feed Pattern) */
    `<div class="contentArea contentAreaLarge _bg-white content-style" style="padding: 56px 0 42px;">
      <div class="container">
        <div class="twoCol row">
          <div class="twoColLeft col-lg-4 _mb-20">
            <span class="jbKickerLabel" style="color:#B87209;">| TERM 1 2027 BULLETIN |</span>
            <h2 style="font-size:clamp(25px,2.8vw,34px);margin-bottom:12px;">Campus Announcements</h2>
            <p style="font-size:15px;color:#3D4B44;">Official notices issued by the Office of the Headteacher for Day, Boarding, and Full-Time Tahfeedh families.</p>
          </div>
          <div class="twoColRight col-lg-8">
            <div class="jbNoticeList">
              <div class="jbNoticeItem">
                <span class="jbNoticeDate">Reporting Weekend &middot; 30 &ndash; 31 January 2027</span>
                <h4>Term 1 2027 Boarding &amp; Full-Time Tahfeedh Reporting</h4>
                <p>All continuing and newly admitted residential scholars report to Nsaggu Campus on Saturday 30 or Sunday 31 January 2027 (08:00 AM &ndash; 05:00 PM). Please bring permanent name-labelled bedding, Bursar payment slips (minimum 50% fees cleared), and medical forms.</p>
              </div>
              <div class="jbNoticeItem">
                <span class="jbNoticeDate">Term Opening &middot; Monday, 1 February 2027</span>
                <h4>First Day of Day Classes &amp; Expected Ramadhan Start (8 February 2027)</h4>
                <p>Day school vans begin morning routes at 07:00 AM on Monday 1 February 2027. Expected start of Blessed Ramadhan is <strong>Monday 8 February 2027</strong> (Ramadhan Care contribution: <strong>UGX 50,000</strong>), culminating in Eid al-Fitr on <strong>10 March 2027</strong>.</p>
              </div>
              <div class="jbNoticeItem">
                <span class="jbNoticeDate">Admissions &amp; Bursar Notice &middot; 2027</span>
                <h4>Optional Requirements Cash Buy-Out Available at Bursar Desk</h4>
                <p>To save busy working and diaspora families from shopping for bulky termly items, parents may opt into our transparent Requirements Cash Buy-Out directly with the School Bursar (+256 788 057 499) and receive an instant stamped receipt.</p>
              </div>
              <div class="jbNoticeItem">
                <span class="jbNoticeDate">Candidates Notice &middot; P.6 IPLE &amp; P.7 UNEB PLE</span>
                <h4>Mandatory Candidate Boarding Readiness &amp; Revision Briefings</h4>
                <p>All Primary 6 (UMEA IPLE) and Primary 7 (UNEB PLE) candidates reside on campus to benefit from structured dawn revision, evening Science &amp; Mathematics clinics, and weekly mock evaluations.</p>
              </div>
              <div class="jbNoticeItem">
                <span class="jbNoticeDate">End of Term 1 &middot; Friday, 30 April 2027</span>
                <h4>Term 1 Breaking Off, Signed Report Pickup &amp; Holiday Camp Registration</h4>
                <p>Following End-of-Term Theology (20&ndash;21 Apr) and Secular (22&ndash;23 Apr) examinations, Term 1 officially breaks off on Friday 30 April 2027 with signed report card pickup and Holiday Qur&rsquo;an Camp registration.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`,

    /* Part 2: Live Category-Filtered & Searchable 17-PDF Official Vault */
    `<div class="contentArea contentAreaLarge _bg-light-grey content-style" style="padding: 58px 0;">
      <div class="container" data-jb-doc-vault>
        <div style="text-align:center;max-width:740px;margin:0 auto 30px;">
          <span class="jbKickerLabel" style="color:#B87209;">| COMPLETE OFFICIAL ARCHIVE |</span>
          <h2 style="font-size:clamp(25px,2.8vw,34px);margin-bottom:8px;">2027 Official Documents &amp; PDF Library</h2>
          <p style="font-size:15px;color:#3D4B44;margin:0;">Filter by category or type any keyword (e.g., <em>fees, uniform, tahfeedh, adhkar, handbook</em>) to locate and download any school publication instantly.</p>
        </div>

        <div class="jbDocVaultBar">
          <div class="jbDocVaultTop">
            <input type="search" class="jbDocSearch" data-doc-search placeholder="Search 2027 circulars, fees, uniforms, PLE, Adhkar..." aria-label="Search official school PDFs" />
            <span class="jbLiveFilterCount" data-doc-count>Showing ${ALL_DOCS.length} of ${ALL_DOCS.length} official 2027 documents</span>
          </div>
          <div class="jbDocCats" role="group" aria-label="Filter documents by category">
            <button type="button" class="jbDocCatBtn active" data-doc-cat="all" aria-pressed="true">All Documents (${ALL_DOCS.length})</button>
            <button type="button" class="jbDocCatBtn" data-doc-cat="circulars" aria-pressed="false">Term Circulars</button>
            <button type="button" class="jbDocCatBtn" data-doc-cat="admissions" aria-pressed="false">Admissions &amp; Fees</button>
            <button type="button" class="jbDocCatBtn" data-doc-cat="academics" aria-pressed="false">Academics &amp; PLE</button>
            <button type="button" class="jbDocCatBtn" data-doc-cat="tahfeedh" aria-pressed="false">Tahfeedh</button>
            <button type="button" class="jbDocCatBtn" data-doc-cat="student-life" aria-pressed="false">Student Life &amp; Uniforms</button>
            <button type="button" class="jbDocCatBtn" data-doc-cat="faith" aria-pressed="false">Faith &amp; Waqf</button>
            <button type="button" class="jbDocCatBtn" data-doc-cat="governance" aria-pressed="false">PTA &amp; Governance</button>
          </div>
        </div>

        <div class="jbDocList">
          ${ALL_DOCS.map(([cat, badge, title, desc, href]) => `
            <div class="jbDocRow" data-doc-item="${cat}">
              <div class="jbDocMeta">
                <span class="jbDocBadge">${badge}</span>
                <h5>${title}</h5>
                <p>${desc}</p>
              </div>
              <div class="jbDocActions">
                <a href="${href}" target="_blank" class="jbDocBtnOpen">Open PDF</a>
                <a href="${href}" download class="jbDocBtnDl">Download</a>
              </div>
            </div>
          `).join('')}
        </div>

        <div data-doc-empty hidden style="text-align:center;padding:34px 20px;background:#fff;border:1px solid #DCE5DF;border-radius:6px;">
          <p style="font-weight:700;color:#14221B;margin-bottom:6px;">No matching documents found.</p>
          <p style="font-size:14px;color:#4D5C55;margin:0;">Try clearing your search keyword or selecting <strong>All Documents</strong> above.</p>
        </div>
      </div>
    </div>`,
    QUICK_MENU,
  ],
};

/* =========================================================================
   4. /uniforms — OFFICIAL UNIFORM & MODESTY GUIDELINES
   ========================================================================= */
subpages.uniforms = {
  mode: 'rich-html',
  title: 'Official Uniform & Modesty Guidelines | Jiddah Islamic Schools',
  hasSubfooter: false,
  banner: {
    title: 'Uniform & Modesty Guidelines',
    description: 'Dignified Islamic modesty (Haya), tropical durability, and unmistakable pride — from our burnt-orange & forest-green weekday kit to Four Houses CAPE sportswear.',
    background: '/images/about/about-banner.webp',
  },
  sections: [
    FAMILY_QUICK_BAR,
    /* Interactive 3-Tab Official Uniform & Four Houses Lookbook (Integrated cleanly above Quick Menu!) */
    `<section class="jbSection jbLookbookSection" aria-labelledby="lookbookHeading" style="padding: 58px 0;">
      <div class="container">
        <div class="jbSectionHead">
          <span class="jbEyebrow">Modesty &middot; Durability &middot; Identity</span>
          <h2 id="lookbookHeading">Official Jiddah Uniform &amp; House Lookbook</h2>
          <p>Switch between our three official wardrobe categories below to inspect boys&rsquo; and girls&rsquo; specifications before fitting at our Nsaggu Campus Store.</p>
        </div>

        <div class="jbLookbookShell" data-jb-lookbook>
          <div class="jbLookbookTabs" role="tablist" aria-label="Uniform categories">
            <button type="button" role="tab" class="jbLookTab active" aria-selected="true" aria-controls="lookbook-daily" data-look-tab="0">Daily Class Uniform</button>
            <button type="button" role="tab" class="jbLookTab" aria-selected="false" aria-controls="lookbook-houses" data-look-tab="1">Four Houses CAPE</button>
            <button type="button" role="tab" class="jbLookTab" aria-selected="false" aria-controls="lookbook-weekend" data-look-tab="2">Weekend Boarding &amp; Tahfeedh</button>
          </div>

          <!-- Tab 0: Daily Uniform -->
          <div id="lookbook-daily" role="tabpanel" class="jbLookPanel active" data-look-panel="0">
            <div class="jbLookIntro">
              <span class="jbLookEyebrow">Monday &ndash; Friday &middot; Official Class Identity</span>
              <h3>Signature Burnt-Orange &amp; Forest-Green</h3>
              <p>Engineered for Islamic modesty (Haya), crisp presentation at morning assembly, and breathable comfort throughout Wakiso school days.</p>
            </div>
            <div class="jbLookGrid">
              <article class="jbLookCard">
                <div class="jbLookCardMedia"><img src="/images/uniforms/boy-regular.webp" alt="Boys Daily Class Uniform — orange shirt and forest-green trousers" /></div>
                <div class="jbLookCardBody">
                  <h4>Boys Daily Class Kit</h4>
                  <p>Burnt-orange short-sleeve collared button shirt with embroidered green Jiddah crest, tailored forest-green trousers, green socks with orange stripes (or plain white), polished black leather shoes, and a white or black kofia cap.</p>
                </div>
              </article>
              <article class="jbLookCard">
                <div class="jbLookCardMedia"><img src="/images/uniforms/girl-regular-dress.webp" alt="Girls Daily Class Uniform — long-sleeved orange top, green pleated dress and veil" /></div>
                <div class="jbLookCardBody">
                  <h4>Girls Daily Class Kit</h4>
                  <p>Long-sleeved burnt-orange top paired with a modest pleated forest-green dress, green socks with orange trim, polished black leather shoes, and Jiddah&rsquo;s signature green-and-orange modest veil/khimar.</p>
                </div>
              </article>
              <article class="jbLookCard">
                <div class="jbLookCardMedia"><img src="/images/uniforms/boy-sweater.webp" alt="Forest-green knit V-neck morning sweater with orange-and-gold trim" /></div>
                <div class="jbLookCardBody">
                  <h4>Morning Knit V-Neck Sweater</h4>
                  <p>Deep forest-green knit pullover finished with crisp dual orange-and-gold neckline trim and embroidered left-chest school shield for cool Wakiso mornings and rainy-season assemblies.</p>
                </div>
              </article>
            </div>
          </div>

          <!-- Tab 1: Four Houses CAPE Sportswear -->
          <div id="lookbook-houses" role="tabpanel" class="jbLookPanel" hidden data-look-panel="1">
            <div class="jbLookIntro">
              <span class="jbLookEyebrow">Tuesday, Thursday &amp; Inter-House Championships</span>
              <h3>Four Spirited CAPE Sports Houses</h3>
              <p>Every pupil joins one of four campus houses — fostering fitness, sportsmanship, and joyful camaraderie in modest full-coverage athletic wear.</p>
              <div class="jbHouseBadges">
                <span class="jbHouseBadge" style="--h-color:#099847"><i></i><strong>Jiddah House</strong> &middot; Emerald Green</span>
                <span class="jbHouseBadge" style="--h-color:#1D4ED8"><i></i><strong>Blue House</strong> &middot; Royal Blue</span>
                <span class="jbHouseBadge" style="--h-color:#DC2626"><i></i><strong>Red House</strong> &middot; Crimson Red</span>
                <span class="jbHouseBadge" style="--h-color:#E57217"><i></i><strong>Orange House</strong> &middot; Burnt Orange</span>
              </div>
            </div>
            <div class="jbLookGrid">
              <article class="jbLookCard">
                <div class="jbLookCardMedia"><img src="/images/uniforms/girl-green-house.webp" alt="Girls Jiddah House emerald sportswear with modest skirt-trousers and black-and-white veil" /></div>
                <div class="jbLookCardBody">
                  <h4>Jiddah House (Green) &middot; Girls Kit</h4>
                  <p>Long-sleeved emerald house jersey with dual white sleeve stripes, tailored modest athletic skirt-trousers, trainers, and our signature two-tone black-and-white split sport veil.</p>
                </div>
              </article>
              <article class="jbLookCard">
                <div class="jbLookCardMedia"><img src="/images/uniforms/boy-blue-house.webp" alt="Boys Blue House crested jersey and striped track trousers" /></div>
                <div class="jbLookCardBody">
                  <h4>Blue House &middot; Boys Athletic Kit</h4>
                  <p>Crested royal-blue jersey with crisp white shoulder stripes matched with full-length side-striped track trousers and athletic trainers for football, sprints, and physical education.</p>
                </div>
              </article>
              <article class="jbLookCard">
                <div class="jbLookCardMedia"><img src="/images/uniforms/boy-sport-orange.webp" alt="Orange and Red House athletic jerseys and track trousers" /></div>
                <div class="jbLookCardBody">
                  <h4>Orange &amp; Red Houses &middot; Pitch Ready</h4>
                  <p>Breathable house-coloured jerseys paired with striped track pants for inter-house athletics, netball, relays, and Friday afternoon recreation.</p>
                </div>
              </article>
            </div>
          </div>

          <!-- Tab 2: Weekend Boarding & Tahfeedh -->
          <div id="lookbook-weekend" role="tabpanel" class="jbLookPanel" hidden data-look-panel="2">
            <div class="jbLookIntro">
              <span class="jbLookEyebrow">Saturday &amp; Sunday &middot; Residential Campus Wear</span>
              <h3>Serene All-Green Boarding &amp; Tahfeedh Attire</h3>
              <p>Distinguishes peaceful weekend study, Qur&rsquo;an revision, and Visitation Sunday from weekday formal class uniforms.</p>
            </div>
            <div class="jbLookGrid">
              <article class="jbLookCard">
                <div class="jbLookCardMedia"><img src="/images/uniforms/girl-weekend.webp" alt="Girls all-green weekend boarding dress and matching green hijab" /></div>
                <div class="jbLookCardBody">
                  <h4>Girls All-Green Weekend Dress</h4>
                  <p>Modest long-sleeved forest-green pleated dress with matching green hijab worn during weekend revision, Ramadhan campus gatherings, and Sunday Visitation hours.</p>
                </div>
              </article>
              <article class="jbLookCard">
                <div class="jbLookCardMedia"><img src="/images/real/jiddah-faith-prayer.webp" alt="Boys residential weekend and Masjid attire" /></div>
                <div class="jbLookCardBody">
                  <h4>Boys Weekend Boarding Kit</h4>
                  <p>Matching all-green collared boarding shirt and forest-green trousers paired with a clean white or black kofia cap for weekend Hifdh review, meals, and campus fellowship.</p>
                </div>
              </article>
              <article class="jbLookCard">
                <div class="jbLookCardMedia"><img src="/images/tahfeedh/mutuun-study.webp" alt="Full-Time Tahfeedh study attire inside the Nsaggu Hifdh wing" /></div>
                <div class="jbLookCardBody">
                  <h4>Full-Time Tahfeedh Dress Code</h4>
                  <p>Calm, dignified Masjid and halqa attire built into the UGX 1,476,600 New Comer Tahfeedh package (uniform allocation UGX 250,000), keeping every scholar comfortable during seated memorization.</p>
                </div>
              </article>
            </div>
          </div>

          <div class="jbLookFooter">
            <span><strong>Official 2027 Uniform Packages:</strong> Day Scholar <strong>UGX 190,000</strong> &middot; Boarding &amp; Weekend Set <strong>UGX 240,000</strong> &middot; Full-Time Tahfeedh <strong>UGX 250,000</strong></span>
            <a href="/spirit-shop" class="jbBoardPill jbBoardPill--solid" style="padding:9px 22px;font-size:12px;">VISIT CAMPUS UNIFORM STORE &rarr;</a>
          </div>
        </div>
      </div>
    </section>`,

    /* Pricing Table, Grooming Checklist & Embedded Official Uniform PDF */
    `<div class="contentArea contentAreaLarge _bg-white content-style" style="padding: 54px 0 28px;">
      <div class="container">
        <div class="twoCol row" style="margin-bottom:46px;">
          <div class="twoColLeft col-lg-4 _mb-20">
            <h2 style="font-size:clamp(22px,2.4vw,29px);">Grooming &amp; Permanent Labelling</h2>
          </div>
          <div class="twoColRight col-lg-8">
            <ul class="jbChevronList">
              <li><strong>Permanent Name Marking (Mandatory for Boarders):</strong> Stitch or permanently ink-mark every shirt, dress, sweater, veil, kofia, towel, and shoe pair with the learner&rsquo;s full name and class before Reporting Weekend (30&ndash;31 January 2027).</li>
              <li><strong>Modesty &amp; Cleanliness:</strong> Girls wear securely pinned hijabs covering hair and chest; boys keep neat short hairstyles with clean white or black kofia caps. Fingernails must remain short and clean.</li>
              <li><strong>Campus Fitting Only:</strong> To guarantee uniform colour consistency across every class, official uniforms are fitted and issued directly at our Nsaggu Campus Store (Mon&ndash;Sat, 08:30 AM &ndash; 04:30 PM).</li>
            </ul>
          </div>
        </div>

        <hr style="border-color:#E2EAE5;margin:0 0 42px;" />

        <div class="twoCol row">
          <div class="twoColLeft col-lg-4 _mb-20">
            <h2 style="font-size:clamp(22px,2.4vw,29px);">Printable 2027 Uniform Standards PDF</h2>
            <p style="font-size:14.5px;color:#3D4B44;">Keep our single-page visual kit table and Campus Store price sheet handy when preparing for Term 1 reporting.</p>
          </div>
          <div class="twoColRight col-lg-8">
            <div class="jbPdfShell">
              <div class="jbPdfBar">
                <span class="jbPdfFileName"><i class="fas fa-file-pdf" aria-hidden="true"></i> Jiddah_Uniform_and_Dress_Code_Standards_2027.pdf</span>
                <div class="jbPdfActions">
                  <a href="/docs/Jiddah_Uniform_and_Dress_Code_Standards_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbPdfActionBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open Full PDF</a>
                  <a href="/docs/Jiddah_Uniform_and_Dress_Code_Standards_2027.pdf" download class="jbPdfActionBtn jbPdfActionBtn--primary"><i class="fas fa-download" aria-hidden="true"></i> Download PDF</a>
                </div>
              </div>
              <iframe class="jbPdfFrame" src="/docs/Jiddah_Uniform_and_Dress_Code_Standards_2027.pdf#view=FitH" title="Jiddah 2027 Official Uniform and Modesty Standards PDF" style="height:600px;"></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>`,
    QUICK_MENU,
  ],
};

/* =========================================================================
   5. /visitation-day — VISITATION, CAREERS DAY & FAMILY REUNIONS
   ========================================================================= */
subpages['visitation-day'] = {
  mode: 'rich-html',
  title: 'Visitation Day, Careers Day & Reunions | Jiddah Islamic Schools',
  hasSubfooter: false,
  banner: {
    title: 'Visitation & Careers Day',
    description: 'Celebrating warm family bonds on our green Nsaggu lawn — mid-term Visitation Sundays, inspiring Careers Mentorship Days, and joyful Graduation & Homecoming gatherings.',
    background: '/images/alumni/parent-teacher-visit.webp',
  },
  sections: [
    FAMILY_QUICK_BAR,
    /* 3 Signature Annual Family Gatherings (Large Documentary Event Showcase) */
    `<div class="contentArea contentAreaLarge _bg-white content-style" style="padding: 58px 0 46px;">
      <div class="container">
        <div style="text-align:center;max-width:740px;margin:0 auto 42px;">
          <span class="jbKickerLabel" style="color:#B87209;">| SIGNATURE CAMPUS GATHERINGS |</span>
          <h2 style="font-size:clamp(26px,3vw,35px);margin-bottom:10px;">Days When the Whole Jiddah Family Comes Together</h2>
          <p style="font-size:15.5px;color:#3D4B44;margin:0;">Every term includes structured, joyful family milestones where parents review exercise books, share meals under shaded campus trees, and celebrate scholar achievements.</p>
        </div>

        <div class="jbEventShowcaseStack">
          <!-- Event 1: Mid-Term Visitation Sunday -->
          <article class="jbEventShowcaseCard">
            <div class="jbEventShowcaseImg">
              <img src="/images/alumni/parent-teacher-visit.webp" alt="Parents and class teacher reviewing a scholar's progress book on Visitation Day" />
            </div>
            <div class="jbEventShowcaseBody">
              <span class="jbEventRibbon">Term 1 Date &middot; Saturday, 27 March 2027 &middot; 09:00 AM &ndash; 04:30 PM</span>
              <h3>Termly Visitation &amp; Academic Review Day</h3>
              <p>Once every term, our manicured Nsaggu lawn opens warmly to Boarding and Tahfeedh families. Parents meet class teachers and Ustadh mentors one-on-one to inspect exercise books, mid-term test scripts, and Hifdh logs before sharing a peaceful afternoon meal with their children.</p>
              <p style="margin-bottom:0;"><strong>Congregational Dhuhr &amp; Asr:</strong> Visiting fathers and mothers are warmly welcome to join scholars for Dhuhr and Asr prayers inside our sunlit Campus Masjid.</p>
            </div>
          </article>

          <!-- Event 2: Annual Careers Day & Mentorship Summit -->
          <article class="jbEventShowcaseCard jbEventShowcaseCard--rev">
            <div class="jbEventShowcaseImg">
              <img src="/images/academics/science-lab.webp" alt="Young Jiddah scholars exploring science and future career pathways" />
            </div>
            <div class="jbEventShowcaseBody">
              <span class="jbEventRibbon">Annual Highlight &middot; Nursery through P.7</span>
              <h3>Annual Careers Day &amp; Muslim Professionals Summit</h3>
              <p>Children dress in inspiring future-profession attire — doctors, civil engineers, pilots, software architects, educators, journalists, and Islamic jurists — while accomplished Ugandan Muslim parents and Jiddah alumni share real-life career stories.</p>
              <p style="margin-bottom:0;"><strong>Parent Speakers Welcome:</strong> Interested in inspiring our scholars at the next Careers Day? Register via our <a href="/parent-teacher-partnership">Parent&ndash;Teacher Partnership page</a>.</p>
            </div>
          </article>

          <!-- Event 3: Graduation, Tahfeedh Khatm & Alumni Homecoming -->
          <article class="jbEventShowcaseCard">
            <div class="jbEventShowcaseImg">
              <img src="/images/alumni/graduation-scholars.webp" alt="Proud Jiddah Primary 7 and Tahfeedh graduates holding diplomas on campus" />
            </div>
            <div class="jbEventShowcaseBody">
              <span class="jbEventRibbon">Term 3 Celebration &middot; Families &amp; Alumni</span>
              <h3>P.7 Graduation, Tahfeedh Khatm &amp; Alumni Homecoming</h3>
              <p>Our most moving day of the year — honouring graduating Top Class Nursery learners, P.7 PLE candidates, and Full-Time Tahfeedh Huffadh who have completed the Holy Qur&rsquo;an, alongside returning alumni families.</p>
              <div style="margin-top:8px;">
                <a href="/alumni" class="jbBoardPill jbBoardPill--solid" style="padding:10px 24px;">JOIN THE ALUMNI NETWORK</a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>`,

    /* Visitation Day Etiquette & Boarding Parcel Accordion */
    `<div class="contentArea contentAreaLarge _bg-light-grey content-style" style="padding: 56px 0;">
      <div class="container">
        <div class="twoCol row">
          <div class="twoColLeft col-lg-4 _mb-20">
            <span class="jbKickerLabel" style="color:#B87209;">| FAMILY VISITOR GUIDE |</span>
            <h2 style="font-size:clamp(23px,2.5vw,30px);margin-bottom:10px;">Visitation Day Etiquette &amp; Guidelines</h2>
            <p style="font-size:15px;color:#3D4B44;">Simple campus guidelines that keep Visitation Sunday serene, halal, safe, and equitable for every child.</p>
          </div>
          <div class="twoColRight col-lg-8">
            <div class="accordion accordionTwo accordionGroup">
              <div class="accordionWrap active">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus" aria-hidden="true"></i></div><h6>1. GATE SECURITY SIGN-IN &amp; AUTHORIZED VISITORS</h6></div>
                <div class="accordionContent _bg-white" style="display:block;">
                  <p>All visiting parents and guardians sign the Nsaggu Main Gate register and present a valid National ID or Passport. Only parents or formally pre-authorized relatives listed on the child&rsquo;s Admission File may sign out a learner within the compound.</p>
                </div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus" aria-hidden="true"></i></div><h6>2. MODEST ISLAMIC CAMPUS DRESS CODE FOR VISITORS</h6></div>
                <div class="accordionContent _bg-white">
                  <p>In keeping with our Islamic Tarbiyah environment, we kindly request all visiting mothers, fathers, older siblings, and relatives to dress modestly and respectfully while on campus.</p>
                </div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus" aria-hidden="true"></i></div><h6>3. HALAL FOOD &amp; BOARDING DORMITORY PARCEL RULES</h6></div>
                <div class="accordionContent _bg-white">
                  <p>Families are welcome to enjoy a freshly prepared halal picnic lunch together on the lawn during visiting hours. However, perishable cooked food, fizzy sodas, excessive junk snacks, cash, and personal mobile phones may not be left inside dormitories after 04:30 PM.</p>
                </div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus" aria-hidden="true"></i></div><h6>4. DIASPORA PARENTS &mdash; SCHEDULED VIDEO CHECK-INS</h6></div>
                <div class="accordionContent _bg-white">
                  <p>Parents living in the UK, UAE, USA, Kenya, or elsewhere abroad who cannot attend Visitation Sunday in person may book a supervised 15-minute campus video check-in through the Main Office (+256 705 399 893) at least 48 hours ahead.</p>
                </div>
              </div>
              <div class="accordionWrap">
                <div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus" aria-hidden="true"></i></div><h6>5. MEETING CLASS TEACHERS, MATRONS &amp; BURSAR</h6></div>
                <div class="accordionContent _bg-white">
                  <p>Dedicated consultation desks are set up along the main veranda between 10:30 AM and 03:30 PM so parents can inspect notebooks, check uniform sizing, confirm sick-bay wellness logs, and clear Bursar invoices smoothly in one visit.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`,
    QUICK_MENU,
  ],
};

/* =========================================================================
   6. /parent-teacher-partnership — PARENT-TEACHER PARTNERSHIP (PTA)
   ========================================================================= */
subpages['parent-teacher-partnership'] = {
  mode: 'rich-html',
  title: 'Parent–Teacher Partnership | Jiddah Islamic Schools',
  hasSubfooter: false,
  banner: {
    title: 'Parent–Teacher Partnership',
    description: 'Guided by our “Parent-Teachers” family philosophy — uniting Nsaggu educators and parents in shared responsibility for every scholar’s faith, academics, and joy.',
    background: '/images/alumni/parent-teacher-visit.webp',
  },
  sections: [
    /* Parchment Hadith Sanctuary Band */
    `<div class="jbAyahBand jbAyahBand--parchment">
      <div class="container jbAyahInner">
        <div class="jbAyahOrnament" aria-hidden="true"><span></span></div>
        <p class="jbAyahArabic jbArabic" lang="ar" dir="rtl">كُلُّكُمْ رَاعٍ وَكُلُّكُمْ مَسْئُولٌ عَنْ رَعِيَّتِهِ</p>
        <p class="jbAyahTrans">&ldquo;Every one of you is a shepherd, and every one of you is responsible for his flock.&rdquo;</p>
        <span class="jbAyahCite">Prophet Muhammad (ﷺ) &middot; Sahih al-Bukhari (893) &amp; Sahih Muslim (1829)</span>
      </div>
    </div>`,

    /* 3-Col Partnership Pillars + Embedded Charter PDF */
    `<div class="contentArea contentAreaLarge _bg-white content-style" style="padding: 58px 0 42px;">
      <div class="container">
        <div style="text-align:center;max-width:740px;margin:0 auto 38px;">
          <span class="jbKickerLabel" style="color:#B87209;">| OUR PARENT-TEACHERS PHILOSOPHY |</span>
          <h2 style="font-size:clamp(25px,2.8vw,34px);margin-bottom:10px;">How Home &amp; Campus Walk Hand in Hand</h2>
          <p style="font-size:15.5px;color:#3D4B44;margin:0;">Our educators do not replace parents — we stand beside you as trusted partners guarding each child&rsquo;s Amanah (sacred trust) through open dialogue and mutual respect.</p>
        </div>

        <div class="jbPathwayGrid3" style="margin-bottom:52px;">
          <div class="jbPathwayCard">
            <span class="jbPathwayTag">Pillar 01 &middot; Class Committees</span>
            <h4>Structured Parent Voice</h4>
            <p>Each wing — Nursery ECD, Lower Primary, Upper Primary, and Full-Time Tahfeedh — has dedicated Parent Representatives who meet leadership termly on dining quality, transport punctuality, and learning resources.</p>
          </div>
          <div class="jbPathwayCard">
            <span class="jbPathwayTag">Pillar 02 &middot; Holiday Continuity</span>
            <h4>Aligned Tarbiyah at Home</h4>
            <p>End-of-term circulars include simple screen-free revision guides, daily Du&rsquo;a checklists, and Ramadhan family encouragement so habits built at Nsaggu stay strong during school breaks.</p>
          </div>
          <div class="jbPathwayCard">
            <span class="jbPathwayTag">Pillar 03 &middot; Safeguarding</span>
            <h4>Proactive Care &amp; Transparency</h4>
            <p>If a scholar feels unwell, struggles with a subject, or needs gentle emotional support, our Matron, Class Teacher, or Headteacher reaches out immediately — never waiting until end-of-term reports.</p>
          </div>
        </div>

        <hr style="border-color:#E2EAE5;margin:0 0 46px;" />

        <!-- Embedded Official PTA Charter PDF -->
        <div class="twoCol row">
          <div class="twoColLeft col-lg-4 _mb-20">
            <h2 style="font-size:clamp(22px,2.4vw,29px);margin-bottom:10px;">2027 Parent&ndash;Teacher Charter</h2>
            <p style="font-size:15px;color:#3D4B44;">Review our complete mutual covenant covering termly touchpoints, boarding call protocols, and direct escalation desks.</p>
          </div>
          <div class="twoColRight col-lg-8">
            <div class="jbPdfShell">
              <div class="jbPdfBar">
                <span class="jbPdfFileName"><i class="fas fa-file-pdf" aria-hidden="true"></i> Jiddah_Parent_Teacher_Partnership_Charter_2027.pdf</span>
                <div class="jbPdfActions">
                  <a href="/docs/Jiddah_Parent_Teacher_Partnership_Charter_2027.pdf" target="_blank" rel="noopener noreferrer" class="jbPdfActionBtn"><i class="fas fa-external-link-alt" aria-hidden="true"></i> Open Full Charter</a>
                  <a href="/docs/Jiddah_Parent_Teacher_Partnership_Charter_2027.pdf" download class="jbPdfActionBtn jbPdfActionBtn--primary"><i class="fas fa-download" aria-hidden="true"></i> Download PDF</a>
                </div>
              </div>
              <iframe class="jbPdfFrame" src="/docs/Jiddah_Parent_Teacher_Partnership_Charter_2027.pdf#view=FitH" title="Jiddah 2027 Parent-Teacher Partnership Charter PDF" style="height:600px;"></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>`,

    /* Interactive PTA Volunteer & Careers Day Mentor Sign-Up Form */
    `<div class="contentArea contentAreaLarge _bg-light-grey content-style" style="padding: 58px 0;">
      <div class="container">
        <div class="twoCol row">
          <div class="twoColLeft col-lg-4 _mb-20">
            <span class="jbKickerLabel" style="color:#B87209;">| SERVE THE COMMUNITY |</span>
            <h2 style="font-size:clamp(23px,2.5vw,30px);margin-bottom:10px;">Join a Parent Committee or Mentor Scholars</h2>
            <p style="font-size:15px;color:#3D4B44;">Every parent brings unique wisdom and barakah to Nsaggu. Register your interest below and our PTA Coordinator will connect with you ahead of the next termly gathering.</p>
          </div>
          <div class="twoColRight col-lg-8">
            <div style="background:#ffffff;border:1px solid #DCE5DF;border-top:4px solid var(--jb-forest-900);border-radius:8px;padding:30px 32px;box-shadow:0 14px 34px rgba(10,34,21,0.06);">
              <form class="jbForm" data-orthodox-form="pta-volunteer" method="post">
                <div class="mwFormStatus" aria-live="polite"></div>
                <div class="row">
                  <div class="col-md-6" style="margin-bottom:14px;">
                    <label for="pta_name">Parent / Guardian Full Name <span class="req">*</span></label>
                    <input id="pta_name" name="parentName" type="text" placeholder="e.g. Hajji Sulaiman Kiggundu" required />
                  </div>
                  <div class="col-md-6" style="margin-bottom:14px;">
                    <label for="pta_phone">Phone Number <span class="req">*</span></label>
                    <input id="pta_phone" name="phone" type="tel" placeholder="+256 7XX XXX XXX" required />
                  </div>
                  <div class="col-md-6" style="margin-bottom:14px;">
                    <label for="pta_email">Email Address <span class="req">*</span></label>
                    <input id="pta_email" name="email" type="email" placeholder="parent@example.com" required />
                  </div>
                  <div class="col-md-6" style="margin-bottom:14px;">
                    <label for="pta_role">How Would You Like to Contribute? <span class="req">*</span></label>
                    <select id="pta_role" name="committee" required>
                      <option value="Class Parent Representative">Class Parent Representative</option>
                      <option value="Careers Day Guest Mentor / Speaker">Careers Day Guest Mentor / Speaker</option>
                      <option value="Ramadhan Campus Iftar Host Committee">Ramadhan Campus Iftar Host Committee</option>
                      <option value="CAPE Sports & Inter-House Volunteer">CAPE Sports &amp; Inter-House Volunteer</option>
                      <option value="Orphans Bursary & Waqf Ambassador">Orphans Bursary &amp; Waqf Ambassador</option>
                    </select>
                  </div>
                  <div class="col-12" style="margin-bottom:16px;">
                    <label for="pta_note">Scholar&rsquo;s Class &amp; Brief Note</label>
                    <textarea id="pta_note" name="note" rows="3" placeholder="e.g. Parent of P.5 scholar — happy to speak about Civil Engineering on Careers Day..."></textarea>
                  </div>
                </div>
                <button type="submit" class="jbBoardPill jbBoardPill--solid" style="padding:11px 28px;border:0;cursor:pointer;">REGISTER FOR PARENT PARTNERSHIP</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>`,
    QUICK_MENU,
  ],
};

fs.writeFileSync(dataPath, JSON.stringify(subpages, null, 2));
console.log('Rebuilt ALL 6 Alumni & Current Families subpages cleanly in src/data/subpages.json (+ upgraded /parent-portal.astro)!');
