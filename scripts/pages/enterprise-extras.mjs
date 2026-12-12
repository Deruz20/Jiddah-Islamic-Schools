import {
  content,
  h,
  p,
  list,
  spacer,
  divider,
  image,
  button,
  buttons,
  area,
  sidebar,
  threeCol,
  fourCol,
  twoCol,
  split,
  accordion,
  scrollCards,
  carousel,
  team,
  gallery,
  quickMenu,
  downloads,
  table,
  stats,
  callout,
  orthodoxForm,
  page,
} from '../lib/blocks.mjs';
import { IMG, BANNER } from '../lib/images.mjs';

const closingCta = (heading, text, bg = 'gray-light') =>
  area(
    bg,
    h(2, heading, true) +
      p(text, true) +
      buttons([
        { label: 'Apply Online (SIS Portal)', href: '/admissions-portal#apply' },
        { label: 'Book a Campus Tour', href: '/visit-jiddah', outline: true },
        { label: 'Contact Office', href: '/contact-us', style: 'btnDark' },
      ]),
    'Medium'
  );

export default {
  /* ========================================================================
   * 1. BOARD OF GOVERNORS & SCHOOL GOVERNANCE
   * ====================================================================== */
  'board-of-governors': page({
    title: 'Board & School Governance',
    banner: {
      title: 'Board &amp; Governance',
      desc: 'Accountable institutional stewardship guiding Jiddah Islamic Nursery and Primary School in Nsaggu, Wakiso District.',
      img: BANNER.about,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Institutional Oversight') +
            p(
              'Jiddah Islamic Schools is governed by a dedicated School Management Committee (SMC) and Advisory Council committed to Transparency, academic rigour, safeguarding, and authentic Islamic Tarbiyah.'
            ) +
            quickMenu(
              [
                ['About Jiddah', '/about-jiddah'],
                ['Mission, Vision &amp; Values', '/mission-vision-values'],
                ['Headteacher’s Welcome', '/headteachers-welcome'],
                ['Leadership &amp; Staff', '/staff-directory'],
                ['Campus &amp; Facilities', '/campus-and-facilities'],
                ['Masjid &amp; Waqf Endowment', '/masjid-endowment'],
              ],
              'About &amp; Governance'
            ),
          h(2, 'Stewardship Rooted in Accountability &amp; Trust') +
            p(
              'Strong schools endure because every academic, financial, and pastoral decision is backed by clear governance. Operating in full alignment with Uganda’s Ministry of Education and Sports (MoES), UNEB examination standards, and Wakiso District education supervision, Jiddah’s leadership council safeguards our founding vision: raising disciplined young Muslims who excel in both national education and sacred knowledge.'
            ) +
            callout(
              '<h4>Our Governance Mandate</h4>' +
                '<ul>' +
                '<li><strong>Academic &amp; Theology Quality Assurance:</strong> Reviewing NCDC delivery, P.6 IPLE and P.7 UNEB PLE readiness, and Full-Time Tahfeedh Hifdh benchmarks every term.</li>' +
                '<li><strong>Financial Transparency:</strong> Approving annual fee circulars, cash buy-out schedules, Orphans Bursary allocations, and campus development investments.</li>' +
                '<li><strong>Child Protection &amp; Boarding Safeguarding:</strong> Auditing kitchen hygiene, zero-external-snacks compliance, overnight dormitory lighting, and CAPE fire-safety drills.</li>' +
                '</ul>',
              'forest'
            )
        )
      ),

      area(
        'gray-light',
        h(2, 'Governance Councils &amp; Executive Committees', true) +
          p(
            'Four standing committees convene each term alongside the Headteacher to oversee campus life, facilities, finance, and spiritual standards.',
            true
          ) +
          spacer(18) +
          fourCol([
            callout(
              '<h4>Board of Directors &amp; Trustees</h4><p>Guards institutional mission, strategic campus master-planning, Waqf stewardship, and long-term academic growth at Nsaggu.</p>',
              'mint'
            ),
            callout(
              '<h4>School Management Committee (SMC)</h4><p>Oversees termly administration, MoES policy alignment, faculty recruitment, and transparent budget execution.</p>',
              'mint'
            ),
            callout(
              '<h4>Theology &amp; Tahfeedh Advisory Board</h4><p>Supervises Qur’an Tajweed standards, the six classical Mutuun syllabus, P.6 IPLE alignment, and Masjid worship ethos.</p>',
              'gold'
            ),
            callout(
              '<h4>PTA Executive &amp; Welfare Council</h4><p>Represents Day, Boarding, and Tahfeedh guardians on catering nutrition, transport routes, uniform quality, and Visitation Days.</p>',
              'gold'
            ),
          ])
      ),

      area(
        'gray-dark',
        h(2, 'Executive Governance &amp; Administration Officers', true) +
          spacer(16) +
          team([
            {
              name: 'Luqman Swaleh Ngobi',
              role: 'Headteacher / Principal',
              extra: 'Secretary to the Board &amp; Chief Academic Officer',
              email: 'principal@jiddahislamicschools.ac.ug',
            },
            {
              name: 'Board Chair’s Office',
              role: 'Chairperson, Board of Governors',
              extra: 'Strategic Vision, Institutional Policy &amp; Endowment Oversight',
              email: 'governance@jiddahislamicschools.ac.ug',
            },
            {
              name: 'Finance &amp; Audit Desk',
              role: 'Treasurer &amp; Bursary Committee',
              extra: 'Termly Tuition Audits, SchoolPay Controls &amp; Orphans Bursary',
              email: 'bursar@jiddahislamicschools.ac.ug',
            },
            {
              name: 'Theology Advisory Office',
              role: 'Chair, Islamic Education &amp; Hifdh Council',
              extra: 'Aqeedah Integrity, Tajweed Certification &amp; Mosque Tarbiyah',
              email: 'theology@jiddahislamicschools.ac.ug',
            },
          ])
      ),

      area(
        'white',
        h(2, 'Official Policy Circulars &amp; Accreditation Standards', true) +
          p(
            'Parents and partners may inspect our published 2027 institutional circulars directly below:',
            true
          ) +
          spacer(14) +
          downloads([
            {
              title: 'Term 1 2027 Official Parent Circular &amp; Governance Policies',
              note: 'Reporting calendar, boarding regulations, CAPE enrichment, and Orphans Bursary policy.',
              href: '/files/Jiddah_Term1_2027_Parent_Circular.pdf',
            },
            {
              title: '2027 Full-Time Residential Tahfeedh Charter &amp; Fee Schedule',
              note: 'Admissions vetting (religious &amp; LC1 recommendations), age brackets, and six classical Mutuun.',
              href: '/files/Jiddah_Tahfeedh_Circular_2027.pdf',
            },
            {
              title: 'Official 23-Slot Daily Boarding &amp; Safeguarding Programme',
              note: '04:00 AM – 10:00 PM supervision framework and written dormitory security directives.',
              href: '/files/Jiddah_Daily_School_Programme_2027.pdf',
            },
          ])
      ),

      closingCta(
        'Partner With Jiddah Islamic Schools',
        'Explore our Campus Masjid &amp; Waqf Fund, meet our leadership team, or schedule a campus visit.'
      ),
    ],
  }),

  /* ========================================================================
   * 2. COMMUNITY EVENTS
   * ====================================================================== */
  'community-events': page({
    title: 'Community Events & Gatherings',
    banner: {
      title: 'Community Events',
      desc: 'Annual Visitation &amp; Careers Day, Campus Ramadhan Iftar, Inter-House CAPE Sports Gala, and Graduation Celebrations at Nsaggu.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Celebrating Together') +
            p(
              'Throughout all three academic terms, Jiddah brings parents, alumni, scholars, and community elders together to celebrate faith, achievement, and brotherhood.'
            ) +
            quickMenu(
              [
                ['2027 Term Calendar', '/calendar'],
                ['Visitation &amp; Careers Day', '/visitation-day'],
                ['Ramadhan &amp; Eid Life', '/ramadhan-and-eid'],
                ['CAPE &amp; Sports Gala', '/cape-and-sports'],
                ['Campus Photo Albums', '/photo-albums'],
                ['Events &amp; Support Hub', '/support'],
              ],
              'Events &amp; Life'
            ),
          h(2, 'Signature Gatherings Across the 2027 School Year') +
            p(
              'Every gathering at Nsaggu Campus reflects our twin commitments: warm Islamic hospitality and inspiring academic aspiration. Mark your family calendar for our four flagship community occasions below.'
            ) +
            scrollCards([
              {
                title: 'Campus Ramadhan Iftar &amp; Eid',
                html: 'Communal breaking of the fast, fruit and dates sharing, Qur’an competitions, and joyful Eid al-Fitr celebrations in Term 1 (Feb – Mar 2027). <a href="/ramadhan-and-eid">Read Ramadhan Guide</a>.',
                img: IMG.iftarFruits,
              },
              {
                title: 'Visitation &amp; Careers Day',
                html: 'Saturday, 27 March 2027 — parents review learner workbooks with “Parent Teachers” while scholars present career showcases and listen to inspiring professionals. <a href="/visitation-day">Plan Your Visit</a>.',
                img: IMG.assembly,
              },
              {
                title: 'Inter-House CAPE Sports Gala',
                html: 'Blue (Al-Bahr), Green (Al-Rayan), Red (Al-Fajr), and Orange (Al-Shams) Houses compete in swimming, football, netball, track relays, and fire-safety demonstrations. <a href="/cape-and-sports">Explore CAPE</a>.',
                img: IMG.swimPool,
              },
              {
                title: 'Graduation &amp; Tahfeedh Honours',
                html: 'Celebrating Top Class graduates advancing to Primary 1, P.6 IPLE &amp; P.7 UNEB PLE candidates, and Full-Time Tahfeedh Huffadh completing their memorization milestones. <a href="/photo-albums">View 2026 Photos</a>.',
                img: IMG.grad2026,
              },
            ])
        )
      ),

      area(
        'gray-light',
        h(2, '2027 Community Events Schedule', true) +
          spacer(16) +
          table(
            ['Event', 'Date / Term Window', 'Location', 'Audience'],
            [
              ['Term 1 Admissions Open House &amp; Assessments', '11 – 29 January 2027', 'Nsaggu Main Hall', 'Prospective &amp; Transferring Families'],
              ['Campus Ramadhan Opening &amp; Communal Iftar', 'February – March 2027', 'Campus Masjid &amp; Dining Hall', 'All Learners, Staff &amp; Invited Guests'],
              ['Visitation &amp; Careers Mentorship Day', 'Saturday, 27 March 2027', 'Nsaggu Courtyard &amp; Classrooms', 'Boarding &amp; Day Parents, Career Mentors'],
              ['Inter-House CAPE Sports &amp; Aquatics Gala', 'Term 2 · July 2027', 'Nsaggu Grounds &amp; Aquatics Centre', 'All Four Houses &amp; Families'],
              ['P.6 IPLE &amp; P.7 Candidate Du’a &amp; Dedication Day', 'Term 3 · October 2027', 'Campus Masjid &amp; Courtyard', 'Candidates, Parents &amp; Religious Leaders'],
              ['Top Class, Primary &amp; Tahfeedh Graduation', 'Term 3 · November 2027', 'Nsaggu Ceremonial Grounds', 'Graduands, Families &amp; Alumni'],
            ],
            '2027 Jiddah Islamic Schools Community Calendar'
          )
      ),

      area(
        'white',
        orthodoxForm({
          id: 'eventRsvpForm',
          title: 'RSVP for an Upcoming Event or Volunteer as a Careers Day Speaker',
          intro:
            'Parents, alumni, and community professionals may register attendance for Visitation &amp; Careers Day, Campus Iftar, or Graduation ceremonies below.',
          submitLabel: 'Confirm Event RSVP',
          fields: [
            { id: 'ev_name', label: 'Full Name', placeholder: 'e.g., Dr. Fatumah Kaggwa', required: true },
            { id: 'ev_phone', label: 'Telephone Number', type: 'tel', placeholder: '+256 7XX XXX XXX', required: true },
            { id: 'ev_email', label: 'Email Address', type: 'email', placeholder: 'name@example.com', required: true },
            {
              id: 'ev_event',
              label: 'Select Event',
              type: 'select',
              required: true,
              options: [
                'Visitation & Careers Day (27 March 2027)',
                'Campus Ramadhan Iftar & Qur’an Competition',
                'Inter-House CAPE Sports Gala (Term 2)',
                'Annual Graduation & Tahfeedh Honours Ceremony',
                'Volunteer as a Careers Day Guest Speaker',
              ],
            },
            { id: 'ev_guests', label: 'Number of Guests Attending', type: 'number', placeholder: 'e.g., 2', required: true },
            { id: 'ev_relation', label: 'Affiliation (Parent / Alumni / Guest)', placeholder: 'e.g., Parent of P.5 Scholar' },
            { id: 'ev_notes', label: 'Notes or Profession (if Volunteering for Careers Day)', type: 'textarea', col: 'col-12', placeholder: 'Share your profession or any special seating/accessibility notes.' },
          ],
        })
      ),

      closingCta(
        'Support Student Scholarships &amp; Campus Events',
        'Visit our Events &amp; Support Launchpad to sponsor an orphan scholar or partner in campus projects.'
      ),
    ],
  }),

  /* ========================================================================
   * 3. DIASPORA & TRANSFER PUPILS (Bayan + Bishop Foley Inspired)
   * ====================================================================== */
  'diaspora-and-transfers': page({
    title: 'Diaspora & Transfer Pupils',
    banner: {
      title: 'Diaspora &amp; Transfers',
      desc: 'Seamless Ugandan curriculum integration, boarding pastoral care, and Holiday Qur’an &amp; Arabic immersion for transferring and diaspora families.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Global Muslim Families') +
            p(
              'Welcoming Ugandan families returning from abroad, regional East African boarders, and mid-primary transfers into a warm, structured home at Nsaggu.'
            ) +
            quickMenu(
              [
                ['Why Choose Jiddah', '/admissions'],
                ['Online Admissions Portal', '/admissions-portal'],
                ['2027 School Fees', '/school-fees'],
                ['Boarding Life', '/boarding-life'],
                ['Full-Time Tahfeedh', '/tahfeedh'],
                ['Holiday &amp; Summer Camp', '/holidays-and-careers-day'],
              ],
              'Admissions Pathways'
            ),
          h(2, 'Bridging Ugandan Academic Rigour &amp; Authentic Islamic Roots') +
            p(
              'Every year, parents living in the UK, North America, the Gulf, Europe, and across East Africa entrust Jiddah Islamic Schools with helping their children reconnect with their Islamic identity, fluent Arabic and Holy Qur’an recitation, disciplined respect for elders, and strong English-medium primary schooling — without losing a step academically.'
            ) +
            twoCol(
              callout(
                '<h4>1. Full-Year Transfer Admissions (Nursery – P.6)</h4><p>Learners transferring from Ugandan, Kenyan, Tanzanian, or international curricula receive a calm diagnostic assessment in English, Mathematics, and Qur’an reading so they enter the right class with tailored bridging support.</p>',
                'forest'
              ),
              callout(
                '<h4>2. Diaspora Holiday &amp; Summer Immersion</h4><p>Visiting families staying in Uganda for July–August or December–January breaks may enrol children for short-term Qur’an Tajweed, Arabic conversation, Adab mentorship, and Ugandan cultural heritage sessions.</p>',
                'gold'
              )
            )
        )
      ),

      area(
        'gray-light',
        h(2, 'What Diaspora &amp; Transferring Families Rely On', true) +
          spacer(18) +
          threeCol([
            callout(
              '<h4>Trusted Residential Pastoral Care</h4><p>Our Senior Matrons and “Parent Teachers” help international and first-time boarders settle in warmly — managing bedding, halal dining, personal hygiene, and regular SIS parent updates across time zones.</p>',
              'mint'
            ),
            callout(
              '<h4>Zero-Hassle Cash Buy-Out Option</h4><p>Parents travelling from abroad can opt for the complete Requirements Cash Buy-Out (UGX 210,000 – 568,000) and Uniform Package so every notebook, mattress item, and textbook is prepared on campus before arrival.</p>',
              'mint'
            ),
            callout(
              '<h4>Bilingual &amp; Qur’an Catch-Up</h4><p>Newcomers with limited prior Arabic or Yasarnah background join supportive beginner halqas while thriving in English-medium NCDC Mathematics, Science, English, and Social Studies.</p>',
              'mint'
            ),
          ])
      ),

      area(
        'gray-dark',
        split(
          IMG.podium,
          'Confident Jiddah Islamic Schools scholar addressing campus community at podium',
          h(3, 'Transfer &amp; International Admissions Requirements') +
            list([
              'Most recent academic report cards or school transcripts from the previous school.',
              'Copy of the learner’s NIRA Birth Certificate or valid international passport.',
              'Copy of parent/guardian National ID or passport + local Ugandan emergency guardian contact (for diaspora boarders).',
              'Four recent passport photographs (2 learner, 2 parent/guardian) and immunization record (Nursery – P.2).',
              'Online placement interview (conducted on campus or via scheduled video interview for overseas families).',
            ]) +
            buttons(
              [
                { label: 'Start Online Transfer Application', href: '/admissions-portal#apply', style: 'btnWhite' },
                { label: 'View 2027 Tuition Schedule', href: '/school-fees', style: 'btnWhite', outline: true },
              ],
              'Left'
            ),
          { imageFirst: false, bg: 'gray-dark' }
        ),
        'Small'
      ),

      area(
        'white',
        orthodoxForm({
          id: 'diasporaInquiryForm',
          title: 'Diaspora &amp; Transfer Placement Inquiry',
          intro:
            'Living abroad or transferring from another Ugandan primary school? Share your child’s current grade and target arrival window so our Admissions Director can schedule a campus or video placement consultation.',
          submitLabel: 'Request Transfer Consultation',
          fields: [
            { id: 'di_parent', label: 'Parent / Guardian Name', placeholder: 'Full Name', required: true },
            { id: 'di_country', label: 'Current Country / District', placeholder: 'e.g., United Kingdom / Wakiso', required: true },
            { id: 'di_email', label: 'Email Address', type: 'email', placeholder: 'parent@example.com', required: true },
            { id: 'di_phone', label: 'Telephone (with Country Code)', type: 'tel', placeholder: '+44 / +256 ...', required: true },
            {
              id: 'di_track',
              label: 'Programme of Interest',
              type: 'select',
              required: true,
              options: [
                'Full-Year Boarding Transfer (Nursery – P.6)',
                'Full-Year Day Transfer (Nursery – P.5)',
                'Full-Time Residential Tahfeedh (Girls <18, Boys <15)',
                'Diaspora Holiday Qur’an & Arabic Immersion Camp',
              ],
            },
            { id: 'di_grade', label: 'Learner Age &amp; Current Class/Grade', placeholder: 'e.g., Age 9, Year 4 / P.4', required: true },
            { id: 'di_notes', label: 'Curriculum Background &amp; Questions', type: 'textarea', col: 'col-12', placeholder: 'Tell us about your child’s prior curriculum, Qur’an reading level, and target term.' },
          ],
        })
      ),

      closingCta(
        'Begin Your Child’s Smooth Transition to Jiddah',
        'Launch our SIS Online Admissions Portal or download the official 2027 Parent Circular.'
      ),
    ],
  }),

  /* ========================================================================
   * 4. ICT, LIBRARY & SCIENCE LAB (Bayan + Bishop Foley Inspired)
   * ====================================================================== */
  'ict-and-library': page({
    title: 'ICT, Library & Practical Science',
    banner: {
      title: 'ICT, Library &amp; Science',
      desc: 'Equipping young Ugandan Muslim scholars with foundational computer literacy, a thriving reading culture, and hands-on Integrated Science.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '21st-Century Primary Skills') +
            p(
              'Our Vision unites “academic, skills and extra-curricular activities” — preparing scholars to excel not only on UNEB examinations, but in a digital, knowledge-driven world.'
            ) +
            quickMenu(
              [
                ['Academics Overview', '/academics'],
                ['Nursery (ECD)', '/nursery-ecd'],
                ['Lower Primary (P.1–P.4)', '/lower-primary'],
                ['Upper Primary (P.5–P.7)', '/upper-primary'],
                ['P.6 IPLE &amp; P.7 UNEB PLE', '/ple-and-iple'],
                ['Academic Results', '/academic-results'],
              ],
              'Academic Wings'
            ),
          h(2, 'Practical Literacy, Safe Computing &amp; Scientific Inquiry') +
            p(
              'A modern Islamic primary education must nurture both timeless spiritual wisdom and confident technological fluency. At Jiddah Islamic Schools, learners build strong reading comprehension through our school library, acquire age-appropriate computer literacy in supervised ICT sessions, and explore Integrated Science through practical demonstrations rather than rote memorization alone.'
            ) +
            stats([
              { n: 'P.1–P.7', label: 'Structured Reading &amp; Library Hours' },
              { n: '100%', label: 'Supervised Offline Safe ICT Learning' },
              { n: '4 Core', label: 'UNEB Subjects Reinforced Practically' },
              { n: '16+', label: 'Integrated Secular, Theology &amp; Skill Tracks' },
            ])
        )
      ),

      area(
        'gray-light',
        h(2, 'Three Learning Studios Supporting Every Classroom', true) +
          spacer(18) +
          threeCol([
            callout(
              '<h4>Computer Studies &amp; Digital Literacy</h4><p>Beginning with mouse/keyboard familiarity in Lower Primary and advancing to typing fluency, document formatting, visual diagrams, and safe Islamic digital ethics in Upper Primary (P.4–P.7).</p>',
              'forest'
            ),
            callout(
              '<h4>Primary Reading &amp; Islamic Library</h4><p>Stocked with graded English storybooks, NCDC revision readers, children’s Seerah biographies, Arabic picture dictionaries, and P.6 IPLE / P.7 UNEB PLE past-paper archives.</p>',
              'mint'
            ),
            callout(
              '<h4>Practical Integrated Science Corner</h4><p>Hands-on models, hygiene and nutrition experiments, plant life studies, simple machines, and clean-water investigations aligned directly with the UNEB Primary Science syllabus.</p>',
              'gold'
            ),
          ])
      ),

      area(
        'white',
        split(
          IMG.library,
          'Organized academic library shelves supporting primary reading and research',
          h(3, 'Curriculum Progression Across ICT &amp; Reading') +
            table(
              ['Section', 'ICT &amp; Digital Skills', 'Library &amp; Science Practice'],
              [
                ['Nursery &amp; P.1–P.2', 'Parts of a computer, audio-visual phonics &amp; letter recognition', 'Guided picture-book storytelling, nature observation &amp; hygiene habits'],
                ['P.3 – P.4', 'Keyboard accuracy, basic word processing &amp; safe screen habits', 'Independent comprehension readers, weather &amp; plant experiments'],
                ['P.5 – P.7', 'Document layout, educational research skills &amp; structured presentations', 'UNEB Science practical diagrams, debate research &amp; mock archive review'],
              ]
            ),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),

      area(
        'gray-dark',
        h(2, 'Digital Safety &amp; Islamic Adab Online', true) +
          p(
            'Every computer session at Jiddah operates in a supervised, distraction-free campus setting. Learners do not carry personal smartphones or unapproved electronic devices onto campus — ensuring technology serves purposeful study, never idle distraction.',
            true
          ) +
          buttons([
            { label: 'Explore Upper Primary', href: '/upper-primary', style: 'btnWhite' },
            { label: 'Support ICT Lab Expansion', href: '/masjid-endowment', style: 'btnWhite', outline: true },
          ])
      ),

      closingCta(
        'Experience Our Classrooms &amp; Learning Resources',
        'Book a weekday guided tour of Nsaggu Campus or apply online for 2027.'
      ),
    ],
  }),

  /* ========================================================================
   * 5. STUDENT & PARENT HANDBOOK
   * ====================================================================== */
  'student-parent-handbook': page({
    title: 'Student & Parent Handbook',
    banner: {
      title: 'Student &amp; Parent Handbook',
      desc: 'Clear standards for Islamic Adab, attendance, uniform conduct, boarding safeguarding, and parent communication across Nsaggu Campus.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Shared Standards') +
            p(
              'Clear, compassionate expectations help children feel secure, respected, and proud of their school community.'
            ) +
            quickMenu(
              [
                ['Campus Life Overview', '/campus-life'],
                ['Daily Programme', '/daily-programme'],
                ['Boarding Life', '/boarding-life'],
                ['Safety &amp; Nutrition', '/safety-and-nutrition'],
                ['Uniform Guide', '/uniforms'],
                ['Circulars &amp; PDFs', '/circulars'],
              ],
              'Family Policies'
            ),
          h(2, 'Living Our Five Core Values Every Day') +
            p(
              'Every learner and guardian joining Jiddah Islamic Schools agrees to uphold a harmonious, distraction-free learning environment rooted in <strong>God Fearing character, Quality Education, Academic Excellence, Transparency, and Self-Reliance</strong>. Key handbook pillars are summarized below alongside our downloadable 2027 circulars.'
            ) +
            downloads([
              {
                title: 'Term 1 2027 Official Parent Circular &amp; Policies (PDF)',
                note: 'Primary reporting rules, zero-external-snacks policy, mandatory P.6/P.7 boarding, and Visitation guidelines.',
                href: '/files/Jiddah_Term1_2027_Parent_Circular.pdf',
              },
              {
                title: 'Official 23-Slot Daily Boarding Programme &amp; Dormitory Rules (PDF)',
                note: '04:00 AM – 10:00 PM routine and four written residential supervision directives.',
                href: '/files/Jiddah_Daily_School_Programme_2027.pdf',
              },
            ])
        )
      ),

      area(
        'gray-light',
        h(2, 'Core Policies &amp; Community Code of Conduct', true) +
          spacer(16) +
          accordion([
            {
              title: '1. Islamic Adab, Respect &amp; Anti-Bullying Policy',
              html: '<p>Learners greet teachers, elders, and classmates with <em>Assalamu Alaikum</em>, speak truthfully, and treat younger children with gentleness. Physical bullying, mocking, harsh speech, or dishonesty are addressed promptly through restorative “Parent Teacher” counselling and parent communication.</p>',
            },
            {
              title: '2. Punctuality, Attendance &amp; Reporting Weekends',
              html: '<p>Boarders report on the published weekend (30 – 31 January 2027 for Term 1) with labelled uniforms and supplies; Day scholars report promptly by 07:00 AM Monday through Friday. Any mid-term medical or family exit requires written Headteacher approval and verified guardian sign-out at the main office.</p>',
            },
            {
              title: '3. Dress Code, Uniform Neatness &amp; Prayer Attire',
              html: '<p>Primary scholars wear Jiddah’s forest-green and amber-orange school uniform cleanly pressed, with black shoes and neat hijabs/caps. Boarders exit dormitories by 04:30 AM fully dressed in uniform and maintain clean black kanzus (boys) or black sharias (girls) for worship. Full-Time Tahfeedh scholars wear designated orange kanzus or orange dresses with jilbabs.</p>',
            },
            {
              title: '4. Campus Food Safety &amp; Zero External Snacks Rule',
              html: '<p>To prevent food contamination and protect every child uniformly, <strong>all external snacks, packed drinks, biscuits, sweets, and outside meals are strictly prohibited</strong> on reporting days and Visitation Days. All daily meals are cooked fresh in our supervised campus kitchen.</p>',
            },
            {
              title: '5. Dormitory Security, Lighting &amp; Electronic Devices',
              html: '<p>Dormitories lock promptly at 04:30 AM after morning wake-up; daytime entry requires explicit Teacher-on-Duty authorization. Dormitory security lights remain illuminated throughout the night for safety. Mobile phones, gaming devices, sharp objects, and unauthorized cash are strictly prohibited on campus.</p>',
            },
            {
              title: '6. Health, Sickbay Care &amp; Medication Sign-In',
              html: '<p>Parents must declare chronic conditions, asthma, or allergies during admission. Any prescribed medication must be handed directly to the Senior Matron/Nurse with written dosage instructions — never kept loosely in a learner’s suitcase. Guardians are notified immediately whenever off-campus clinical care is required.</p>',
            },
          ])
      ),

      closingCta(
        'Questions About School Policies or Boarding Welfare?',
        'Contact the Office of the Headteacher or schedule a family visit at Nsaggu Campus.'
      ),
    ],
  }),

  /* ========================================================================
   * 6. UNIFORM & SCHOLASTIC STORE (SPIRIT SHOP)
   * ====================================================================== */
  'spirit-shop': page({
    title: 'Uniform & Scholastic Store',
    banner: {
      title: 'Uniform &amp; Scholastic Store',
      desc: 'Official forest-green and amber-orange uniforms, Tahfeedh attire, CAPE house kits, Madiinah Mushafs, and reporting-day supplies.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Campus Bursar Store') +
            p(
              'All school uniforms, house jerseys, and approved Qur’an study texts are issued directly through our Nsaggu Campus store so fabrics, colours, and editions remain 100% consistent.'
            ) +
            p('<strong>Store Hours:</strong><br>Mon – Sun, 8:00 AM – 5:00 PM<br>Nsaggu Campus Bursar Desk') +
            quickMenu(
              [
                ['Uniform Guide', '/uniforms'],
                ['2027 School Fees', '/school-fees'],
                ['Requirements &amp; Buy-Out', '/requirements-and-buy-out'],
                ['CAPE &amp; Four Houses', '/cape-and-sports'],
                ['SIS Parent Portal', '/parent-portal'],
              ],
              'Family Store Links'
            ),
          h(2, 'Official 2027 Uniform &amp; Scholastic Packages') +
            p(
              'Reserve uniform sets, extra hijabs or kanzus, CAPE house sports kits, or the complete Term 1 Requirements Cash Buy-Out ahead of reporting weekend so your child’s items are packed and ready for fitting at Nsaggu Campus.'
            ) +
            table(
              ['Official Store Package / Item', 'Description', 'Official Rate (UGX)'],
              [
                ['Day Scholar Complete Uniform Set', 'Official forest-green &amp; amber-orange uniform set (Nursery – P.5 Day)', 'UGX 190,000'],
                ['Boarding Scholar Complete Uniform Set', 'Full multi-day forest-green &amp; orange uniform rotation (Nursery – P.7 Boarding)', 'UGX 240,000'],
                ['Full-Time Tahfeedh Uniform Set (Boys)', '2 orange class kanzus, 2 white caps &amp; under-trousers, 2 casual tunics, sportswear set, stockings &amp; jacket', 'UGX 250,000'],
                ['Full-Time Tahfeedh Uniform Set (Girls)', '2 orange class dresses, 2 green casual dresses, 2 jilbabs (white &amp; green), sportswear set &amp; stockings', 'UGX 250,000'],
                ['Holy Qur’an (Madiinah Print) &amp; Yasarnah', 'Standardized Madiinah Mushaf (UGX 10,000) + Pakistan-printed Yasarnah (UGX 5,000)', 'UGX 15,000'],
                ['Six Classical Tahfeedh Mutuun Book Set', 'Kitaabu Tawheed, Arba’uuna Nawawiyyah, Umdatul Ahkaam, Buluughul Maraam, Mutuuni &amp; Usuul Thalaatha', 'UGX 50,000'],
                ['Optional Requirements Cash Buy-Out', 'Full termly scholastic, stationery &amp; hygiene supply bundle by class level', 'UGX 210,000 – 568,000'],
              ],
              'Jiddah Islamic Schools Official Campus Store Catalogue (2027)'
            )
        )
      ),

      area(
        'gray-light',
        split(
          IMG.assembly,
          'Jiddah Islamic Schools learners wearing smart forest-green and amber-orange uniforms during morning assembly',
          h(3, 'CAPE House Jerseys &amp; Boarding Colour Standards') +
            list([
              '<strong>Primary Identity:</strong> Vibrant amber-orange tops and modest hijabs paired with deep forest-green skirts or trousers.',
              '<strong>Four CAPE Sports Houses:</strong> Blue (Al-Bahr), Green (Al-Rayan), Red (Al-Fajr), and Orange (Al-Shams) team kits.',
              '<strong>Boarding Bedding Standards:</strong> Light blue sheets &amp; round mosquito net (boys) · Light pink sheets &amp; round mosquito net (girls).',
              '<strong>Name-Tag Labelling:</strong> Parents are advised to label every garment and shoe neatly prior to boarding check-in.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),

      area(
        'white',
        orthodoxForm({
          id: 'uniformOrderForm',
          title: 'Pre-Order Uniforms, House Kits or Buy-Out Bundle',
          intro:
            'Submit your child’s sizing and item preferences below so our Campus Store can prepare your fitting packet for collection at the Bursar’s Office.',
          submitLabel: 'Submit Uniform Pre-Order',
          fields: [
            { id: 'un_parent', label: 'Parent / Guardian Name', placeholder: 'Full Name', required: true },
            { id: 'un_phone', label: 'Telephone Number', type: 'tel', placeholder: '+256 7XX XXX XXX', required: true },
            { id: 'un_email', label: 'Email Address', type: 'email', placeholder: 'parent@example.com', required: true },
            { id: 'un_learner', label: 'Learner Full Name &amp; Class', placeholder: 'e.g., Bilal Mugisha · P.4', required: true },
            {
              id: 'un_pkg',
              label: 'Primary Package',
              type: 'select',
              required: true,
              options: [
                'Day Scholar Uniform Package (UGX 190,000)',
                'Boarding Scholar Uniform Package (UGX 240,000)',
                'Tahfeedh Boys Uniform Set (UGX 250,000)',
                'Tahfeedh Girls Uniform Set (UGX 250,000)',
                'Madiinah Qur’an, Yasarnah & Mutuun Books',
                'Complete Requirements Cash Buy-Out Bundle',
              ],
            },
            {
              id: 'un_size',
              label: 'Approximate Age / Size Band',
              type: 'select',
              required: true,
              options: ['Ages 3–5 (Nursery)', 'Ages 6–8 (Lower Primary)', 'Ages 9–11 (Middle Primary)', 'Ages 12–14 (Upper Primary / Candidate)', 'Ages 14–17 (Tahfeedh Senior)'],
            },
            { id: 'un_notes', label: 'Additional Items or Collection Date', type: 'textarea', col: 'col-12', placeholder: 'Add extra hijabs, sweater size, CAPE house colour, or planned campus pickup date.' },
          ],
        })
      ),
    ],
  }),

  /* ========================================================================
   * 7. CAMPUS PHOTO ALBUMS (REAL 2026 JIDDAH LIGHTBOX GALLERIES!)
   * ====================================================================== */
  'photo-albums': page({
    title: 'Campus Photo Albums',
    banner: {
      title: 'Campus Photo Albums',
      desc: 'Authentic moments from Nsaggu Campus — architecture, morning assembly, Early Childhood learning, CAPE swimming, Ramadhan Iftar, and Graduation.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        h(2, 'Campus Architecture, Assembly &amp; Daily Life', true) +
          p(
            'Click any photograph below to open full-screen lightbox view across our real 2026 Nsaggu Campus collections.',
            true
          ) +
          spacer(16) +
          gallery([
            { src: IMG.campusSky, alt: 'Jiddah Islamic Nursery and Primary School campus block under clear Wakiso skies' },
            { src: IMG.facade, alt: 'Jiddah Islamic Schools main building facade and paved courtyard at Nsaggu' },
            { src: IMG.courtyard, alt: 'Morning activity across the paved assembly courtyard at Nsaggu Campus' },
            { src: IMG.assembly, alt: 'Scholars gathered in forest-green and amber-orange uniforms during assembly' },
            { src: IMG.assemblyLineup, alt: 'Orderly morning assembly lines across Primary classes at Nsaggu' },
            { src: IMG.podium, alt: 'Student prefect delivering an address at the Jiddah Islamic Schools podium' },
            { src: IMG.van, alt: 'Official Jiddah Islamic Schools transport van serving Wakiso and Nakawuka Road routes' },
            { src: IMG.roadmap, alt: 'Official Jiddah Islamic Schools directional road map from Natete and Busega to Nsaggu' },
          ])
      ),

      area(
        'gray-light',
        h(2, 'Nursery ECD, CAPE Swimming &amp; Ramadhan Iftar', true) +
          p(
            'Joyful early-years learning, supervised aquatic fitness under CAPE, and shared campus Ramadhan blessings.',
            true
          ) +
          spacer(16) +
          gallery([
            { src: IMG.nurseryCircle, alt: 'Nursery and Early Childhood learners participating in a guided learning circle' },
            { src: IMG.nurseryTeacher, alt: 'Dedicated Jiddah teacher guiding young scholars during classroom instruction' },
            { src: IMG.nurseryPlay, alt: 'Early Childhood learners enjoying structured play-based discovery on campus' },
            { src: IMG.swimPool, alt: 'Wide view of Jiddah Islamic Schools CAPE swimming session' },
            { src: IMG.swimLesson, alt: 'Supervised swimming and water-safety coaching under the 2027 CAPE programme' },
            { src: IMG.iftarFruits, alt: 'Fresh fruits and refreshments prepared for campus Ramadhan Iftar sharing' },
            { src: IMG.iftarHall, alt: 'Scholars gathering peacefully inside the campus hall for Ramadhan Iftar' },
            { src: IMG.quran, alt: 'Holy Qur’an prepared for daily Yasarnah, recitation, and Tahfeedh circles' },
          ])
      ),

      area(
        'white',
        h(2, 'Class of 2026 Graduation &amp; Honours Celebration', true) +
          p(
            'Celebrating our graduating scholars, proud families, and educators at Nsaggu Campus.',
            true
          ) +
          spacer(16) +
          gallery([
            { src: IMG.grad2026, alt: 'Class of 2026 Graduation celebration at Jiddah Islamic Schools' },
            { src: IMG.gradBanner, alt: 'Jiddah Islamic Schools 2026 ceremonial graduation backdrop and stage' },
            { src: IMG.gradProcession, alt: 'Graduating scholars walking in ceremonial procession before parents and guests' },
            { src: IMG.facade, alt: 'Nsaggu Campus grounds welcoming families on celebration day' },
          ])
      ),

      closingCta(
        'See Nsaggu Campus With Your Own Eyes',
        'Schedule a weekday family tour or begin your child’s 2027 admission online.'
      ),
    ],
  }),

  /* ========================================================================
   * 8. CAMPUS MASJID & WAQF ENDOWMENT (LINKED FROM /support!)
   * ====================================================================== */
  'masjid-endowment': page({
    title: 'Campus Masjid & Waqf Endowment',
    banner: {
      title: 'Masjid &amp; Waqf Fund',
      desc: 'Sadaqah Jariyah for generations — partner in sustaining our Campus Masjid, Orphans Bursary, Tahfeedh Mushaf Library, and ICT Wing.',
      img: BANNER.faith,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Ongoing Charity') +
            p(
              '<span lang="ar" dir="rtl" class="jbArabic">«إِذَا مَاتَ الإِنْسَانُ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ»</span><br><em>“When a person passes away, their deeds end except for three: ongoing charity, beneficial knowledge, or a righteous child who prays for them.” (Sahih Muslim)</em>'
            ) +
            quickMenu(
              [
                ['Events &amp; Support Launchpad', '/support'],
                ['Orphans Bursary Fund', '/orphans-bursary'],
                ['Faith &amp; Tarbiyah', '/faith'],
                ['Full-Time Tahfeedh', '/tahfeedh'],
                ['ICT &amp; Library', '/ict-and-library'],
                ['Board &amp; Governance', '/board-of-governors'],
              ],
              'Giving &amp; Stewardship'
            ),
          h(2, 'Investing in Beneficial Knowledge at Nsaggu') +
            p(
              'Every pillar of Jiddah Islamic Schools — five daily prayers in congregation, Tahfeedh scholars memorizing 30 Juz of the Holy Qur’an, orphaned learners studying with dignity, and Primary 7 candidates mastering UNEB examinations — is strengthened by generous parents, alumni, and Muslim philanthropists across Uganda and the diaspora.'
            ) +
            fourCol([
              callout(
                '<h4>Campus Masjid &amp; Wudhu Care</h4><p>Supporting prayer-hall carpets, audio clarity, ablution water systems, and daily Ramadhan Suhoor &amp; Iftar hospitality.</p>',
                'forest'
              ),
              callout(
                '<h4>Orphans Bursary Sponsorship</h4><p>Directly underwriting tuition, uniforms, and boarding care for deserving orphaned scholars verified via NIRA documentation.</p>',
                'gold'
              ),
              callout(
                '<h4>Tahfeedh Mushaf &amp; Mutuun Library</h4><p>Equipping Hifdh learners with Madiinah-printed Holy Qur’an copies, Yasarnah primers, and the six classical Islamic Mutuun.</p>',
                'mint'
              ),
              callout(
                '<h4>ICT &amp; Clean-Water Infrastructure</h4><p>Expanding student computer workstations, library readers, solar security lighting, and clean campus water storage.</p>',
                'mint'
              ),
            ])
        )
      ),

      area(
        'gray-light',
        h(2, 'Suggested Sadaqah Jariyah &amp; Sponsorship Tiers', true) +
          spacer(16) +
          table(
            ['Giving Initiative', 'Impact Description', 'Suggested Contribution'],
            [
              ['Mushaf &amp; Classical Books Pack', 'Provides 10 Madiinah Holy Qur’an copies &amp; Yasarnah primers for new scholars', 'UGX 150,000'],
              ['Ramadhan Campus Iftar Sponsorship', 'Supports a shared evening Iftar &amp; fresh fruit meal for boarding scholars', 'UGX 500,000'],
              ['One-Term Orphan Day Scholarship', 'Covers full term tuition, uniform &amp; scholastic supplies for an orphaned learner', 'UGX 550,000'],
              ['One-Term Orphan Boarding / Tahfeedh Scholarship', 'Covers full residential tuition, meals, bedding &amp; study texts for one term', 'UGX 1,100,000'],
              ['ICT Workstation or Masjid Waqf Partner', 'Funds a student computer workstation or contributes directly to Campus Masjid upgrades', 'UGX 2,000,000+'],
            ],
            'Transparent Waqf &amp; Scholarship Giving Tiers (Official Bursar Receipt Issued)'
          )
      ),

      area(
        'white',
        orthodoxForm({
          id: 'waqfPledgeForm',
          title: 'Register a Waqf Pledge or Orphan Scholarship Inquiry',
          intro:
            'Every endowment pledge is overseen transparently by the Board of Governors and School Bursar, with official receipts and termly impact briefings issued to donors.',
          submitLabel: 'Submit Giving Inquiry',
          fields: [
            { id: 'wq_name', label: 'Donor / Family / Organization Name', placeholder: 'Full Name or Organization', required: true },
            { id: 'wq_phone', label: 'Telephone Number', type: 'tel', placeholder: '+256 7XX XXX XXX', required: true },
            { id: 'wq_email', label: 'Email Address', type: 'email', placeholder: 'donor@example.com', required: true },
            {
              id: 'wq_fund',
              label: 'Designated Fund',
              type: 'select',
              required: true,
              options: [
                'Orphans Bursary Scholarship Fund',
                'Campus Masjid & Ramadhan Iftar Care',
                'Tahfeedh Mushaf & Classical Library',
                'ICT Lab & Clean-Water Infrastructure',
                'Where Most Needed (Board Discretion)',
              ],
            },
            { id: 'wq_amount', label: 'Intended Contribution (UGX or USD)', placeholder: 'e.g., UGX 550,000' },
            {
              id: 'wq_freq',
              label: 'Contribution Frequency',
              type: 'select',
              options: ['One-Time Sadaqah', 'Per Academic Term (3x/Year)', 'Annual Ramadhan Contribution'],
            },
            { id: 'wq_notes', label: 'Dedication or Message (Optional)', type: 'textarea', col: 'col-12', placeholder: 'Optional dedication in honour of a loved one or specific questions for the Bursar.' },
          ],
        })
      ),
    ],
  }),

  /* ========================================================================
   * 9. ALUMNI & GRADUATES NETWORK (7th PILLAR)
   * ====================================================================== */
  alumni: page({
    title: 'Graduates & Alumni Network',
    banner: {
      title: 'Graduates &amp; Alumni',
      desc: 'Once a Jiddah scholar, always part of the Jiddah family — celebrating our P.7 and Tahfeedh graduates across Uganda’s leading secondary schools and beyond.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Always a Jiddah Scholar') +
            p(
              'Through our “Parent Teachers” mentorship and secondary school follow-up, Jiddah stays connected with graduates long after P.7 UNEB PLE and Tahfeedh Khatm.'
            ) +
            quickMenu(
              [
                ['Parents &amp; Family Hub', '/parents'],
                ['Academic Results &amp; Placement', '/academic-results'],
                ['Community Events', '/community-events'],
                ['Campus Photo Albums', '/photo-albums'],
                ['Masjid &amp; Waqf Fund', '/masjid-endowment'],
                ['Events &amp; Support Hub', '/support'],
              ],
              'Alumni &amp; Families'
            ),
          h(2, 'Carrying Taqwa &amp; Excellence Into Secondary School and Life') +
            p(
              'The true measure of a primary school is not merely the certificate earned in Primary 7, but the character, resilience, and devotion a young Muslim carries into Senior 1 through Senior 6, university, and adult service. Guided by our motto <em>“Strive For Life And Here After”</em>, Jiddah alumni advance into respected Islamic and national secondary schools across Uganda as confident leaders, disciplined students, and proud ambassadors of Nsaggu Campus.'
            ) +
            stats([
              { n: '98%', label: 'First-Choice Secondary Placement Readiness' },
              { n: 'Dual', label: 'P.6 IPLE + P.7 UNEB PLE Credentials' },
              { n: '30 Juz', label: 'Tahfeedh Graduates Leading Community Prayers' },
              { n: '100%', label: 'Mentored Through “Parent Teachers” Follow-Up' },
            ])
        )
      ),

      area(
        'gray-light',
        split(
          IMG.grad2026,
          'Jiddah Islamic Schools Class of 2026 Graduation and Honours Celebration',
          h(3, 'Ways Alumni Stay Involved at Nsaggu') +
            list([
              '<strong>Careers Day Mentorship:</strong> Return on Visitation &amp; Careers Day (Saturday, 27 March 2027) to inspire Upper Primary candidates.',
              '<strong>Secondary Transition Coaching:</strong> Share practical study habits and boarding resilience tips with outgoing P.6 and P.7 scholars.',
              '<strong>Ramadhan &amp; Graduation Gatherings:</strong> Join annual Campus Iftar evenings and Top Class / Tahfeedh graduation celebrations.',
              '<strong>Give Back Through Sadaqah Jariyah:</strong> Partner in the Orphans Bursary or Tahfeedh Mushaf Library for the next generation.',
            ]) +
            buttons(
              [
                { label: 'View 2026 Graduation Photos', href: '/photo-albums' },
                { label: 'Support Orphans Bursary', href: '/masjid-endowment', outline: true },
              ],
              'Left'
            ),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),

      area(
        'white',
        orthodoxForm({
          id: 'alumniConnectForm',
          title: 'Join the Jiddah Alumni Directory &amp; Newsletter',
          intro:
            'Former pupils and parents of Jiddah graduates are warmly invited to update their contact details and current secondary school, university, or profession.',
          submitLabel: 'Join Alumni Network',
          fields: [
            { id: 'al_name', label: 'Graduate Full Name', placeholder: 'Full Name', required: true },
            { id: 'al_year', label: 'P.7 or Tahfeedh Graduation Year', placeholder: 'e.g., 2024 / 2026', required: true },
            { id: 'al_email', label: 'Email Address (Graduate or Parent)', type: 'email', placeholder: 'name@example.com', required: true },
            { id: 'al_phone', label: 'Telephone Number', type: 'tel', placeholder: '+256 7XX XXX XXX', required: true },
            { id: 'al_school', label: 'Current Secondary School / University / Profession', placeholder: 'e.g., Kawempe Muslim S.S. / Makerere University', col: 'col-12' },
            { id: 'al_note', label: 'Share an Update or Volunteer Interest', type: 'textarea', col: 'col-12', placeholder: 'Let your former teachers know how you are doing or if you would like to speak at Careers Day.' },
          ],
        })
      ),
    ],
  }),
};
