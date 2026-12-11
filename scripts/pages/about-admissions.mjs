import {
  tag, content, h, p, list, spacer, divider, image, button, buttons,
  area, sidebar, threeCol, fourCol, twoCol, split,
  accordion, scrollCards, carousel, team, gallery,
  quickMenu, table, stats, callout, mapCard, page,
} from '../lib/blocks.mjs';
import { IMG, BANNER } from '../lib/images.mjs';

const WA_HREF = 'https://wa.me/256745527821';
const WA_LINK = `<a href="${WA_HREF}" target="_blank" rel="noopener noreferrer">+256 745 527 821</a>`;

const ABOUT_MENU = [
  ['About Jiddah', '/about-jiddah'],
  ['Mission, Vision &amp; Values', '/mission-vision-values'],
  ['Headteacher’s Welcome', '/headteachers-welcome'],
  ['Leadership &amp; Staff', '/staff-directory'],
  ['Campus &amp; Facilities', '/campus-and-facilities'],
  ['Find Us in Nsaggu', '/find-us'],
  ['School News', '/news'],
  ['Term Calendar', '/calendar'],
];

const ADMISSIONS_MENU = [
  ['Admissions Overview', '/admissions'],
  ['Apply Online', '/apply'],
  ['School Fees', '/school-fees'],
  ['Requirements &amp; Buy-Out', '/requirements-and-buy-out'],
  ['Orphans Bursary', '/orphans-bursary'],
  ['Book a Visit', '/visit-jiddah'],
  ['Transport Zones', '/transport-zones'],
  ['Admissions FAQ', '/admissions-faq'],
];

const LANDMARKS = [
  'Natete (off Kampala – Masaka Road)',
  'Kinawa',
  'Kasenge (junction toward Buddo)',
  'Nkungutale (past Nkungulutale Primary School)',
  'Nsaggu (along Nakawuka Road)',
  'Turn toward Munkabira — Jiddah Islamic Nursery &amp; Primary School',
];

const closingCta = (heading, text, bg = 'gray-light') =>
  area(
    bg,
    h(2, heading, true) +
      p(text, true) +
      buttons([
        { label: 'Apply for 2027', href: '/apply' },
        { label: 'Book a Visit', href: '/visit-jiddah', outline: true },
        { label: 'Contact Us', href: '/contact-us', style: 'btnDark' },
      ]),
    'Medium'
  );

const newsPost = ({ title, date, badge, img, alt, bodyHtml, ctaLabel, ctaHref }) =>
  `<div class="postsItem"><div class="postsItemWrap">` +
  h(5, `${title} ${badge}`) +
  `<div class="mwPageBlock Include"><div class="blockContents"><div class="twoCol row ">` +
  `<div class="twoColLeft col-lg-4"><div class="mwPageArea">${image(img, alt)}<div class="Clear"></div></div></div>` +
  `<div class="twoColRight col-lg-8"><div class="mwPageArea">` +
  content(`<p><em>${date}</em><br>${bodyHtml}</p>`) +
  button(ctaLabel, ctaHref, { align: 'Left' }) +
  `<div class="Clear"></div></div></div>` +
  `</div></div></div>` +
  `</div></div>` +
  divider();

const simplePostList = (items) =>
  `<div class="mwPageBlock BlogsPosts"><div class="blockContents"><div class="postsList simple"><div class="postsListWrap">${items
    .map(
      (item) =>
        `<div class="postsItem"><div class="postsItemWrap"><p><a href="${item.href}">${item.title}</a></p><p class="small">${item.date}${item.note ? ` — ${item.note}` : ''}</p></div></div>`
    )
    .join('')}</div></div></div></div>`;

export default {
  /* ========================================================================
   * 1. ABOUT JIDDAH (Hub)
   * ====================================================================== */
  'about-jiddah': page({
    title: 'About Jiddah Islamic Schools',
    banner: {
      title: 'About Jiddah',
      desc: 'An integrated Nursery, Primary (Day &amp; Boarding), and Full-Time Tahfeedh community at Nsaggu along Nakawuka Road — keeping every child’s interest, safety and happiness central.',
      img: BANNER.about,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'The Jiddah Difference') +
            p(
              'Jiddah Islamic Nursery and Primary School unites Uganda’s NCDC secular curriculum with structured Islamic Theology and Qur’an memorization under the motto <em>“Strive For Life And Here After.”</em>'
            ) +
            quickMenu(ABOUT_MENU, 'Explore About'),
          h(2, 'Raising Learners for This Life and the Hereafter') +
            p(
              'Situated in Nsaggu along Nakawuka Road in Wakiso District, Jiddah serves families across Wakiso and Greater Kampala seeking strong primary academics rooted in daily Salah, Qur’an fluency, and respectful Islamic Adab.'
            ) +
            scrollCards([
              {
                title: 'Mission, Vision &amp; Values',
                html: 'Anchored in our motto <em>“Strive For Life And Here After”</em> and five core values: God Fearing, Quality Education, Academic Excellence, Transparency, and Self-Reliance. <a href="/mission-vision-values">Read our ethos</a>.',
                img: IMG.facade,
              },
              {
                title: 'Headteacher’s Welcome',
                html: 'Read our school welcome note and discover how our “Parent Teachers” guide every child’s learning and conduct. <a href="/headteachers-welcome">Read welcome message</a>.',
                img: IMG.courtyard,
              },
              {
                title: 'Leadership &amp; Staff',
                html: 'Meet the administrative roles overseeing academics, theology, school finances, and residential boarding care. <a href="/staff-directory">View directory</a>.',
                img: IMG.books,
              },
              {
                title: 'Campus &amp; Facilities',
                html: 'Explore our primary classroom blocks, assembly courtyard, on-campus mosque worship schedule, supervised dormitories, and 2027 CAPE play spaces. <a href="/campus-and-facilities">Tour facilities</a>.',
                img: IMG.classroom,
              },
              {
                title: 'Find Us in Nsaggu',
                html: 'Follow the Natete to Munkabira landmarks along Nakawuka Road and connect directly on Principal WhatsApp. <a href="/find-us">View directions</a>.',
                img: IMG.gate,
              },
            ]) +
            h(3, 'Every child’s interest, safety and happiness remain central to everything we do.', true)
        )
      ),

      area(
        'gray-dark',
        sidebar(
          content(`<h3>Our Story &amp; Foundation</h3><p>${tag('OQ-08')}</p>`),
          content(
            `<p>${tag('OQ-08')} <strong>Sample School History (Est. [year]):</strong> Jiddah Islamic Nursery and Primary School was established in [year] to offer families in Wakiso and Greater Kampala a trusted primary school where Ugandan national curriculum mastery grows hand in hand with Islamic character.</p>` +
              `<p>From Early Childhood Nursery through Primary 7 — and through our dedicated residential Tahfeedh track — learners grow within a calm, structured routine supported by educators who serve as “Parent Teachers.”</p>`
          ) +
            threeCol([
              content(
                '<h4>Integrated NCDC &amp; Theology</h4><p>Strong Ugandan primary education alongside Yasarnah, Qur’an, Aqeedah, Adab, and Hadith — preparing candidates for both P.6 IPLE and P.7 UNEB PLE.</p>'
              ),
              content(
                '<h4>Day, Boarding &amp; Tahfeedh</h4><p>Flexible Day and Boarding pathways from Nursery to P.5, dedicated P.6–P.7 boarding for candidate focus, and a Full-Time Residential Tahfeedh programme.</p>'
              ),
              content(
                '<h4>Safe Residential Care</h4><p>Balanced campus meals supported by our zero-external-snacks safety rule, overnight dormitory security lighting, and attentive warden supervision.</p>'
              ),
            ])
        )
      ),

      area(
        'gray-light',
        h(2, 'Jiddah at a Glance', true) +
          stats([
            { n: 'Nursery – P.7', label: 'Day &amp; Boarding + Full-Time Tahfeedh' },
            { n: '5', label: 'Daily Congregational Prayers &amp; Adhkar' },
            { n: '—', label: 'UNEB PLE Division 1 Rate', tag: tag('OQ-09') },
            { n: 'Est. [year]', label: 'School Founding Year', tag: tag('OQ-08') },
          ])
      ),

      area(
        'white',
        split(
          IMG.courtyard,
          'Wide rear view of Jiddah Islamic Schools assembly courtyard and primary classroom block',
          content(
            '<h3>Why Families Choose Nsaggu Campus</h3>' +
              '<p>Located off Kampala–Masaka Road along Nakawuka Road, our campus combines disciplined classroom teaching with clear communication and practical life skills.</p>'
          ) +
            list([
              'Dual examination preparation: P.6 IPLE and P.7 UNEB PLE candidate pathways.',
              'Full-Time Tahfeedh memorizing the Holy Qur’an and six classical Islamic texts.',
              '2027 CAPE enrichment: Swimming, Football, Netball, Fire Safety, and Running.',
              'Orphans Bursary pathway reviewed with dignity and NIRA documentation.',
            ]) +
            button('Explore Campus &amp; Facilities', '/campus-and-facilities', { align: 'Left' }),
          { imageFirst: false, bg: 'white' }
        ),
        'Small'
      ),

      area(
        'primary',
        h(3, 'Explore Every Corner of School Life', true) +
          carousel([
            {
              title: 'Academics Overview',
              img: IMG.classroom,
              href: '/academics',
              desc: '<p>NCDC Nursery and Primary progression integrated with daily Islamic Studies.</p>',
            },
            {
              title: 'Full-Time Tahfeedh',
              img: IMG.quran,
              href: '/tahfeedh',
              desc: '<p>Dedicated residential Qur’an memorization and six classical sciences texts.</p>',
            },
            {
              title: 'Daily Programme',
              img: IMG.notebooks,
              href: '/daily-programme',
              desc: '<p>Structured 04:00 AM – 10:00 PM boarding routine balancing Salah, class, and rest.</p>',
            },
            {
              title: '2027 Admissions',
              img: IMG.facade,
              href: '/admissions',
              desc: '<p>Clear entry steps, interviews from 11 January 2027, fees, and transport routes.</p>',
            },
          ])
      ),

      closingCta(
        'Begin Your Family’s Journey at Jiddah',
        'Speak with the Principal’s office on WhatsApp or schedule a campus visit along Nakawuka Road.'
      ),
    ],
  }),

  /* ========================================================================
   * 2. MISSION, VISION & VALUES
   * ====================================================================== */
  'mission-vision-values': page({
    title: 'Mission, Vision & Core Values',
    banner: {
      title: 'Mission, Vision &amp; Values',
      desc: '“Strive For Life And Here After” — the official guiding identity of Jiddah Islamic Nursery and Primary School.',
      img: BANNER.about,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Our Institutional Anchor') +
            p(
              '<span lang="ar" dir="rtl" class="jbArabic">«رَبِّ زِدْنِي عِلْمًا»</span><br><em>Qur’an 20:114 — “My Lord, increase me in knowledge.”</em>'
            ) +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          h(2, 'Vision &amp; Mission Statements') +
            p(
              'Published verbatim from Jiddah Islamic Schools’ official brochure, our Vision and Mission keep every academic decision grounded in child safety, happiness, and balanced growth.'
            ) +
            twoCol(
              callout(
                '<h3>Our Vision</h3><p>To be one of the leading primary schools in the region combining academic, skills and extra-curricular activities.</p>',
                'forest'
              ),
              callout(
                '<h3>Our Mission</h3><p>To ensure that every child’s needs are met by keeping children’s interest, safety and happiness central to everything we do.</p>',
                'gold'
              )
            )
        )
      ),

      area(
        'gray-light',
        h(2, 'Our Five Core Values', true) +
          p(
            'Every learner, teacher, matron, and parent upholds five shared commitments across classrooms, dormitories, and assembly:',
            true
          ) +
          threeCol([
            callout(
              '<h4>1. God Fearing</h4><p>Grounding every daily action in Taqwa, five congregational prayers, morning and evening Adhkar, and gentle Islamic Adab.</p>',
              'mint'
            ),
            callout(
              '<h4>2. Quality Education</h4><p>Delivering strong NCDC Early Childhood, Lower Primary, and Upper Primary foundations paired with structured Theology.</p>',
              'mint'
            ),
            callout(
              '<h4>3. Academic Excellence</h4><p>Disciplined study habits and calm evening preps preparing learners thoroughly for P.6 IPLE and P.7 UNEB PLE.</p>',
              'mint'
            ),
          ]) +
          spacer(24) +
          twoCol(
            callout(
              '<h4>4. Transparency</h4><p>Clear termly parent circulars, upfront fee schedules, requirements buy-out options, and open communication with families.</p>',
              'gold'
            ),
            callout(
              '<h4>5. Self-Reliance</h4><p>Cultivating personal hygiene, time management, practical 2027 CAPE life skills, and responsible leadership from an early age.</p>',
              'gold'
            )
          )
      ),

      area(
        'gray-dark',
        sidebar(
          h(3, 'Our “Parent Teachers” Ethos'),
          content(
            '<p>In our school circulars, Jiddah describes our staff as <strong>“Parent Teachers”</strong> — educators who combine academic discipline with genuine parental care, daily prayer leadership, and respectful character mentoring.</p>'
          ) +
            list([
              'Morning Aqeedah and Adab lessons from 04:50 AM to 05:50 AM before secular periods begin.',
              'Five daily prayers in congregation with structured morning and evening mosque Adhkar.',
              'Overnight dormitory security lighting and teacher-on-duty supervision across all transitions.',
              'Strict zero-external-snacks rule protecting every boarding child’s nutrition and health.',
            ])
        )
      ),

      area(
        'white',
        content(
          `<h2 style="text-align:center;">How Our Values Come Alive Each Term</h2><p style="text-align:center;">${tag('OQ-17')} Illustrative classroom and pastoral examples below — detailed subject-by-subject pedagogical guides are pending confirmation from school administration.</p>`
        ) +
          fourCol([
            content(
              '<h5>Classroom Focus</h5><p>Teachers track reading fluency, arithmetic confidence, and neat workbook habits from Baby Class through P.7.</p>'
            ),
            content(
              '<h5>Worship &amp; Qur’an</h5><p>Daily Yasarnah, Qur’an recitation, and Hadith circles help children build natural love for revelation.</p>'
            ),
            content(
              '<h5>CAPE Life Skills</h5><p>Swimming, football, netball, fire safety, and running encourage teamwork, physical fitness, and composure.</p>'
            ),
            content(
              '<h5>Compassion &amp; Access</h5><p>Our Orphans Bursary pathway and Ramadhan care programme reflect community care for every child.</p>'
            ),
          ])
      ),

      area(
        'primary',
        h(2, '“Strive For Life And Here After”', true) +
          p(
            'Education at Jiddah unites readiness for Uganda’s national examinations with sincere devotion to Allah and respectful service to parents and community.',
            true
          ) +
          buttons([
            { label: 'Explore Faith &amp; Tarbiyah', href: '/faith', style: 'btnWhite' },
            { label: 'Academics Overview', href: '/academics', style: 'btnWhite', outline: true },
          ])
      ),

      closingCta(
        'See Our Values in Practice at Nsaggu Campus',
        'Plan a weekday campus visit or reach the Principal’s WhatsApp desk with your questions.'
      ),
    ],
  }),

  /* ========================================================================
   * 3. HEADTEACHER'S WELCOME
   * ====================================================================== */
  'headteachers-welcome': page({
    title: 'Headteacher’s Welcome',
    banner: {
      title: 'Headteacher’s Welcome',
      desc: 'A warm welcome to parents and guardians considering Jiddah Islamic Schools for Nursery, Primary, or Full-Time Tahfeedh.',
      img: BANNER.about,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Office of the Headteacher') +
            p('Guidance for prospective and returning families at Nsaggu Campus along Nakawuka Road.') +
            callout(
              `<strong>Admissions &amp; Parent Desk</strong><br>Principal WhatsApp: ${WA_LINK}<br>Interviews: Mon – Fri, 8:00 AM – 5:00 PM<br>Nsaggu, Nakawuka Road, Wakiso`,
              'mint'
            ) +
            spacer(16) +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          content(
            `<p>${tag('OQ-08', 'sample', 'Sample — Headteacher to provide')}</p>` +
              '<h2>Welcome to Our School Community</h2>' +
              '<p><span lang="ar" dir="rtl" class="jbArabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span> — In the name of Allah, the Most Gracious, the Most Merciful. <span lang="ar" dir="rtl" class="jbArabic">الْحَمْدُ لِلَّهِ</span>, all praise is due to Allah, and peace and blessings upon His Messenger.</p>' +
              '<p>Choosing a primary school is one of the most consequential decisions a family makes. At Jiddah Islamic Nursery and Primary School, we recognise the trust parents place in us when they send their sons and daughters to Nsaggu — whether as Day scholars returning home each afternoon or as Boarding and Tahfeedh scholars living in our care.</p>' +
              '<p>Our mission places each child’s interest, safety, and happiness at the centre of daily school life. Across Nursery, Lower Primary, and Upper Primary, our teachers strive to nurture fluent readers, confident thinkers, and disciplined candidates ready for P.6 IPLE and P.7 UNEB PLE. Alongside strong national academics, our timetable protects time for the five daily congregational prayers, morning Aqeedah and Adab, Yasarnah, and Qur’an memorization.</p>' +
              '<p>We invite you to visit our campus, speak directly with our team, review our circulars openly, and see how a calm, God-fearing environment helps young learners flourish for this life and the Hereafter.</p>'
          )
        )
      ),

      area(
        'gray-light',
        h(2, 'Core Commitments to Every Family', true) +
          threeCol([
            callout(
              '<h4>Parent Teachers Partnership</h4><p>Educators and boarding caregivers mentor learners with both firm academic standards and parental warmth.</p>',
              'mint'
            ),
            callout(
              '<h4>Structured Safety &amp; Nutrition</h4><p>Balanced campus meals, strict zero-external-snacks rules, and supervised residential routines protect learner wellbeing.</p>',
              'mint'
            ),
            callout(
              '<h4>Open Parent Communication</h4><p>Advance term circulars, Visitation &amp; Careers Day, and direct WhatsApp access keep families informed without surprises.</p>',
              'mint'
            ),
          ])
      ),

      area(
        'gray-dark',
        split(
          IMG.courtyard,
          'Wide rear view of Jiddah Islamic Primary classroom block and paved assembly courtyard',
          content(
            '<h3>Term 1 2027 Intake &amp; Reporting Schedule</h3>' +
              '<p>Admissions interviews open Monday, 11 January 2027 (8:00 AM – 5:00 PM) at Nsaggu Campus. Boarding scholars report 30 – 31 January 2027, and Day scholars begin classes Monday, 1 February 2027.</p>'
          ) + button('View Admissions Overview', '/admissions', { style: 'btnWhite', align: 'Left' }),
          { imageFirst: true, bg: 'gray-dark' }
        ),
        'Small'
      ),

      area(
        'white',
        h(2, 'Pending Official School Welcome &amp; History', true) +
          callout(
            `<p>${tag('OQ-08', 'sample', 'Sample — Headteacher to provide')}</p><p>The welcome message above is a generic placeholder block containing no signature or personal attribution. Before public launch, the Headteacher will provide the official approved welcome letter, confirmed founding year (Est. [year]), and school history.</p>`,
            'gold'
          )
      ),

      area(
        'gray-light',
        h(2, 'Practical Questions Before Your First Visit', true) +
          accordion([
            {
              title: 'What documents should families carry to an admissions interview?',
              html: '<p>Bring your child’s previous school report card (if transferring), a copy of their birth certificate, and passport-size photographs. Additional recommendations apply for Full-Time Tahfeedh and Orphans Bursary applicants.</p>',
            },
            {
              title: 'Why are Primary 6 and Primary 7 strictly Boarding classes?',
              html: '<p>P.6 candidates sit the national Islamic Primary Leaving Examination (IPLE) and P.7 candidates prepare for UNEB PLE. Boarding residency supports supervised evening preps from 07:10 PM to 10:00 PM.</p>',
            },
            {
              title: 'How can parents contact administration during the week?',
              html: `<p>Families can message or call the Principal’s monitored WhatsApp line (${WA_LINK}) Monday to Friday between 8:00 AM and 5:00 PM, or arrange an in-person visit at Nsaggu Campus.</p>`,
            },
          ])
      ),

      closingCta(
        'Visit Nsaggu Campus or Apply Online',
        'Meet our administration team in person or send an admissions inquiry directly to the Principal’s office.',
        'white'
      ),
    ],
  }),

  /* ========================================================================
   * 4. STAFF DIRECTORY
   * ====================================================================== */
  'staff-directory': page({
    title: 'Leadership & Staff Directory',
    banner: {
      title: 'Leadership &amp; Staff',
      desc: 'Administration, academic coordinators, theology tutors, and boarding caregivers serving at Jiddah Islamic Schools.',
      img: BANNER.about,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Our “Parent Teachers” Team') +
            p(
              'Jiddah’s staff work together across academics, theology, bursary administration, and residential care to uphold safety, Adab, and academic focus.'
            ) +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          h(2, 'School Administration &amp; Directory Status') +
            p(
              'Only the Headteacher / Principal name is verified from official school circulars. All other leadership, teaching, and pastoral role cards below remain neutral placeholders pending confirmed staff names, titles, bios, and approved portraits.'
            ) +
            callout(
              `<p>${tag('OQ-10')} <strong>Confirmation Pending:</strong> Administration will confirm names, short biographies, and approved portraits for Deputy Headteacher, Theology &amp; Tahfeedh, Bursar, Senior Matron, and section heads before launch.</p>`,
              'gold'
            )
        )
      ),

      area(
        'gray-light',
        h(2, 'School Administration', true) +
          p(
            'Core administrative offices guiding daily instruction, Islamic Tarbiyah, transparent finance, and residential safeguarding.',
            true
          ) +
          team([
            {
              name: 'Luqman Swaleh Ngobi',
              role: 'Headteacher / Principal',
              extra: `Verified name &amp; title from circulars · ${tag('OQ-10', 'tbc', 'Bio &amp; portrait TBC')}`,
            },
            {
              name: 'Name to confirm',
              role: 'Deputy Headteacher — Academics',
              extra: `NCDC curriculum &amp; P.7 UNEB PLE coordination · ${tag('OQ-10', 'tbc', 'Name &amp; portrait TBC')}`,
            },
            {
              name: 'Name to confirm',
              role: 'Director of Theology &amp; Tahfeedh',
              extra: `Yasarnah, Qur’an, P.6 IPLE &amp; six classical texts · ${tag('OQ-10', 'tbc', 'Name &amp; portrait TBC')}`,
            },
            {
              name: 'Name to confirm',
              role: 'School Bursar',
              extra: `Term fees, uniforms, buy-out &amp; Orphans Bursary · ${tag('OQ-10', 'tbc', 'Name &amp; portrait TBC')}`,
            },
            {
              name: 'Name to confirm',
              role: 'Senior Boarding Matron &amp; Warden',
              extra: `Dormitory care, meals &amp; zero-external-snacks rule · ${tag('OQ-10', 'tbc', 'Name &amp; portrait TBC')}`,
            },
          ])
      ),

      area(
        'white',
        h(2, 'Section &amp; Programme Leads', true) +
          p(
            `${tag('OQ-10')} Placeholder section roles below represent the instructional teams across Nursery, Primary, and CAPE enrichment.`,
            true
          ) +
          team([
            {
              name: 'Name to confirm',
              role: 'Nursery (ECD) Section Lead',
              extra: `Baby, Middle &amp; Top Class care · ${tag('OQ-10', 'tbc', 'Name to confirm')}`,
            },
            {
              name: 'Name to confirm',
              role: 'Lower Primary Coordinator (P.1 – P.3)',
              extra: `NCDC Thematic &amp; early literacy · ${tag('OQ-10', 'tbc', 'Name to confirm')}`,
            },
            {
              name: 'Name to confirm',
              role: 'Upper Primary Candidate Lead (P.4 – P.7)',
              extra: `Evening preps &amp; P.6/P.7 exams · ${tag('OQ-10', 'tbc', 'Name to confirm')}`,
            },
            {
              name: 'Name to confirm',
              role: 'CAPE &amp; Sports Coordinator',
              extra: `Swimming, football, netball, fire safety &amp; running · ${tag('OQ-10', 'tbc', 'Name to confirm')}`,
            },
          ])
      ),

      area(
        'gray-dark',
        h(2, 'Three Pillars of Staff Accountability', true) +
          threeCol([
            content(
              '<h4>Academic Supervision</h4><p>Coordinated lesson delivery across NCDC subjects, regular continuous assessment, and structured evening preps for boarding candidates.</p>'
            ),
            content(
              '<h4>Spiritual Mentorship</h4><p>Staff join learners in five daily prayers, morning and evening Adhkar, Qur’an circles, and respectful Adab coaching.</p>'
            ),
            content(
              '<h4>Boarding Vigilance</h4><p>Teachers on duty and residential wardens oversee every transition from 04:00 AM wake-up until 10:00 PM lights out.</p>'
            ),
          ])
      ),

      area(
        'white',
        h(2, 'Connecting With School Offices', true) +
          table(
            ['Office / Desk', 'Matters Handled', 'Contact Channel'],
            [
              [
                'Principal / Admissions Desk',
                'Admissions interviews, campus visits, Orphans Bursary inquiries, parent guidance',
                `WhatsApp ${WA_LINK} (Mon – Fri, 8:00 AM – 5:00 PM)`,
              ],
              [
                'Academics &amp; Theology Desk',
                'Class placement, P.6 IPLE, P.7 UNEB PLE, Full-Time Tahfeedh',
                'In person at Nsaggu Campus during interview hours',
              ],
              [
                'School Bursar’s Office',
                'Tuition statements, uniforms, requirements cash buy-out, transport zones',
                `Bursar line &amp; SchoolPay code pending ${tag('OQ-01', 'tbc', 'Phone TBC')} ${tag('OQ-06', 'tbc', 'SchoolPay TBC')}`,
              ],
            ]
          )
      ),

      closingCta(
        'Schedule a Meeting or Campus Tour',
        'Visit Nsaggu Campus Monday to Friday (8:00 AM – 5:00 PM) or connect via Principal WhatsApp.'
      ),
    ],
  }),

  /* ========================================================================
   * 5. CAMPUS & FACILITIES
   * ====================================================================== */
  'campus-and-facilities': page({
    title: 'Campus & Facilities',
    banner: {
      title: 'Campus &amp; Facilities',
      desc: 'Primary classroom blocks, assembly courtyard, mosque worship spaces, residential quarters, and outdoor CAPE grounds at Nsaggu.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Nsaggu Campus Environment') +
            p(
              'Located along Nakawuka Road in Wakiso District, our campus brings learning, prayer, dining, and boarding supervision within one compound.'
            ) +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          h(2, 'Designed Around Safety, Worship &amp; Study') +
            p(
              'Our verified 2026 campus photographs show the painted primary building facade and wide paved assembly courtyard where learners gather each day.'
            ) +
            image(
              IMG.facade,
              'Wide exterior view of Jiddah Islamic Schools main building facade and assembly courtyard at Nsaggu'
            )
        )
      ),

      area(
        'gray-light',
        split(
          IMG.courtyard,
          'Wide rear view of Jiddah Islamic Primary classroom block and paved assembly courtyard',
          content(
            '<h3>Classroom Blocks &amp; Assembly Courtyard</h3>' +
              '<p>Real 2026 wide campus photography captures our primary classroom block facing the open courtyard. The layout keeps Nursery, Lower Primary, Upper Primary, and Tahfeedh routines orderly and closely supervised.</p>'
          ) +
            list([
              'Clear sightlines across the paved assembly courtyard and classroom entrances.',
              'Dedicated schedule moving learners smoothly between prayer, secular lessons, and meals.',
              'Campus-wide ban on outside snacks and drinks protecting every child’s health.',
            ]) +
            button('Book a Campus Visit', '/visit-jiddah', { align: 'Left' }),
          { imageFirst: true, bg: 'gray-light' }
        ),
        'Small'
      ),

      area(
        'white',
        content(
          `<h2 style="text-align:center;">Facilities Overview &amp; Inventory</h2><p style="text-align:center;">${tag('OQ-18')} <strong>Sample Facilities Summary:</strong> Verified programmes rely on classrooms, an on-campus mosque, boarding dormitories, a school kitchen, and CAPE outdoor spaces. Exact room counts, capacities, library holdings, and facility specifications are pending school confirmation.</p>`
        ) +
          fourCol([
            callout(
              `<h4>Classrooms &amp; ECD</h4><p>${tag('OQ-18')}</p><p>Dedicated learning spaces for Nursery (Baby, Middle, Top), Lower Primary (P.1–P.3), and Upper Primary (P.4–P.7) candidates.</p>`,
              'mint'
            ),
            callout(
              `<h4>Campus Mosque</h4><p>${tag('OQ-18')}</p><p>Hosts five daily congregational prayers, morning and evening Adhkar, Aqeedah &amp; Adab sessions, and Qur’an circles.</p>`,
              'mint'
            ),
            callout(
              `<h4>Boarding Quarters</h4><p>${tag('OQ-18')}</p><p>Supervised dormitories locked promptly at 04:30 AM after morning wake-up, with overnight security lighting for safety.</p>`,
              'mint'
            ),
            callout(
              `<h4>Kitchen &amp; CAPE Grounds</h4><p>${tag('OQ-18')}</p><p>Clean campus kitchen preparing balanced meals (zero outside food allowed) plus grounds supporting Football, Netball, Running, Fire Safety, and Swimming.</p>`,
              'mint'
            ),
          ])
      ),

      area(
        'gray-dark',
        content(
          `<h2 style="text-align:center;">Campus Photography &amp; Visual Slots</h2><p style="text-align:center;">${tag('OQ-14')} Wide exterior campus shots are real 2026 photographs (zero student close-ups). Additional classroom, library, and Masjid interior views use editorial placeholders until consented school photography is supplied.</p>`
        ) +
          gallery([
            {
              src: IMG.facade,
              alt: 'Wide exterior view of Jiddah Islamic Schools main building facade at Nsaggu',
            },
            {
              src: IMG.courtyard,
              alt: 'Wide rear view of Jiddah Islamic Primary classroom block and paved courtyard',
            },
            {
              src: IMG.classroom,
              alt: 'Editorial placeholder showing sunlit wooden classroom desks',
            },
            {
              src: IMG.prayerMat,
              alt: 'Editorial placeholder representing daily mosque worship and Adhkar',
            },
          ])
      ),

      area(
        'white',
        twoCol(
          callout(
            `<h3>Campus Mosque Photo Slot</h3><p>${tag('OQ-14')} ${tag('OQ-18')}</p><p>No stock mosque skylines are used on this site. A dedicated architectural photo slot is reserved for wide daylight photography of the actual Nsaggu Campus Masjid once supplied by administration.</p>`,
            'gold'
          ),
          callout(
            '<h3>Verified Dormitory Safety Directives</h3>' +
              '<ul>' +
              '<li>Assigned teachers and wardens supervise every transition across the 23-slot daily timetable.</li>' +
              '<li>Dormitory security lights remain on overnight and are switched off only during daytime.</li>' +
              '<li>Learners leave dormitories at 04:30 AM in full uniform; daytime entry requires Teacher-on-Duty approval.</li>' +
              '</ul>',
            'forest'
          )
        )
      ),

      closingCta(
        'Come Walk the Nsaggu Compound in Person',
        'Schedule a weekday tour during interview hours (8:00 AM – 5:00 PM) to see classrooms and boarding care firsthand.'
      ),
    ],
  }),

  /* ========================================================================
   * 6. FIND US
   * ====================================================================== */
  'find-us': page({
    title: 'Find Us in Nsaggu',
    banner: {
      title: 'Find Us',
      desc: 'Directions to Jiddah Islamic Nursery and Primary School at Nsaggu, Nakawuka Road, Wakiso District.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Campus Details') +
            p(
              '<strong>Address</strong><br>Nsaggu, Nakawuka Road<br>Wakiso District, Uganda<br>P.O. Box 34008, Kampala (U)'
            ) +
            p(`<strong>Principal WhatsApp</strong><br>${WA_LINK}`) +
            p('<strong>Interview &amp; Visit Hours</strong><br>Monday – Friday<br>8:00 AM – 5:00 PM') +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          h(2, 'Visiting Jiddah Islamic Schools') +
            p(
              'Our campus sits off the Kampala–Masaka highway corridor along Nakawuka Road in Nsaggu, making it accessible for Day families from neighbouring Wakiso towns as well as Boarding and Tahfeedh families travelling from Greater Kampala and across Uganda.'
            ) +
            mapCard()
        )
      ),

      area(
        'gray-light',
        h(2, 'Verified Brochure Route Landmarks (Natete → Munkabira)', true) +
          p(
            'Follow these six route landmarks printed on our official school brochure as you travel out along Nakawuka Road:',
            true
          ) +
          twoCol(
            callout(
              '<h3>Corridor Landmarks</h3><ol>' +
                LANDMARKS.map((l) => `<li>${l}</li>`).join('') +
                '</ol>',
              'forest'
            ),
            callout(
              `<h3>Sample Driving Directions &amp; GPS Pin</h3><p>${tag('OQ-03')}</p>` +
                '<p><strong>Sample Route Copy:</strong> Turn off Kampala–Masaka Road at Natete onto Nakawuka Road, continue steadily through Kinawa and past the Kasenge junction leading toward Buddo. Proceed past Nkungulutale Primary School into Nsaggu, then take the turn toward Munkabira to reach the Jiddah Islamic Schools gate.</p>' +
                '<p>Exact gate GPS coordinates, travel time estimates, and a live Google Maps pin link are pending confirmation from school administration.</p>',
              'gold'
            )
          )
      ),

      area(
        'white',
        h(2, 'Travel Tips for Visiting Parents', true) +
          threeCol([
            callout(
              `<h4>Message on Arrival</h4><p>Send a WhatsApp message to ${WA_LINK} before setting off so our team can share real-time landmark guidance if needed.</p>`,
              'mint'
            ),
            callout(
              '<h4>Day-Scholar Bus Routes</h4><p>Families living along Butega, Nalubudde, Kasenge, or Nakawuka can review our brochure <a href="/transport-zones">Transport Zones</a>.</p>',
              'mint'
            ),
            callout(
              '<h4>Book an Appointment</h4><p>Admissions interviews run Monday to Friday (8:00 AM – 5:00 PM). <a href="/visit-jiddah">Book a campus visit</a> ahead of reporting weekends.</p>',
              'mint'
            ),
          ])
      ),

      area(
        'gray-dark',
        split(
          IMG.facade,
          'Wide exterior view of Jiddah Islamic Schools main building facade along Nakawuka Road',
          content(
            '<h3>Schedule Your Campus Visit</h3>' +
              '<p>Seeing the courtyard, classroom blocks, and speaking directly with administration gives parents genuine confidence before Term 1 begins. Book your tour online or write to us directly on WhatsApp.</p>'
          ) +
            buttons(
              [
                { label: 'Book a Campus Visit', href: '/visit-jiddah', style: 'btnWhite' },
                { label: 'WhatsApp Principal', href: WA_HREF, style: 'btnWhite', outline: true, target: '_blank' },
              ],
              'Left'
            ),
          { imageFirst: false, bg: 'gray-dark' }
        ),
        'Small'
      ),

      area(
        'white',
        h(2, 'Campus Location Summary', true) +
          table(
            ['Reference Item', 'Information'],
            [
              ['Formal Name', 'Jiddah Islamic Nursery and Primary School'],
              ['Campus Location', 'Nsaggu, Nakawuka Road, Wakiso District'],
              ['Postal Address', 'P.O. Box 34008, Kampala (U)'],
              ['Corridor Landmarks', 'Natete → Kinawa → Kasenge → Nkungutale → Nsaggu → Munkabira'],
              ['Monitored WhatsApp', `${WA_LINK}`],
              ['GPS Gate Pin', `${tag('OQ-03', 'tbc', 'Map pin — school to confirm GPS')}`],
            ]
          )
      ),

      closingCta(
        'Need Directions or Ready to Apply?',
        'Reach our office on WhatsApp or complete your pre-registration online today.'
      ),
    ],
  }),

  /* ========================================================================
   * 7. NEWS
   * ====================================================================== */
  news: page({
    title: 'News & Campus Updates',
    banner: {
      title: 'News &amp; Updates',
      desc: 'Term 1 2027 circular highlights and sample campus news dispatches from Nsaggu.',
      img: BANNER.about,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'School Dispatches') +
            p(
              'Stay up to date with admissions openings, Visitation &amp; Careers Day notices, and termly school life updates.'
            ) +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          content(
            `<p>${tag('OQ-15')}</p>` +
              '<h2>Campus News &amp; Circular Notices</h2>' +
              '<p>The posts below illustrate how Jiddah Islamic Schools will publish term announcements, exam celebrations, and community milestones. Dates and milestones anchored in the Term 1 2027 circular are paired with sample editorial summaries marked for school confirmation before launch.</p>'
          )
        )
      ),

      area(
        'gray-light',
        content(`<h2 style="text-align:center;">Featured Stories &amp; Notices ${tag('OQ-15')}</h2>`) +
          `<div class="mwPageBlock BlogsPosts"><div class="blockContents"><div class="postsList"><div class="postsListWrap">` +
          newsPost({
            title: 'Term 1 2027 Admissions Interviews Open Monday, 11 January 2027',
            date: 'Sample Post · Circular Milestone: January 2027',
            badge: tag('OQ-15'),
            img: IMG.courtyard,
            alt: 'Wide rear view of Jiddah Islamic Primary classroom block and assembly courtyard',
            bodyHtml:
              'Jiddah Islamic Schools welcomes new and transferring families for Term 1 2027 admissions interviews starting Monday, 11 January 2027 (8:00 AM – 5:00 PM) at Nsaggu Campus. Boarding scholars report 30 – 31 January 2027, followed by Day scholars on Monday, 1 February 2027.',
            ctaLabel: 'View Admissions Guide',
            ctaHref: '/admissions',
          }) +
          newsPost({
            title: '2027 CAPE Enrichment &amp; Visitation / Careers Day (27 March 2027)',
            date: 'Sample Post · Term 1 2027 Programme',
            badge: tag('OQ-15'),
            img: IMG.pitch,
            alt: 'Green outdoor sports pitch for CAPE athletics activities',
            bodyHtml:
              'Our 2027 Creative Art and Physical Education (CAPE) programme introduces structured Swimming, Football, Netball, Fire Safety, and Running across campus. Families are invited to mark Saturday, 27 March 2027 for Term 1 Visitation &amp; Careers Day.',
            ctaLabel: 'Explore CAPE &amp; Sports',
            ctaHref: '/cape-and-sports',
          }) +
          newsPost({
            title: 'Full-Time Residential Tahfeedh Intake Open for 2027',
            date: 'Sample Post · Tahfeedh Desk',
            badge: tag('OQ-15'),
            img: IMG.quran,
            alt: 'Holy Qur’an prepared for memorization and recitation study',
            bodyHtml:
              'Dedicated residential spaces remain open for Full-Time Tahfeedh (girls under 18 and boys under 15), combining complete Holy Qur’an memorization with six classical Islamic texts under disciplined boarding care.',
            ctaLabel: 'Explore Tahfeedh',
            ctaHref: '/tahfeedh',
          }) +
          newsPost({
            title: 'Preparing Together for Ramadhan on Campus &amp; Eid',
            date: 'Sample Post · Faith &amp; Campus Care',
            badge: tag('OQ-15'),
            img: IMG.lanterns,
            alt: 'Warm lantern light reflecting Ramadhan campus reflection',
            bodyHtml:
              'Term 1 2027 welcomes Ramadhan on campus (expected 8 February 2027) followed by Eid (expected 10 March 2027, subject to moon sighting). Care routines, age-appropriate fasting guidance, and community worship prepare learners spiritually.',
            ctaLabel: 'Ramadhan &amp; Eid Care',
            ctaHref: '/ramadhan-and-eid',
          }) +
          `</div></div></div></div>`
      ),

      area(
        'white',
        content(`<h3>Term 1 2027 Key Circular Bulletins</h3><p>${tag('OQ-15')} Quick index linking to official circular dates and parent resources.</p>`) +
          simplePostList([
            {
              title: 'Admissions Interviews Begin (8:00 AM – 5:00 PM)',
              date: 'Monday, 11 January 2027',
              note: 'Nsaggu Campus · Nursery, Primary &amp; Tahfeedh',
              href: '/admissions',
            },
            {
              title: 'Boarding &amp; Day Reporting Weekend',
              date: '30 – 31 January &amp; 1 February 2027',
              note: 'Bring circular requirements or select cash buy-out',
              href: '/requirements-and-buy-out',
            },
            {
              title: 'Visitation &amp; Careers Day',
              date: 'Saturday, 27 March 2027',
              note: 'Zero external snacks or drinks permitted on campus',
              href: '/visitation-day',
            },
            {
              title: 'End of Term 1 2027 &amp; Full Term Calendar',
              date: 'Friday, 30 April 2027',
              note: 'Terms 2 &amp; 3 dates pending confirmation (OQ-07)',
              href: '/calendar',
            },
          ])
      ),

      area(
        'gray-dark',
        callout(
          `<h3>Verified Circular Updates via WhatsApp</h3><p>Families looking for real-time confirmation on reporting dates, uniform issuance, or holiday study circulars can reach the Principal’s WhatsApp desk directly at ${WA_LINK} or browse our <a href="/circulars">Parent Circulars</a> page.</p>`,
          'forest'
        )
      ),

      area(
        'white',
        quickMenu(
          [
            ['Term Calendar', '/calendar'],
            ['Parent Circulars', '/circulars'],
            ['Visitation Day', '/visitation-day'],
            ['Admissions Overview', '/admissions'],
          ],
          'Quick Links'
        )
      ),

      closingCta(
        'Stay Connected With Nsaggu Campus',
        'Ask a question on WhatsApp, book a weekday visit, or submit an online application for 2027.'
      ),
    ],
  }),

  /* ========================================================================
   * 8. ADMISSIONS (Hub)
   * ====================================================================== */
  admissions: page({
    title: 'Admissions Overview',
    banner: {
      title: 'Admissions',
      desc: 'Clear, transparent entry steps for Nursery, Primary (Day &amp; Boarding), and Full-Time Residential Tahfeedh for 2027.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '2027 Intake Desk') +
            p(
              'Admissions interviews begin Monday, 11 January 2027 (8:00 AM – 5:00 PM) at Nsaggu Campus. Boarding reports 30–31 January and Day reports 1 February 2027.'
            ) +
            quickMenu(ADMISSIONS_MENU, 'Admissions Steps'),
          h(2, 'Four-Step Admissions Process Timeline') +
            p(
              'Enrolling at Jiddah Islamic Schools follows a straightforward four-stage path designed so families understand fees, class placement, and reporting requirements upfront.'
            ) +
            fourCol([
              callout(
                `<h4>Step 1 · Pre-Register</h4><p>Submit an <a href="/apply">online inquiry</a> (routed directly to Principal WhatsApp ${WA_LINK}) or visit Nsaggu Campus.</p>`,
                'mint'
              ),
              callout(
                `<h4>Step 2 · Interview</h4><p>From <strong>11 Jan 2027</strong> (8:00 AM – 5:00 PM). Carry report card, birth certificate copy, photos. Interview fee UGX 20,000 ${tag('OQ-05', 'bursar')}.</p>`,
                'mint'
              ),
              callout(
                `<h4>Step 3 · Placement</h4><p>Complete the Admission Form (UGX 30,000 ${tag('OQ-05', 'bursar')}) and receive your child’s class tier and fee slip.</p>`,
                'mint'
              ),
              callout(
                '<h4>Step 4 · Report</h4><p>Boarding reports <strong>30–31 Jan 2027</strong>; Day reports <strong>1 Feb 2027</strong> with physical requirements or cash buy-out.</p>',
                'mint'
              ),
            ])
        )
      ),

      area(
        'gray-light',
        h(2, 'Everything Families Need Before Reporting', true) +
          scrollCards([
            {
              title: '2027 School Fees',
              html: 'Review brochure tuition tiers (Nursery, P.1–P.4, P.5–P.7, Full-Time Tahfeedh), uniforms, exam fees, and payment slot. <a href="/school-fees">View fee tables</a>.',
              img: IMG.courtyard,
            },
            {
              title: 'Requirements &amp; Buy-Out',
              html: 'Compare full scholastic and personal boarding packing lists against our convenient cash buy-out (UGX 210,000 – 568,000). <a href="/requirements-and-buy-out">See requirements</a>.',
              img: IMG.notebooks,
            },
            {
              title: 'Orphans Bursary',
              html: 'Learn which NIRA documents and passport photographs support confidential bursary consideration at entry. <a href="/orphans-bursary">Read bursary guide</a>.',
              img: IMG.books,
            },
            {
              title: 'Day Transport Zones',
              html: 'Check brochure Day-scholar transport fares across Nakawuka Road and Wakiso routes. <a href="/transport-zones">View transport table</a>.',
              img: IMG.gate,
            },
            {
              title: 'Admissions FAQ',
              html: 'Find clear answers on P.6–P.7 boarding rules, zero-external-snacks safety, Ramadhan care, and Tahfeedh age limits. <a href="/admissions-faq">Read FAQs</a>.',
              img: IMG.facade,
            },
          ])
      ),

      area(
        'gray-dark',
        h(2, 'Programmes Open for 2027 Entry', true) +
          threeCol([
            content(
              `<h4>Nursery &amp; Primary (P.1 – P.5)</h4><p>NCDC Early Childhood, Thematic, and English transition curriculum paired with daily Qur’an and Adab. Day and Boarding options available ${tag('OQ-05', 'bursar', 'P.5 policy TBC')}.</p>`
            ),
            content(
              '<h4>Candidate Classes (P.6 – P.7 Boarding)</h4><p>Strictly Boarding so scholars complete supervised evening preps (07:10 PM – 10:00 PM) toward P.6 IPLE and P.7 UNEB PLE.</p>'
            ),
            content(
              `<h4>Full-Time Boarding Tahfeedh</h4><p>Residential-only memorization of the Holy Qur’an and six classical texts for girls under 18 and boys under 15 ${tag('OQ-04', 'bursar')}.</p>`
            ),
          ])
      ),

      area(
        'white',
        split(
          IMG.facade,
          'Wide exterior view of Jiddah Islamic Schools main building facade at Nsaggu',
          content(
            '<h3>Key Documents &amp; Entry Policies</h3>' +
              '<p>Carry prior report cards, birth certificate copies, and passport photos to your child’s interview. Additional recommendation letters from a recognized Muslim religious leader and LC1 Chairperson are mandatory for <a href="/tahfeedh-admissions-and-fees">Full-Time Tahfeedh</a>.</p>'
          ) +
            list([
              'P.6 &amp; P.7 are strictly Boarding for national exam readiness.',
              'Outside snacks and drinks are strictly banned across campus.',
              'Orphans Bursary reviews require valid NIRA death and birth certificates.',
            ]) +
            buttons(
              [
                { label: 'Apply Online Now', href: '/apply' },
                { label: 'Admissions FAQ', href: '/admissions-faq', outline: true },
              ],
              'Left'
            ),
          { imageFirst: false, bg: 'white' }
        ),
        'Small'
      ),

      area(
        'primary',
        h(3, 'Helpful Admissions Pages', true) +
          carousel([
            {
              title: 'School Fees',
              img: IMG.courtyard,
              href: '/school-fees',
              desc: '<p>Day, Boarding &amp; Tahfeedh tuition tables plus uniform and exam fees.</p>',
            },
            {
              title: 'Requirements &amp; Buy-Out',
              img: IMG.notebooks,
              href: '/requirements-and-buy-out',
              desc: '<p>Full scholastic and boarding lists or UGX 210,000 – 568,000 cash buy-out.</p>',
            },
            {
              title: 'Orphans Bursary',
              img: IMG.books,
              href: '/orphans-bursary',
              desc: '<p>Compassionate support pathway reviewed with valid NIRA documentation.</p>',
            },
            {
              title: 'Transport Zones',
              img: IMG.gate,
              href: '/transport-zones',
              desc: '<p>Brochure termly Day transport fares along Nakawuka Road.</p>',
            },
          ])
      ),

      closingCta(
        'Ready to Apply for Term 1 2027?',
        'Complete our online inquiry form or book an interview day at Nsaggu Campus.'
      ),
    ],
  }),

  /* ========================================================================
   * 9. SCHOOL FEES
   * ====================================================================== */
  'school-fees': page({
    title: '2027 School Fees',
    banner: {
      title: 'School Fees',
      desc: 'Brochure tuition tiers (Nursery, P.1–P.4, P.5–P.7), Full-Time Tahfeedh, uniforms, national exams, and payment slot.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Transparent Termly Fees') +
            p(
              'Figures below reflect Jiddah Islamic Schools’ official brochure tier mapping and Term 1 2027 circulars. Every amount remains tagged Pending Bursar confirmation until final 2027 sign-off.'
            ) +
            quickMenu(ADMISSIONS_MENU, 'Admissions &amp; Fees'),
          content(
            `<h2>2027 Tuition &amp; Boarding Tiers ${tag('OQ-05', 'bursar')} ${tag('OQ-04', 'bursar')}</h2>` +
              '<p>Tuition follows our official school brochure tiers for Nursery, P.1–P.4, and P.5–P.7 alongside the Full-Time Boarding Tahfeedh circular. Any class-level variations beyond this brochure grouping remain to confirm with the School Bursar.</p>'
          ) +
            table(
              ['Section / Programme', 'Day Scholar (Per Term)', 'Boarding Scholar (Per Term)', 'Circular Notes &amp; Status'],
              [
                [
                  'Nursery',
                  'UGX 250,000',
                  'UGX 550,000',
                  `Brochure tier mapping; nursery class items handled at school (sub-class variations to confirm). ${tag('OQ-05', 'bursar')}`,
                ],
                [
                  'P.1 – P.4',
                  'UGX 300,000',
                  'UGX 650,000',
                  `Brochure tier mapping; NCDC Thematic (P.1–P.3) &amp; P.4 English transition + Theology. ${tag('OQ-05', 'bursar')}`,
                ],
                [
                  'P.5 – P.7',
                  'UGX 350,000',
                  'UGX 750,000',
                  `Brochure tier mapping; Term 1 2027 circular notes P.6 &amp; P.7 are strictly Boarding — exact P.5 Day/Boarding policy to confirm. ${tag('OQ-05', 'bursar')}`,
                ],
                [
                  'Full-Time Boarding Tahfeedh',
                  'Boarding Only',
                  'UGX 750,000',
                  `Girls &lt;18, Boys &lt;15; itemized New Comer package UGX 1,476,600 (includes admission UGX 30,000, development UGX 50,000, orange uniforms &amp; entry items — 2027 wording to confirm). ${tag('OQ-04', 'bursar')}`,
                ],
              ],
              'Jiddah Islamic Schools Brochure &amp; Circular Tuition Schedule (Pending Bursar Sign-Off)'
            )
        )
      ),

      area(
        'gray-light',
        content(
          `<h2>Entry, Uniforms, Exam &amp; Ancillary Fees ${tag('OQ-04', 'bursar')} ${tag('OQ-05', 'bursar')}</h2>` +
            '<p>To help parents budget for the complete term outlay rather than tuition alone, all standard entry, uniform, examination, Ramadhan, and optional buy-out figures from our circulars are listed below:</p>'
        ) +
          table(
            ['Fee / Contribution Item', 'Amount (UGX)', 'Frequency / Scope', 'Status'],
            [
              ['Admissions Interview', 'UGX 20,000', 'One-off (new applicants)', tag('OQ-05', 'bursar')],
              ['Admission Form', 'UGX 30,000', 'One-off (on entry)', tag('OQ-05', 'bursar')],
              ['School Uniform (Day / Boarding)', 'UGX 190,000 / UGX 240,000', 'Entry / as needed', tag('OQ-04', 'bursar')],
              ['P.6 IPLE Registration &amp; Question Banks', 'UGX 100,000 + UGX 25,000', 'P.6 Candidates', tag('OQ-04', 'bursar')],
              ['P.7 UNEB PLE Registration &amp; Mock', 'UGX 150,000', 'P.7 Candidates', tag('OQ-04', 'bursar')],
              ['Ramadhan Contribution', 'UGX 50,000', 'Term 1 (Ramadhan)', tag('OQ-04', 'bursar')],
              ['Alternative Requirements Cash Buy-Out', 'UGX 210,000 – UGX 568,000', 'Optional per level', tag('OQ-05', 'bursar')],
            ]
          )
      ),

      area(
        'white',
        content(
          `<h2>Payment Channels: SchoolPay &amp; Bank Slips ${tag('OQ-06', 'tbc', 'SchoolPay / Bank TBC')}</h2>` +
            '<p>We are finalizing official digital and bank deposit instructions with the School Bursar so parents can pay smoothly from anywhere in Uganda.</p>'
        ) +
          twoCol(
            callout(
              `<h3>SchoolPay School Code Slot</h3><p>${tag('OQ-06', 'tbc', 'SchoolPay code TBC')}</p><p>The official SchoolPay merchant code for MTN MoMo and Airtel Money tuition payments will be displayed here once confirmed by the School Bursar.</p>`,
              'mint'
            ),
            callout(
              `<h3>Bank Account &amp; Bursar Slip Slot</h3><p>${tag('OQ-06', 'tbc', 'Bank details TBC')}</p><p>Official bank account details and Bursar reconciliation guidelines are pending Bursar confirmation. Contact Principal WhatsApp ${WA_LINK} before making any transfer.</p>`,
              'gold'
            )
          )
      ),

      area(
        'gray-dark',
        h(2, 'Understanding Fee Policies &amp; Support', true) +
          accordion([
            {
              title: 'Why are P.6 and P.7 listed under Boarding?',
              html: `<p>Per our Term 1 2027 circular, Primary 6 and Primary 7 are strictly Boarding classes so candidates complete evening preps (07:10 PM – 10:00 PM) for P.6 IPLE and P.7 UNEB PLE. Exact P.5 Day vs. Boarding grouping alongside the brochure tier remains pending Bursar confirmation. ${tag('OQ-05', 'bursar')}</p>`,
            },
            {
              title: 'What is the Alternative Requirements Cash Buy-Out (UGX 210,000 – 568,000)?',
              html: `<p>Instead of shopping for physical scholastic and cleaning items separately, parents may opt for the school’s cash buy-out package (${tag('OQ-05', 'bursar')}) so items are sourced uniformly on campus. See <a href="/requirements-and-buy-out">Requirements &amp; Buy-Out</a> for full checklists.</p>`,
            },
            {
              title: 'Is financial support available for orphaned learners?',
              html: `<p>Yes. Jiddah Islamic Schools maintains an <a href="/orphans-bursary">Orphans Bursary</a> pathway reviewed confidentially by administration upon presentation of valid NIRA death and birth certificates and passport photos. ${tag('OQ-04', 'tbc', 'Bursary terms TBC')}</p>`,
            },
          ])
      ),

      area(
        'white',
        callout(
          '<h3>Official Fee Circulars &amp; Receipts</h3><p>Approved fee schedules and official school receipts are issued directly by the School Bursar’s office at Nsaggu Campus. Please verify any payment instructions through the Principal’s WhatsApp desk before sending funds.</p>',
          'forest'
        )
      ),

      closingCta(
        'Plan Your 2027 Intake With Confidence',
        'Apply online, review transport fares, or speak directly with the Principal’s WhatsApp desk.'
      ),
    ],
  }),

  /* ========================================================================
   * 10. REQUIREMENTS & BUY-OUT
   * ====================================================================== */
  'requirements-and-buy-out': page({
    title: 'Requirements & Optional Buy-Out',
    banner: {
      title: 'Requirements &amp; Buy-Out',
      desc: 'Full brochure scholastic and personal boarding requirement lists alongside our UGX 210,000 – 568,000 cash buy-out option.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Reporting Prepared') +
            p(
              'Boarding scholars report 30 – 31 January 2027 and Day scholars report Monday, 1 February 2027.'
            ) +
            quickMenu(ADMISSIONS_MENU, 'Admissions Guide'),
          content(
            `<h2>Physical Items vs. Optional Cash Buy-Out ${tag('OQ-05', 'bursar')}</h2>` +
              '<p>To save families hours of pre-term shopping, Jiddah Islamic Schools allows parents either to bring the physical items listed on the brochure or to choose the <strong>Alternative Requirements Cash Buy-Out (UGX 210,000 – UGX 568,000</strong> depending on section and residency, per our Term 1 2027 circular).</p>'
          ) +
            callout(
              '<strong>Nursery &amp; Nutrition Notes:</strong> Nursery class stationery items are conveniently handled at school. Boarding scholars also contribute <strong>5 kg of rice per term</strong> to support balanced campus meals, and outside snacks or drinks remain strictly prohibited.',
              'mint'
            )
        )
      ),

      area(
        'gray-light',
        content(
          `<h2>General &amp; Scholastic Requirements (Brochure Reference) ${tag('OQ-05', 'bursar')}</h2>` +
            '<p>Every item below is drawn directly from our official school brochure and Term 1 2027 circular (subject to final Bursar confirmation):</p>'
        ) +
          table(
            ['Requirement Item', 'Day Scholar', 'Boarding Scholar'],
            [
              [
                'Ream of Paper (Dolphin / Rotatrim)',
                '1 ream or UGX 25,000 (Nursery–P.3 once/yr; P.4–P.7 termly)',
                '1 ream or UGX 25,000',
              ],
              ['Rice (Term 1 2027 Circular)', 'N/A', '5 kg per term'],
              ['Sugar', '3 kg (P.1 – P.7)', '5 kg (Nursery – P.7)'],
              ['Laundry Soap (White Star) &amp; Omo', 'Per circular', '5 bars White Star + 1 medium tin Omo'],
              ['Toilet Paper &amp; Brooms', '6 rolls · 1 soft &amp; 1 hard broom', '10 rolls · 1 soft &amp; 1 hard broom'],
              [
                'Exercise Books (96-page &amp; Counter)',
                'P.1–P.2: 2 doz · P.3–P.7: 2 doz + 6 black books',
                'P.1–P.2: 2 doz · P.3–P.7: 2 doz + 6 black books',
              ],
              [
                'Mathematical Set, Pens, Pencils &amp; Files',
                'P.3–P.7: 1 set, 1 doz pens · P.1–P.7: 1 doz pencils &amp; file',
                'P.3–P.7: 1 set, 1 doz pens · P.1–P.7: 1 doz pencils &amp; file',
              ],
              ['Holiday Package', 'UGX 10,000 (P.1 – P.7)', 'UGX 10,000 (P.1 – P.7)'],
            ],
            'Scholastic &amp; Termly Supply Checklist'
          )
      ),

      area(
        'white',
        h(2, 'Personal Boarding Packing List &amp; Buy-Out Details', true) +
          p(
            'Expand each panel below to check personal boarding items, bedding colour codes, worship materials, and buy-out guidance.',
            true
          ) +
          accordion([
            {
              title: 'Personal Boarding Packing List — Complete Brochure Checklist (7 Groups)',
              html:
                '<p>All Boarding scholars must report with clearly labelled personal belongings matching the brochure dress and colour standards:</p><ul>' +
                '<li>Suitcase, mattress, blanket &amp; 2 pairs of bed sheets (<strong>Light blue for boys; Light pink for girls</strong>)</li>' +
                '<li>Round mosquito net (<strong>Light blue for boys; Light pink for girls</strong>) &amp; night wear</li>' +
                '<li>2 pairs of black shoes, 1 pair of canvas shoes, 1 pair of sandals (Crocs)</li>' +
                '<li>2 black kanzus (boys) or 2 black sharias (girls), vests (3), undergarments, handkerchiefs (2 pairs), sanitary towels (girls)</li>' +
                '<li>Towel, 2 bathing sponges, 5 pieces bathing soap, Vaseline (500g), scrubbing comb &amp; nail cutter</li>' +
                '<li>2 toothbrushes, 2 medium toothpastes, 2 medium shoe polishes, 2 shoe brushes &amp; 1 medium bucket</li>' +
                '<li>Holy Qur’an and Yasarnah (1 piece each)</li>' +
                '</ul>',
            },
            {
              title: 'Optional Requirements Cash Buy-Out (UGX 210,000 – 568,000)',
              html: `<p>${tag('OQ-05', 'bursar')} Families preferring convenience may pay the cash buy-out ranging from <strong>UGX 210,000 to UGX 568,000</strong> according to class level and Day/Boarding residency. Confirm your child’s exact class buy-out figure with the School Bursar or via Principal WhatsApp ${WA_LINK} before reporting weekend.</p>`,
            },
            {
              title: 'School Uniform Packages (Day &amp; Boarding)',
              html: `<p>${tag('OQ-04', 'bursar')} ${tag('OQ-11', 'bursar', 'Piece breakdown TBC')} Day Scholar uniform package is <strong>UGX 190,000</strong> and Boarding Scholar uniform package is <strong>UGX 240,000</strong> (sourced cleanly through school). Full-Time Tahfeedh scholars wear dedicated orange kanzus or orange dresses with jilbabs. See our <a href="/uniforms">Uniform Guide</a>.</p>`,
            },
            {
              title: 'Prohibited Items &amp; Campus Food Safety',
              html: '<p>To prevent food contamination and poisoning, <strong>all external snacks, packed drinks, and outside foods are strictly prohibited</strong> — including on Visitation Day. Balanced meals are prepared fresh in our school kitchen. Detailed disciplinary and item-inspection policies are pending final wording confirmation. ' +
                tag('OQ-19') +
                '</p>',
            },
          ])
      ),

      area(
        'gray-dark',
        split(
          IMG.notebooks,
          'Neatly arranged notebooks and study supplies for primary learners',
          content(
            '<h3>Reporting Weekend Preparation</h3>' +
              '<p>Labelling every uniform, kanzu, sharia, shoe pair, and bed sheet before arrival helps dorm matrons and teachers keep belongings organized throughout the term. Check our <a href="/school-fees">School Fees</a> and <a href="/safety-and-nutrition">Safety &amp; Nutrition</a> pages before packing.</p>'
          ) +
            buttons(
              [
                { label: 'View School Fees', href: '/school-fees', style: 'btnWhite' },
                { label: 'Safety &amp; Nutrition', href: '/safety-and-nutrition', style: 'btnWhite', outline: true },
              ],
              'Left'
            ),
          { imageFirst: true, bg: 'gray-dark' }
        ),
        'Small'
      ),

      area(
        'white',
        quickMenu(
          [
            ['School Fees', '/school-fees'],
            ['Uniform Guide', '/uniforms'],
            ['Transport Zones', '/transport-zones'],
            ['Boarding Life', '/boarding-life'],
            ['Safety &amp; Nutrition', '/safety-and-nutrition'],
          ],
          'Helpful Parent Guides'
        )
      ),

      closingCta(
        'Questions About What to Pack or Buy-Out?',
        'Message the Principal on WhatsApp or schedule a pre-reporting campus visit.'
      ),
    ],
  }),

  /* ========================================================================
   * 11. ORPHANS BURSARY
   * ====================================================================== */
  'orphans-bursary': page({
    title: 'Orphans Bursary',
    banner: {
      title: 'Orphans Bursary',
      desc: 'Compassion, dignity, and educational access — supporting orphaned learners through Jiddah Islamic Schools’ bursary pathway.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Compassion &amp; Access') +
            p(
              'Rooted in Islamic duty toward orphans and our core values of God Fearing care and Transparency, Jiddah welcomes bursary applications during admissions.'
            ) +
            quickMenu(ADMISSIONS_MENU, 'Admissions Guide'),
          h(2, 'Supporting Orphaned Children With Dignity') +
            p(
              'Our Term 1 2027 circular confirms that Jiddah Islamic Schools maintains an <strong>Orphans Bursary</strong> for deserving learners whose parent(s) have passed away. Every family inquiry is treated respectfully and confidentially so no child feels singled out in class or boarding.'
            ) +
            callout(
              `<p>${tag('OQ-04', 'tbc', 'Bursary terms — confirm with Headteacher / Bursar')}</p><p>Documentation requirements below are verified from official school circulars; exact fee-reduction percentage bands, covered items, and annual intake limits are confirmed directly with administration.</p>`,
              'gold'
            )
        )
      ),

      area(
        'gray-light',
        h(2, 'Required NIRA &amp; Guardian Documents', true) +
          p(
            'Guardians applying for Orphans Bursary consideration should present the following verified documents to the Headteacher’s office during the admissions window (beginning 11 January 2027):',
            true
          ) +
          fourCol([
            callout(
              '<h4>1. NIRA Death Certificate(s)</h4><p>Official NIRA death certificate(s) of the deceased parent(s) for verification.</p>',
              'mint'
            ),
            callout(
              '<h4>2. Learner NIRA Birth Certificate</h4><p>Valid NIRA birth certificate confirming the applicant’s identity and age.</p>',
              'mint'
            ),
            callout(
              '<h4>3. Passport Photographs</h4><p>Recent passport-size photographs of both the learner and the guardian.</p>',
              'mint'
            ),
            callout(
              '<h4>4. Previous Report Card</h4><p>Latest school academic report card for learners transferring into Primary classes.</p>',
              'mint'
            ),
          ])
      ),

      area(
        'white',
        content(
          `<h2>Bursary Review &amp; Scope Summary ${tag('OQ-04', 'tbc', 'Bursary terms TBC')}</h2>` +
            '<p>Administration reviews every Orphans Bursary file individually to assess family need alongside available school support capacity.</p>'
        ) +
          table(
            ['Bursary Component', 'Current Guidance', 'Confirmation Status'],
            [
              [
                'Required Verification Documents',
                'NIRA death certificate(s), learner NIRA birth certificate, guardian &amp; learner passport photos, prior report card',
                'Verified in Term 1 2027 circular',
              ],
              [
                'Submission Desk &amp; Window',
                'Headteacher’s office at Nsaggu Campus during interviews (Mon – Fri, 8:00 AM – 5:00 PM)',
                'Verified',
              ],
              [
                'Percentage Reduction / Fee Coverage',
                'Determined case by case with administration (tuition vs. uniforms/requirements)',
                tag('OQ-04', 'bursar', 'Bursary terms TBC'),
              ],
              [
                'Termly Renewal &amp; Conduct Standards',
                'Formal written bursary continuation policy pending school confirmation',
                tag('OQ-19'),
              ],
            ]
          )
      ),

      area(
        'gray-dark',
        split(
          IMG.books,
          'Clean stack of books representing equal academic opportunity for every child',
          content(
            '<h3>Confidential, Respectful Assessment</h3>' +
              '<p>Families may inquire privately before travelling to Nsaggu by messaging Principal WhatsApp ' +
              `${WA_LINK}. All learner records and bursary arrangements remain strictly confidential between the guardian, the Headteacher’s office, and the School Bursar.</p>`
          ) +
            buttons(
              [
                { label: 'Inquire Privately on WhatsApp', href: WA_HREF, style: 'btnWhite', target: '_blank' },
                { label: 'Apply Online', href: '/apply', style: 'btnWhite', outline: true },
              ],
              'Left'
            ),
          { imageFirst: false, bg: 'gray-dark' }
        ),
        'Small'
      ),

      area(
        'white',
        h(2, 'Orphans Bursary Questions', true) +
          accordion([
            {
              title: 'Can guardians confirm document completeness before travelling to Nsaggu?',
              html: `<p>Yes. Message the Principal’s WhatsApp desk (${WA_LINK}) with your questions ahead of Monday–Friday interview hours so your visit is smooth and well prepared.</p>`,
            },
            {
              title: 'Does the bursary apply to both Day and Boarding sections?',
              html: `<p>Eligible families across school tracks may inquire during admissions interviews; exact coverage across Day, Boarding, and Tahfeedh slots is confirmed individually by administration. ${tag('OQ-04', 'tbc', 'Bursary scope TBC')}</p>`,
            },
            {
              title: 'Are bursary learners treated identically inside classrooms and dormitories?',
              html: '<p>Yes. Every child’s dignity is protected — all bursary review happens confidentially in the administration office so scholars enjoy the same care, meals, prayers, and CAPE opportunities as every peer.</p>',
            },
          ])
      ),

      closingCta(
        'Speak Confidentially With School Administration',
        'Book an interview slot, submit an inquiry online, or visit Nsaggu Campus during weekday office hours.'
      ),
    ],
  }),

  /* ========================================================================
   * 12. ADMISSIONS FAQ
   * ====================================================================== */
  'admissions-faq': page({
    title: 'Admissions FAQ',
    banner: {
      title: 'Admissions FAQ',
      desc: 'Clear answers on 2027 admissions, fees, boarding safety, and Full-Time Tahfeedh.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Parent Answers') +
            p(
              'Facts from our Term 1 2027 circular and brochure — pending items are clearly tagged.'
            ) +
            callout(
              `<strong>Need More Help?</strong><br>WhatsApp ${WA_LINK} or visit <a href="/contact-us">Contact Us</a>.`,
              'mint'
            ) +
            spacer(16) +
            quickMenu(ADMISSIONS_MENU, 'Admissions Guide'),
          h(2, 'Frequently Asked Questions') +
            p(
              `Twelve parent Q&amp;As covering Term 1 2027 intake, fees, buy-out, campus food safety, and Tahfeedh. Answers extending beyond circular text are tagged for school confirmation (${tag('OQ-16')}).`
            )
        )
      ),

      area(
        'gray-light',
        h(2, '1. Applications, Residency &amp; School Fees', true) +
          accordion([
            {
              title: 'When do Term 1 2027 interviews start and what should we bring?',
              html: `<p>Interviews open <strong>11 January 2027</strong> (Mon – Fri, 8:00 AM – 5:00 PM) at Nsaggu. Carry your child’s previous report card (if transferring), birth certificate copy, and passport photos. Circular interview fee is UGX 20,000; admission form is UGX 30,000. ${tag('OQ-05', 'bursar')}</p>`,
            },
            {
              title: 'Can Nursery and Lower Primary pupils attend as Day scholars?',
              html: `<p>Yes. Day and Boarding options cover Nursery through P.4, with P.5 Day/Boarding confirmation pending alongside the brochure tier. Primary 6 and Primary 7 are strictly Boarding. ${tag('OQ-05', 'bursar')}</p>`,
            },
            {
              title: 'Why are Primary 6 and Primary 7 strictly Boarding classes?',
              html: '<p>P.6 prepares for P.6 IPLE and P.7 prepares for UNEB PLE. Boarding allows calm, supervised evening preps from 07:10 PM to 10:00 PM.</p>',
            },
            {
              title: 'What are the 2027 brochure tuition tiers, and how do families pay?',
              html: `<p>Brochure termly tuition: <strong>Nursery</strong> (UGX 250,000 Day / 550,000 Boarding), <strong>P.1–P.4</strong> (UGX 300,000 / 650,000), <strong>P.5–P.7</strong> (UGX 350,000 / 750,000), and <strong>Full-Time Tahfeedh</strong> (UGX 750,000 Boarding Only; New Comer package UGX 1,476,600). SchoolPay and bank details are pending Bursar confirmation. ${tag('OQ-04', 'bursar')} ${tag('OQ-06', 'tbc', 'SchoolPay / Bank TBC')}</p>`,
            },
            {
              title: 'How does the Optional Requirements Cash Buy-Out work?',
              html: `<p>Bring physical circular items or pay the cash buy-out (<strong>UGX 210,000 – UGX 568,000</strong> by section and residency) so supplies are arranged on campus. ${tag('OQ-05', 'bursar')}</p>`,
            },
            {
              title: 'Do Nursery pupils bring the same stationery list as Primary classes?',
              html: `<p>No — Nursery class items are handled directly at school (sub-class variations pending Bursar confirmation). ${tag('OQ-05', 'bursar')}</p>`,
            },
          ])
      ),

      area(
        'white',
        h(2, '2. Boarding Care, Faith, Tahfeedh &amp; Policies', true) +
          accordion([
            {
              title: 'Why are external snacks and outside drinks banned on campus?',
              html: '<p>All outside snacks and drinks are banned — including on Visitation Day — to prevent food contamination and poisoning. Balanced daily meals are prepared in our campus kitchen (supported by 5 kg rice per term).</p>',
            },
            {
              title: 'How are boarding scholars supervised from morning until lights out?',
              html: '<p>Wake-up is 04:00 AM, dormitories lock at 04:30 AM, teachers and wardens supervise every routine until 10:00 PM bedtime, and dormitory security lights stay on overnight.</p>',
            },
            {
              title: 'Are younger pupils required to fast on Mondays and Thursdays or in Ramadhan?',
              html: '<p>No. Optional Monday and Thursday Sunnah fasts apply to P.4–P.7 under supervision, and Ramadhan care (expected 8 February 2027) is adapted by age.</p>',
            },
            {
              title: 'Who is eligible for Full-Time Residential Tahfeedh and what papers are needed?',
              html: `<p>Boarding Only for <strong>girls under 18</strong> and <strong>boys under 15</strong>. Requires a Muslim religious leader’s letter (Imam/Sheikh/Kadhi/Mufti), stamped LC1 letter, NIRA birth certificate, guardian ID/passport, 4 passport photos, and prior reports. ${tag('OQ-04', 'bursar')} ${tag('OQ-11', 'tbc', 'Examining board TBC')}</p>`,
            },
            {
              title: 'How can guardians apply for the Orphans Bursary?',
              html: `<p>Present NIRA death certificate(s), learner NIRA birth certificate, guardian and learner passport photos, and prior report cards to the Headteacher’s office. ${tag('OQ-04', 'tbc', 'Bursary terms TBC')}</p>`,
            },
            {
              title: 'What are the rules for medical care, late arrival, and mid-term leave?',
              html: `<p>${tag('OQ-19')} ${tag('OQ-16')} <strong>Sample Policy Summary:</strong> Sick boarders receive prompt attention with guardian notification, and mid-term departure requires administrative permission and guardian sign-out. Full written policy wording is pending sign-off.</p>`,
            },
          ])
      ),

      area(
        'gray-dark',
        h(2, 'Term 1 2027 Key Dates', true) +
          table(
            ['Date', 'Milestone', 'Detail'],
            [
              ['11 Jan 2027', 'Interviews Begin', '8:00 AM – 5:00 PM at Nsaggu'],
              ['30 – 31 Jan 2027', 'Boarding Reports', 'Requirements or buy-out'],
              ['1 Feb 2027', 'Day Reports', 'First Term 1 class day'],
              ['8 Feb / 10 Mar 2027', 'Ramadhan / Eid Expected', `UGX 50,000 Ramadhan contribution ${tag('OQ-04', 'bursar')}`],
              ['27 Mar 2027', 'Visitation &amp; Careers Day', 'No external snacks allowed'],
              ['30 Apr 2027', 'End of Term 1', `Terms 2–3 dates TBC ${tag('OQ-07', 'tbc', 'Terms 2–3 TBC')}`],
            ]
          )
      ),

      area(
        'white',
        quickMenu(
          [
            ['Admissions Overview', '/admissions'],
            ['School Fees', '/school-fees'],
            ['Requirements &amp; Buy-Out', '/requirements-and-buy-out'],
            ['Daily Programme', '/daily-programme'],
            ['Safety &amp; Nutrition', '/safety-and-nutrition'],
          ],
          'Explore Related Pages'
        )
      ),

      closingCta(
        'Ready for Your Next Step?',
        'Apply online, book a tour at Nsaggu Campus, or ask a direct question on WhatsApp.'
      ),
    ],
  }),

  /* ========================================================================
   * 13. TRANSPORT ZONES
   * ====================================================================== */
  'transport-zones': page({
    title: 'School Transport Zones',
    banner: {
      title: 'Transport Zones',
      desc: 'Brochure termly transport fare zones for Day scholars travelling along the Nakawuka Road and Wakiso corridors.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Day-Scholar Transport') +
            p(
              'Published termly fare zones help Day families along Nakawuka Road and nearby Wakiso routes budget clearly from the start of term.'
            ) +
            quickMenu(ADMISSIONS_MENU, 'Admissions Guide'),
          content(
            `<h2>Termly Transport Coverage &amp; Verification ${tag('OQ-05', 'bursar')}</h2>` +
              '<p>Jiddah Islamic Schools’ official brochure outlines four transport fare zones serving Day scholars travelling to Nsaggu Campus. Because fuel and route stops can vary across academic years, every termly zone figure below carries a Bursar confirmation tag for 2027.</p>'
          ) +
            callout(
              `<strong>Note for P.6, P.7 &amp; Tahfeedh Families:</strong> Primary 6, Primary 7, and Full-Time Tahfeedh are strictly Boarding programmes and do not require daily school transport. Families comparing Day + Transport versus Boarding costs can view both tables on <a href="/school-fees">School Fees</a>.`,
              'mint'
            )
        )
      ),

      area(
        'gray-light',
        content(
          `<h2>Brochure Day-Scholar Transport Fare Zones (Per Term) ${tag('OQ-04', 'bursar')} ${tag('OQ-05', 'bursar')}</h2>` +
            '<p>Verified directly from the official Jiddah Islamic Schools brochure:</p>'
        ) +
          table(
            ['Destination Zone / Route', 'Brochure Termly Fare', 'Confirmation Status'],
            [
              ['Butega / Nankonge / Nkungulutale', 'UGX 150,000', tag('OQ-04', 'bursar')],
              ['Nalubudde / Kisozi', 'UGX 200,000', tag('OQ-04', 'bursar')],
              ['Nakigalala / Kasenge', 'UGX 300,000', tag('OQ-04', 'bursar')],
              ['Nakawuka / Kinaawa', 'UGX 350,000', tag('OQ-04', 'bursar')],
            ],
            'Day Scholar Termly Transport Fares (Brochure Reference)'
          )
      ),

      area(
        'white',
        h(2, 'Campus Corridor &amp; Route Landmarks', true) +
          twoCol(
            callout(
              '<h3>Key Approach Landmarks</h3><p>School transport and visiting family vehicles travel the Nakawuka Road corridor marked by these brochure landmarks:</p><ol>' +
                LANDMARKS.map((l) => `<li>${l}</li>`).join('') +
                '</ol>',
              'forest'
            ),
            mapCard()
          )
      ),

      area(
        'gray-dark',
        split(
          IMG.gate,
          'Road corridor approaching campus in Wakiso District',
          content(
            `<h3>Booking a Seat or Checking Unlisted Routes ${tag('OQ-05', 'bursar')}</h3>` +
              '<p>If your home stage sits near one of the four zones above — or along a connecting Kampala–Masaka or Nakawuka feeder road — confirm route coverage and seat availability with the School Bursar or Principal WhatsApp ' +
              `${WA_LINK} during admissions interviews.</p>`
          ) +
            buttons(
              [
                { label: 'Apply &amp; Request Transport', href: '/apply', style: 'btnWhite' },
                { label: 'WhatsApp Principal', href: WA_HREF, style: 'btnWhite', outline: true, target: '_blank' },
              ],
              'Left'
            ),
          { imageFirst: true, bg: 'gray-dark' }
        ),
        'Small'
      ),

      area(
        'white',
        h(2, 'Transport Questions &amp; Safety Expectations', true) +
          accordion([
            {
              title: 'When are Day transport fares paid?',
              html: `<p>Transport is billed per term alongside tuition and recorded on the Bursar’s term slip before Day scholars report on 1 February 2027. Confirm seat availability and 2027 route fares at registration. ${tag('OQ-04', 'bursar')}</p>`,
            },
            {
              title: 'What are morning pickup times and parent handover procedures?',
              html: `<p>${tag('OQ-19')} <strong>Sample Policy Note:</strong> Specific morning pickup times, designated roadside stages, and authorized-guardian drop-off sign-off procedures are issued per route by school administration ahead of term opening.</p>`,
            },
            {
              title: 'Can Day scholars switch to Boarding mid-year or at Primary 6?',
              html: `<p>Yes. Families may transition learners into Boarding at term start — and all scholars move to Boarding for Primary 6 and Primary 7 candidate preparation. Review full <a href="/requirements-and-buy-out">Boarding Requirements</a> when switching.</p>`,
            },
            {
              title: 'Is transport included in the Requirements Cash Buy-Out?',
              html: '<p>No. The optional requirements buy-out (UGX 210,000 – 568,000) covers scholastic and cleaning supplies only; Day-scholar bus transport is separate and optional by zone.</p>',
            },
          ])
      ),

      closingCta(
        'Confirm Your Route Before Term Opens',
        'Check fees, apply online, or contact Nsaggu Campus via WhatsApp to verify your transport stage.'
      ),
    ],
  }),
};
