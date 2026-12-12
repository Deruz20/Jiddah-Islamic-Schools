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
  mapCard,
  page,
} from '../lib/blocks.mjs';
import { IMG, BANNER } from '../lib/images.mjs';

const OFFICE_PHONE = '+256 705 399 893 / +256 745 527 821';
const ALT_PHONE = '+256 788 057 499 / +256 774 893 168';
const OFFICE_EMAIL = '<a href="mailto:info@jiddahislamicschools.ac.ug">info@jiddahislamicschools.ac.ug</a>';
const ADMISSIONS_EMAIL = '<a href="mailto:admissions@jiddahislamicschools.ac.ug">admissions@jiddahislamicschools.ac.ug</a>';

const ABOUT_MENU = [
  ['About Jiddah', '/about-jiddah'],
  ['Mission, Vision &amp; Values', '/mission-vision-values'],
  ['Headteacher’s Welcome', '/headteachers-welcome'],
  ['Board &amp; Governance', '/board-of-governors'],
  ['Leadership &amp; Staff', '/staff-directory'],
  ['Campus &amp; Facilities', '/campus-and-facilities'],
  ['Community Events', '/community-events'],
  ['Find Us in Nsaggu', '/find-us'],
  ['School News', '/news'],
];

const ADMISSIONS_MENU = [
  ['Why Choose Jiddah', '/admissions'],
  ['Online Admissions Portal', '/admissions-portal'],
  ['2027 School Fees', '/school-fees'],
  ['Requirements &amp; Buy-Out', '/requirements-and-buy-out'],
  ['Orphans Bursary &amp; Aid', '/orphans-bursary'],
  ['Diaspora &amp; Transfers', '/diaspora-and-transfers'],
  ['Visit Nsaggu Campus', '/visit-jiddah'],
  ['Transport Zones', '/transport-zones'],
  ['Admissions FAQ', '/admissions-faq'],
];

const LANDMARKS = [
  'Kampala / Natete (off Kampala – Masaka Road) or Busega / Kyengera',
  'Nsangi &amp; Kinawa corridor onto Nakawuka Road',
  'Kasenge junction (toward Buddo)',
  'Kitemu &amp; Kisozi trading centres',
  'Nkungulutale Primary School &amp; Munkabira approach',
  'Nsaggu Campus — Jiddah Islamic Nursery &amp; Primary School',
];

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

const newsPost = ({ title, date, img, alt, bodyHtml, ctaLabel, ctaHref }) =>
  `<div class="postsItem"><div class="postsItemWrap">` +
  h(5, title) +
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
      desc: 'An integrated Nursery, Primary (Day &amp; Boarding), and Full-Time Tahfeedh community at Nsaggu along Nakawuka Road — keeping every child’s interest, safety, and happiness central.',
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
              'Situated in Nsaggu along Nakawuka Road in Wakiso District, Jiddah serves families across Wakiso, Greater Kampala, and the Ugandan diaspora seeking strong primary academics rooted in daily Salah, Qur’an fluency, and respectful Islamic Adab.'
            ) +
            scrollCards([
              {
                title: 'Mission, Vision &amp; Values',
                html: 'Anchored in our motto <em>“Strive For Life And Here After”</em> and five core values: God Fearing, Quality Education, Academic Excellence, Transparency, and Self-Reliance. <a href="/mission-vision-values">Read our ethos</a>.',
                img: IMG.facade,
              },
              {
                title: 'Headteacher’s Welcome',
                html: 'Read Principal Luqman Swaleh Ngobi’s welcome address and discover how our “Parent Teachers” guide every child’s learning and conduct. <a href="/headteachers-welcome">Read welcome message</a>.',
                img: IMG.courtyard,
              },
              {
                title: 'Leadership &amp; Governance',
                html: 'Meet the Headteacher, Board of Governors, Theology directorate, School Bursar, and boarding caregivers stewarding Nsaggu Campus. <a href="/staff-directory">View directory</a>.',
                img: IMG.podium,
              },
              {
                title: 'Campus &amp; Facilities',
                html: 'Explore our primary classroom blocks, paved assembly courtyard, campus Masjid, supervised dormitories, dining hall, and 2027 CAPE aquatics &amp; sports grounds. <a href="/campus-and-facilities">Tour facilities</a>.',
                img: IMG.campusSky,
              },
              {
                title: 'Location &amp; Directions',
                html: 'Follow the Kampala / Natete to Munkabira landmarks along Nakawuka Road or inspect our interactive campus map and road guide. <a href="/find-us">View directions</a>.',
                img: IMG.van,
              },
            ]) +
            h(3, 'Every child’s interest, safety, and happiness remain central to everything we do.', true)
        )
      ),

      area(
        'gray-dark',
        sidebar(
          h(3, 'Our Story &amp; Journey') +
            p('Building a flagship Ugandan Islamic primary and residential Tahfeedh centre in Nsaggu, Wakiso District.'),
          content(
            '<p>Jiddah Islamic Nursery and Primary School was established in Wakiso District to answer a deeply felt need among Ugandan Muslim families: a safe, disciplined, high-achieving primary school where national UNEB curriculum excellence grows seamlessly alongside authentic Islamic character, Arabic literacy, and Holy Qur’an memorization.</p>' +
              '<p>From Early Childhood Nursery through Primary 7 — and through our dedicated Full-Time Residential Tahfeedh wing — scholars flourish inside a calm 04:00 AM to 10:00 PM rhythm guided by educators who serve as “Parent Teachers.”</p>'
          ) +
            spacer(16) +
            image(
              '/images/home/timeline-jiddah.svg',
              'Jiddah Islamic Schools institutional milestones from foundation through dual IPLE/PLE excellence, Full-Time Tahfeedh, and 2027 CAPE expansion'
            ) +
            spacer(24) +
            threeCol([
              content(
                '<h4>Integrated NCDC &amp; Theology</h4><p>Strong Ugandan primary education alongside Yasarnah, Qur’an, Aqeedah, Adab, and Hadith — preparing candidates for both P.6 IPLE and P.7 UNEB PLE.</p>'
              ),
              content(
                '<h4>Day, Boarding &amp; Tahfeedh</h4><p>Flexible Day and Boarding pathways from Nursery to P.5, strictly Boarding candidate classes in P.6 and P.7, and a dedicated Full-Time Residential Tahfeedh centre.</p>'
              ),
              content(
                '<h4>Safe Residential Care</h4><p>Balanced campus meals protected by our zero-external-snacks safety rule, overnight dormitory security lighting, and attentive warden supervision.</p>'
              ),
            ])
        )
      ),

      area(
        'gray-light',
        h(2, 'Jiddah at a Glance', true) +
          stats([
            { n: '98%', label: 'Primary 7 First-Choice Secondary Qualification' },
            { n: '18:1', label: 'Learner-to-Parent-Teacher Ratio' },
            { n: '30 Juz', label: 'Full-Time Residential Hifdh &amp; 6 Classical Mutuun' },
            { n: '5x', label: 'Daily Congregational Prayers &amp; Mosque Adhkar' },
          ])
      ),

      area(
        'white',
        split(
          IMG.assembly,
          'Jiddah Islamic Schools scholars assembled in forest-green and amber-orange uniforms at Nsaggu Campus',
          content(
            '<h3>Why Families Choose Nsaggu Campus</h3>' +
              '<p>Located off the Kampala–Masaka corridor along Nakawuka Road, our campus combines disciplined classroom teaching with clear parent communication and practical 2027 life skills.</p>'
          ) +
            list([
              'Dual examination preparation: P.6 IPLE followed by uninterrupted P.7 UNEB PLE focus.',
              'Full-Time Tahfeedh memorizing the Holy Qur’an and six classical Islamic Mutuun.',
              '2027 CAPE enrichment: Swimming, Football, Netball, Fire Safety, and Running.',
              'Compassionate Orphans Bursary reviewed confidentially with NIRA documentation.',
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
              img: IMG.nurseryTeacher,
              href: '/academics',
              desc: '<p>NCDC Nursery and Primary progression integrated with daily Islamic Studies.</p>',
            },
            {
              title: 'Full-Time Tahfeedh',
              img: IMG.quran,
              href: '/tahfeedh',
              desc: '<p>Dedicated residential Qur’an memorization and six classical Islamic texts.</p>',
            },
            {
              title: 'Daily Programme',
              img: IMG.courtyard,
              href: '/daily-programme',
              desc: '<p>Structured 04:00 AM – 10:00 PM boarding routine balancing Salah, class, and rest.</p>',
            },
            {
              title: '2027 Admissions',
              img: IMG.facade,
              href: '/admissions-portal',
              desc: '<p>Clear entry steps, interviews from 11 January 2027, fees, and transport routes.</p>',
            },
          ])
      ),

      closingCta(
        'Begin Your Family’s Journey at Jiddah',
        'Launch our SIS Online Admissions Portal or schedule a guided campus tour along Nakawuka Road.'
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
              'Published from Jiddah Islamic Schools’ official charter and brochure, our Vision and Mission keep every academic, spiritual, and boarding decision grounded in child safety, happiness, and balanced excellence.'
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
        h(2, 'How Our Values Come Alive Each Term', true) +
          p(
            'Across every wing of Nsaggu Campus, our five core values shape classroom instruction, worship, recreation, and family care.',
            true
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
              '<h5>Compassion &amp; Access</h5><p>Our Orphans Bursary pathway and Ramadhan care programme reflect genuine Islamic solidarity for every child.</p>'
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
        'Schedule a guided campus visit or speak directly with our Admissions Office.'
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
      desc: 'A warm welcome from Principal Luqman Swaleh Ngobi to parents and guardians considering Jiddah Islamic Schools.',
      img: BANNER.about,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Office of the Headteacher') +
            p('Guidance for prospective and returning families at Nsaggu Campus along Nakawuka Road.') +
            callout(
              `<strong>Admissions &amp; Principal’s Office</strong><br>Tel: ${OFFICE_PHONE}<br>Alt: ${ALT_PHONE}<br>Email: ${OFFICE_EMAIL}<br>Hours: Mon – Sun, 8:00 AM – 5:00 PM`,
              'mint'
            ) +
            spacer(16) +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          content(
            '<h2>Welcome to the Jiddah Islamic Schools Family</h2>' +
              '<p><span lang="ar" dir="rtl" class="jbArabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span> — Assalamu Alaikum Warahmatullahi Wabarakatuh. All praise is due to Allah, Lord of the Worlds, and peace and blessings be upon our Noble Prophet Muhammad (peace be upon him).</p>' +
              '<p>Choosing a nursery, primary, or residential Qur’an school is one of the most sacred investments a family makes. At Jiddah Islamic Nursery and Primary School, we honour the trust parents place in us when they bring their sons and daughters to Nsaggu — whether as Day scholars returning home each afternoon or as Boarding and Full-Time Tahfeedh scholars living in our daily care.</p>' +
              '<p>Our mission places each child’s interest, safety, and happiness at the heart of every hour. Across Early Childhood Nursery, Lower Primary, and Upper Primary, our dedicated “Parent Teachers” cultivate fluent readers, disciplined thinkers, and confident candidates ready for both the Primary 6 Islamic Primary Leaving Examination (IPLE) and Primary 7 UNEB Primary Leaving Examination (PLE). Alongside strong national academics, our timetable protects time for the five daily congregational prayers, morning Aqeedah and Adab, Yasarnah, and Holy Qur’an recitation.</p>' +
              '<p>With the expansion of our 2027 Creative Art and Physical Education (CAPE) programme — including swimming, football, netball, fire safety, and athletics — every child grows strong in body, sharp in intellect, and anchored in Taqwa. I warmly invite you to visit Nsaggu Campus, meet our faculty, and partner with us as we strive for this life and the Hereafter.</p>' +
              '<p style="margin-top:20px;"><strong>Luqman Swaleh Ngobi</strong><br><em>Headteacher / Principal, Jiddah Islamic Nursery and Primary School</em></p>'
          )
        )
      ),

      area(
        'gray-light',
        h(2, 'Core Commitments to Every Family', true) +
          threeCol([
            callout(
              '<h4>“Parent Teachers” Partnership</h4><p>Educators and boarding caregivers mentor learners with both firm academic standards and genuine parental warmth.</p>',
              'mint'
            ),
            callout(
              '<h4>Structured Safety &amp; Nutrition</h4><p>Balanced campus meals, strict zero-external-snacks rules, and supervised residential routines protect learner wellbeing.</p>',
              'mint'
            ),
            callout(
              '<h4>Transparent Communication</h4><p>Advance term circulars, Visitation &amp; Careers Day, our SIS Parent Portal, and open campus office hours keep families informed.</p>',
              'mint'
            ),
          ])
      ),

      area(
        'gray-dark',
        split(
          IMG.courtyard,
          'Jiddah Islamic Primary classroom block and paved assembly courtyard at Nsaggu Campus',
          content(
            '<h3>Term 1 2027 Intake &amp; Reporting Schedule</h3>' +
              '<p>Admissions interviews open Monday, 11 January 2027 (8:00 AM – 5:00 PM) at Nsaggu Campus. Boarding scholars report 30 – 31 January 2027, and Day scholars begin classes Monday, 1 February 2027.</p>'
          ) + button('Launch Admissions Portal', '/admissions-portal', { style: 'btnWhite', align: 'Left' }),
          { imageFirst: true, bg: 'gray-dark' }
        ),
        'Small'
      ),

      area(
        'gray-light',
        h(2, 'Practical Questions Before Your First Visit', true) +
          accordion([
            {
              title: 'What documents should families carry to an admissions interview?',
              html: '<p>Bring your child’s previous school report card (if transferring), a copy of their NIRA birth certificate, immunization card (Nursery), and passport-size photographs. Additional religious and LC1 recommendations apply for Full-Time Tahfeedh, and NIRA records for the Orphans Bursary.</p>',
            },
            {
              title: 'Why are Primary 6 and Primary 7 strictly Boarding classes?',
              html: '<p>Primary 6 candidates sit the national Islamic Primary Leaving Examination (IPLE) and Primary 7 candidates prepare exclusively for UNEB PLE. Boarding residency removes daily commuting fatigue and secures supervised evening preps from 07:10 PM to 10:00 PM.</p>',
            },
            {
              title: 'How can parents reach administration during the school week?',
              html: `<p>Families may telephone the Main Office on <strong>${OFFICE_PHONE}</strong>, email ${OFFICE_EMAIL}, sign into the <a href="/parent-portal">SIS Parent Portal</a>, or visit Nsaggu Campus Monday through Sunday between 8:00 AM and 5:00 PM.</p>`,
            },
          ])
      ),

      closingCta(
        'Visit Nsaggu Campus or Apply Online',
        'Meet our administration team in person or submit your child’s 2027 application via our Online Admissions Portal.',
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
      desc: 'Administration, academic coordinators, theology tutors, and boarding caregivers serving learners at Jiddah Islamic Schools.',
      img: BANNER.about,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Our “Parent Teachers” Team') +
            p(
              'Jiddah’s educators, Sheikhs, matrons, and administrative officers work as one unified community to uphold safety, Adab, and academic distinction.'
            ) +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          h(2, 'Dedicated Educators &amp; Pastoral Mentors') +
            p(
              'Across our Early Childhood wing, Lower and Upper Primary classes, Full-Time Tahfeedh centre, and residential boarding houses, every staff member serves as a “Parent Teacher” — tracking not only examination readiness, but also prayer consistency, personal neatness, emotional wellbeing, and future secondary-school aspirations.'
            ) +
            callout(
              `<p><strong>Main Administration Desk:</strong> Open Monday – Sunday, 8:00 AM – 5:00 PM at Nsaggu Campus · Tel: <strong>${OFFICE_PHONE}</strong> · Email: ${OFFICE_EMAIL}</p>`,
              'mint'
            )
        )
      ),

      area(
        'gray-light',
        h(2, 'Executive Administration &amp; Campus Offices', true) +
          p(
            'Core administrative leadership guiding instruction, Islamic Tarbiyah, transparent finance, and residential safeguarding.',
            true
          ) +
          team([
            {
              name: 'Luqman Swaleh Ngobi',
              role: 'Headteacher / Principal',
              extra: 'Executive School Leadership, Parent Relations &amp; Admissions',
              email: 'principal@jiddahislamicschools.ac.ug',
            },
            {
              name: 'Office of Academic Affairs',
              role: 'Deputy Headteacher — Academics',
              extra: 'NCDC Curriculum Delivery, Continuous Assessment &amp; UNEB PLE',
              email: 'academics@jiddahislamicschools.ac.ug',
            },
            {
              name: 'Directorate of Theology &amp; Tahfeedh',
              role: 'Dean of Theology &amp; Full-Time Hifdh',
              extra: 'Yasarnah, Holy Qur’an, P.6 IPLE &amp; Six Classical Mutuun',
              email: 'theology@jiddahislamicschools.ac.ug',
            },
            {
              name: 'Office of the School Bursar',
              role: 'School Bursar &amp; Finance Officer',
              extra: 'Tuition, SchoolPay, Uniform Store, Buy-Out &amp; Orphans Bursary',
              email: 'bursar@jiddahislamicschools.ac.ug',
            },
            {
              name: 'Boarding &amp; Welfare Directorate',
              role: 'Senior Boarding Matron &amp; Boys’ Warden',
              extra: 'Dormitory Care, Halal Catering, Sickbay &amp; Student Safeguarding',
              email: 'welfare@jiddahislamicschools.ac.ug',
            },
          ])
      ),

      area(
        'white',
        h(2, 'Academic Wings &amp; Programme Departments', true) +
          p(
            'Specialist faculty teams leading Nursery, Lower Primary, Upper Primary candidate preparation, and CAPE co-curricular life.',
            true
          ) +
          team([
            {
              name: 'Nursery &amp; ECD Faculty',
              role: 'Early Childhood Development Wing',
              extra: 'Baby, Middle &amp; Top Class literacy, numeracy &amp; gentle Du’a',
              email: 'nursery@jiddahislamicschools.ac.ug',
            },
            {
              name: 'Lower Primary Faculty',
              role: 'Primary 1 – Primary 3 Department',
              extra: 'NCDC Thematic curriculum, phonics &amp; morning Yasarnah',
              email: 'academics@jiddahislamicschools.ac.ug',
            },
            {
              name: 'Upper Primary Candidate Faculty',
              role: 'Primary 4 – Primary 7 Department',
              extra: 'UNEB core subjects, P.6 IPLE &amp; P.7 supervised evening preps',
              email: 'candidates@jiddahislamicschools.ac.ug',
            },
            {
              name: 'CAPE &amp; Athletics Department',
              role: 'Sports, Aquatics &amp; Life Skills Wing',
              extra: 'Swimming, Football, Netball, Fire Safety &amp; Four Houses',
              email: 'cape@jiddahislamicschools.ac.ug',
            },
          ])
      ),

      area(
        'gray-dark',
        h(2, 'Three Pillars of Staff Accountability', true) +
          threeCol([
            content(
              '<h4>Academic Supervision</h4><p>Coordinated lesson delivery across NCDC subjects, weekly continuous assessment, and structured evening preps for boarding candidates.</p>'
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
        h(2, 'Direct Department Contact Directory', true) +
          table(
            ['Office / Desk', 'Matters Handled', 'Direct Contact Channel'],
            [
              [
                'Principal &amp; Admissions Office',
                'Admissions assessments, campus tours, Orphans Bursary, diaspora transfers',
                `${OFFICE_PHONE} · ${ADMISSIONS_EMAIL}`,
              ],
              [
                'Academics &amp; Theology Directorate',
                'Class placement, P.6 IPLE, P.7 UNEB PLE, Full-Time Tahfeedh',
                `${ALT_PHONE} · <a href="mailto:academics@jiddahislamicschools.ac.ug">academics@jiddahislamicschools.ac.ug</a>`,
              ],
              [
                'School Bursar &amp; Uniform Store',
                'Tuition statements, SchoolPay codes, uniforms, cash buy-out, transport zones',
                `${OFFICE_PHONE} · <a href="mailto:bursar@jiddahislamicschools.ac.ug">bursar@jiddahislamicschools.ac.ug</a>`,
              ],
              [
                'Boarding Welfare &amp; Matron Desk',
                'Dormitory check-in, health/allergies, Ramadhan catering, Visitation Day',
                `${ALT_PHONE} · <a href="mailto:welfare@jiddahislamicschools.ac.ug">welfare@jiddahislamicschools.ac.ug</a>`,
              ],
            ]
          )
      ),

      closingCta(
        'Schedule a Meeting or Campus Tour',
        'Visit Nsaggu Campus (Mon – Sun, 8:00 AM – 5:00 PM) or message our office through the Contact page.'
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
      desc: 'Primary classroom blocks, paved assembly courtyard, Campus Masjid, supervised boarding quarters, dining hall, and 2027 CAPE grounds at Nsaggu.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Nsaggu Campus Environment') +
            p(
              'Located in peaceful Nsaggu along Nakawuka Road in Wakiso District, our self-contained compound unites learning, worship, halal dining, and boarding care.'
            ) +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          h(2, 'Designed Around Safety, Worship &amp; Academic Focus') +
            p(
              'Away from inner-city congestion yet easily reached along Nakawuka Road, Nsaggu Campus offers bright ventilated classrooms, an open paved assembly courtyard, dedicated prayer and Tahfeedh spaces, and secure residential dormitories.'
            ) +
            image(
              IMG.facade,
              'Wide exterior view of Jiddah Islamic Schools main building facade and paved assembly courtyard at Nsaggu'
            )
        )
      ),

      area(
        'gray-light',
        split(
          IMG.courtyard,
          'Jiddah Islamic Primary classroom block and paved assembly courtyard during morning activity',
          content(
            '<h3>Classroom Blocks &amp; Assembly Courtyard</h3>' +
              '<p>Our primary building blocks face an open central assembly courtyard that keeps Nursery, Lower Primary, Upper Primary, and Tahfeedh transitions orderly, visible, and calmly supervised.</p>'
          ) +
            list([
              'Clear sightlines across the paved assembly courtyard and classroom entrances.',
              'Dedicated schedule moving learners smoothly between prayer, secular lessons, and meals.',
              'Campus-wide ban on external snacks and drinks protecting every child’s nutrition.',
            ]) +
            button('Book a Campus Visit', '/visit-jiddah', { align: 'Left' }),
          { imageFirst: true, bg: 'gray-light' }
        ),
        'Small'
      ),

      area(
        'white',
        h(2, 'Campus Facilities &amp; Learning Spaces', true) +
          p(
            'Every facility at Nsaggu Campus is purpose-built to support whole-child Islamic and academic development.',
            true
          ) +
          fourCol([
            callout(
              '<h4>Classrooms, ICT &amp; Library</h4><p>Dedicated rooms for Nursery (Baby, Middle, Top), Lower Primary (P.1–P.3), Upper Primary (P.4–P.7), reading library shelves, and supervised computer literacy.</p>',
              'mint'
            ),
            callout(
              '<h4>Campus Masjid &amp; Tahfeedh Wing</h4><p>Anchors all five daily congregational prayers, morning and evening Adhkar, Aqeedah &amp; Adab lessons, and quiet Hifdh halqa study circles.</p>',
              'mint'
            ),
            callout(
              '<h4>Supervised Boarding Quarters</h4><p>Separate, well-ventilated boys’ and girls’ dormitories locked promptly at 04:30 AM after morning wake-up, with overnight security lighting and matron oversight.</p>',
              'mint'
            ),
            callout(
              '<h4>Halal Kitchen &amp; CAPE Grounds</h4><p>Hygienic campus kitchen preparing balanced daily meals (zero outside snacks permitted) alongside outdoor grounds supporting Swimming, Football, Netball, Fire Safety, and Running.</p>',
              'mint'
            ),
          ])
      ),

      area(
        'gray-dark',
        h(2, 'Inside Nsaggu Campus — Photo Gallery', true) +
          p(
            'Click any photograph below to inspect our classrooms, assembly courtyard, Nursery wing, CAPE swimming, Ramadhan Iftar hall, and graduation grounds.',
            true
          ) +
          gallery([
            { src: IMG.campusSky, alt: 'Jiddah Islamic Schools campus block beneath clear Wakiso skies' },
            { src: IMG.facade, alt: 'Jiddah Islamic Schools main building facade and courtyard at Nsaggu' },
            { src: IMG.courtyard, alt: 'Morning courtyard view at Jiddah Islamic Primary School' },
            { src: IMG.assembly, alt: 'Scholars gathered in green and orange uniforms for morning assembly' },
            { src: IMG.nurseryTeacher, alt: 'Early Childhood teacher guiding Nursery pupils inside the classroom' },
            { src: IMG.swimPool, alt: 'Jiddah Islamic Schools learners taking part in supervised CAPE swimming' },
            { src: IMG.iftarHall, alt: 'Campus Ramadhan Iftar community gathering inside the school hall' },
            { src: IMG.grad2026, alt: 'Class of 2026 Graduation celebration at Nsaggu Campus' },
          ])
      ),

      area(
        'white',
        twoCol(
          callout(
            '<h3>Campus Masjid &amp; Tahfeedh Wing</h3>' +
              '<p>Our campus prayer hall serves as the spiritual heartbeat of Nsaggu — welcoming scholars for Dawn Subhi, Dhuhr, Asr, Maghrib, and Isha prayers as well as Jumu’ah Khutbahs and Ramadhan nights. <a href="/masjid-endowment"><strong>Support our Masjid &amp; Waqf Fund →</strong></a></p>',
            'gold'
          ),
          callout(
            '<h3>Written Dormitory Safety Directives</h3>' +
              '<ul>' +
              '<li>Assigned teachers and wardens supervise every transition across the 23-slot daily timetable.</li>' +
              '<li>Dormitory security lights remain illuminated overnight and are switched off only during daytime.</li>' +
              '<li>Learners exit dormitories at 04:30 AM in full uniform; daytime entry requires Teacher-on-Duty approval.</li>' +
              '</ul>',
            'forest'
          )
        )
      ),

      closingCta(
        'Come Walk the Nsaggu Compound in Person',
        'Schedule a guided tour (Mon – Sun, 8:00 AM – 5:00 PM) to see our classrooms, Masjid, and boarding care firsthand.'
      ),
    ],
  }),

  /* ========================================================================
   * 6. FIND US
   * ====================================================================== */
  'find-us': page({
    title: 'Find Us in Nsaggu',
    banner: {
      title: 'Location &amp; Directions',
      desc: 'Directions, official road map, and live campus map for Jiddah Islamic Nursery and Primary School at Nsaggu, Nakawuka Road, Wakiso District.',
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
            p(`<strong>Telephone</strong><br>${OFFICE_PHONE}<br>${ALT_PHONE}`) +
            p(`<strong>Email</strong><br>${OFFICE_EMAIL}`) +
            p('<strong>Campus Office Hours</strong><br>Monday – Sunday<br>8:00 AM – 5:00 PM') +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          h(2, 'Visiting Jiddah Islamic Schools') +
            p(
              'Our campus sits off the Kampala–Masaka corridor along Nakawuka Road in Nsaggu, conveniently accessible for Day families across Wakiso as well as Boarding and Tahfeedh families travelling from Greater Kampala, Entebbe Airport, and upcountry districts.'
            ) +
            mapCard()
        )
      ),

      area(
        'gray-light',
        h(2, 'Official Road Map &amp; Approach Landmarks', true) +
          p(
            'Follow our official directional road map and approach landmarks as you travel along Nakawuka Road to Nsaggu:',
            true
          ) +
          twoCol(
            callout(
              '<h3>Corridor Landmarks</h3><ol>' +
                LANDMARKS.map((l) => `<li>${l}</li>`).join('') +
                '</ol>' +
                '<p>Turn off Kampala–Masaka Road at Natete (or Busega / Kyengera via Nsangi) onto Nakawuka Road, proceed through Kasenge, Kitemu, and Kisozi toward Munkabira and Nsaggu to reach the Jiddah Islamic Schools main gate.</p>',
              'forest'
            ),
            image(
              IMG.roadmap,
              'Official Jiddah Islamic Schools directional road map from Kampala, Natete, Busega, Kyengera, Nsangi, Kisozi, and Munkabira to Nsaggu'
            )
          )
      ),

      area(
        'white',
        h(2, 'Travel Tips for Visiting Parents', true) +
          threeCol([
            callout(
              `<h4>Call Ahead for Gate Assistance</h4><p>Reach the Main Office on <strong>${OFFICE_PHONE}</strong> before setting off if you would like real-time landmark guidance from Natete or Nsangi.</p>`,
              'mint'
            ),
            callout(
              '<h4>Day-Scholar School Van Routes</h4><p>Families residing along Butega, Nalubudde, Kisozi, Kasenge, or Nakawuka can review our <a href="/transport-zones">School Transport Zones</a>.</p>',
              'mint'
            ),
            callout(
              '<h4>Book a Guided Campus Tour</h4><p>Admissions interviews and tours run throughout the week (8:00 AM – 5:00 PM). <a href="/visit-jiddah">Book your family tour online</a> ahead of reporting weekends.</p>',
              'mint'
            ),
          ])
      ),

      area(
        'gray-dark',
        split(
          IMG.facade,
          'Jiddah Islamic Schools main building facade along Nakawuka Road',
          content(
            '<h3>Schedule Your Campus Visit</h3>' +
              '<p>Walking the courtyard, inspecting classrooms and dormitories, and speaking directly with our Headteacher gives parents genuine peace of mind before Term 1 begins.</p>'
          ) +
            buttons(
              [
                { label: 'Book a Campus Visit', href: '/visit-jiddah', style: 'btnWhite' },
                { label: 'Contact Office', href: '/contact-us', style: 'btnWhite', outline: true },
              ],
              'Left'
            ),
          { imageFirst: false, bg: 'gray-dark' }
        ),
        'Small'
      ),

      area(
        'white',
        h(2, 'Campus Location Quick Reference', true) +
          table(
            ['Reference Item', 'Official Campus Information'],
            [
              ['Formal Name', 'Jiddah Islamic Nursery and Primary School'],
              ['Campus Location', 'Nsaggu, Nakawuka Road, Wakiso District, Uganda'],
              ['Postal Address', 'P.O. Box 34008, Kampala (U)'],
              ['Corridor Landmarks', 'Kampala / Natete &amp; Busega → Nsangi → Kasenge → Kitemu → Kisozi → Munkabira → Nsaggu'],
              ['Telephone Lines', `${OFFICE_PHONE} · ${ALT_PHONE}`],
              ['Official Email', `${OFFICE_EMAIL} · ${ADMISSIONS_EMAIL}`],
            ]
          )
      ),

      closingCta(
        'Need Directions or Ready to Apply?',
        'Book a campus tour, contact our office, or begin your 2027 online application today.'
      ),
    ],
  }),

  /* ========================================================================
   * 7. NEWS
   * ====================================================================== */
  news: page({
    title: 'News & Campus Dispatches',
    banner: {
      title: 'School News',
      desc: 'Campus announcements, graduation highlights, 2027 CAPE aquatics &amp; athletics updates, and Term 1 circular dispatches from Nsaggu.',
      img: BANNER.about,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'School Dispatches') +
            p(
              'Stay informed on admissions openings, graduation celebrations, Visitation &amp; Careers Day notices, and termly school life updates.'
            ) +
            quickMenu(ABOUT_MENU, 'About Jiddah'),
          h(2, 'Latest Stories from Nsaggu Campus') +
            p(
              'Explore recent milestones across our Nursery, Primary, Full-Time Tahfeedh, and CAPE programmes — from our memorable Class of 2026 Graduation to our upcoming Term 1 2027 intake and Campus Ramadhan season.'
            )
        )
      ),

      area(
        'gray-light',
        h(2, 'Featured Dispatches &amp; Announcements', true) +
          `<div class="mwPageBlock BlogsPosts"><div class="blockContents"><div class="postsList"><div class="postsListWrap">` +
          newsPost({
            title: 'Class of 2026 Graduation &amp; Academic Honours Celebration',
            date: 'Campus Dispatch · October 2026',
            img: IMG.grad2026,
            alt: 'Class of 2026 Graduation celebration at Jiddah Islamic Schools Nsaggu Campus',
            bodyHtml:
              'Families, community elders, and “Parent Teachers” gathered at Nsaggu Campus to celebrate our 2026 graduands in a joyful ceremonial procession recognizing academic distinction, Holy Qur’an recitation, and exemplary Islamic Adab.',
            ctaLabel: 'View Graduation Photo Album',
            ctaHref: '/photo-albums',
          }) +
          newsPost({
            title: 'Term 1 2027 Admissions Assessments Open Monday, 11 January 2027',
            date: 'Admissions Dispatch · 2027 Intake',
            img: IMG.assembly,
            alt: 'Jiddah Islamic Schools learners assembled in green and orange uniforms',
            bodyHtml:
              'Jiddah Islamic Schools welcomes new and transferring families for Term 1 2027 placement assessments starting Monday, 11 January 2027 (8:00 AM – 5:00 PM) at Nsaggu Campus. Boarding scholars report 30 – 31 January 2027, followed by Day scholars on Monday, 1 February 2027.',
            ctaLabel: 'Launch Online Admissions Portal',
            ctaHref: '/admissions-portal',
          }) +
          newsPost({
            title: '2027 CAPE Swimming, Athletics &amp; Visitation / Careers Day (27 March)',
            date: 'Student Life Dispatch · Term 1 2027',
            img: IMG.swimLesson,
            alt: 'Jiddah Islamic Schools scholars participating in supervised CAPE swimming',
            bodyHtml:
              'Our 2027 Creative Art and Physical Education (CAPE) programme expands structured Swimming, Football, Netball, Fire Safety, and Running across all four school houses. Families are invited to mark Saturday, 27 March 2027 for Term 1 Visitation &amp; Careers Day.',
            ctaLabel: 'Explore CAPE &amp; Four Houses',
            ctaHref: '/cape-and-sports',
          }) +
          newsPost({
            title: 'Preparing Together for Campus Ramadhan Iftar &amp; Eid al-Fitr',
            date: 'Faith &amp; Community Dispatch · Term 1 2027',
            img: IMG.iftarFruits,
            alt: 'Fresh fruits prepared for communal Ramadhan Iftar at Jiddah Islamic Schools',
            bodyHtml:
              'Term 1 2027 welcomes the blessed month of Ramadhan on campus (expected 8 February 2027) followed by Eid al-Fitr (expected 10 March 2027, subject to moon sighting), complete with nutritious Suhoor and Iftar hospitality and heightened Qur’an circles.',
            ctaLabel: 'Explore Ramadhan &amp; Eid Life',
            ctaHref: '/ramadhan-and-eid',
          }) +
          `</div></div></div></div>`
      ),

      area(
        'white',
        h(3, 'Term 1 2027 Official Bulletin Dates') +
          simplePostList([
            {
              title: 'Admissions Assessments Begin (8:00 AM – 5:00 PM)',
              date: 'Monday, 11 January 2027',
              note: 'Nsaggu Campus · Nursery, Primary &amp; Full-Time Tahfeedh',
              href: '/admissions-portal',
            },
            {
              title: 'Boarding &amp; Day Reporting Weekend',
              date: '30 – 31 January &amp; 1 February 2027',
              note: 'Bring circular requirements or choose optional cash buy-out',
              href: '/requirements-and-buy-out',
            },
            {
              title: 'Annual Visitation &amp; Careers Mentorship Day',
              date: 'Saturday, 27 March 2027',
              note: 'Book review with teachers &amp; zero-external-snacks policy observed',
              href: '/visitation-day',
            },
            {
              title: 'Official Closing of Term 1 2027 &amp; Report Cards',
              date: 'Friday, 30 April 2027',
              note: 'View the full 2027 Three-Term Academic Calendar',
              href: '/calendar',
            },
          ])
      ),

      area(
        'gray-dark',
        callout(
          `<h3>Official Circulars &amp; SIS Family Updates</h3><p>Download signed Term 1 2027 circulars directly on our <a href="/circulars">Circulars &amp; Downloads</a> page, log into the <a href="/parent-portal">SIS Parent Portal</a>, or call our Main Office on <strong>${OFFICE_PHONE}</strong>.</p>`,
          'forest'
        )
      ),

      closingCta(
        'Stay Connected With Nsaggu Campus',
        'Explore our 2027 calendar, RSVP for an upcoming community event, or begin your child’s online application.'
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
              'Enrolling at Jiddah Islamic Schools follows a transparent four-step path so families understand tuition, class placement, uniform fittings, and reporting requirements upfront.'
            ) +
            fourCol([
              callout(
                '<h4>Step 1 · Apply Online</h4><p>Submit your child’s details in our <a href="/admissions-portal#apply">SIS Online Admissions Portal</a> or visit Nsaggu Campus directly.</p>',
                'mint'
              ),
              callout(
                '<h4>Step 2 · Assessment</h4><p>From <strong>11 Jan 2027</strong> (8:00 AM – 5:00 PM). Carry prior report card, birth certificate copy, and passport photos. Assessment fee: <strong>UGX 20,000</strong>.</p>',
                'mint'
              ),
              callout(
                '<h4>Step 3 · Placement</h4><p>Complete the official Admission Form (<strong>UGX 30,000</strong>) and receive your child’s class placement, uniform fitting, and SchoolPay fee slip.</p>',
                'mint'
              ),
              callout(
                '<h4>Step 4 · Report</h4><p>Boarding reports <strong>30–31 Jan 2027</strong>; Day reports <strong>1 Feb 2027</strong> with physical supplies or optional cash buy-out.</p>',
                'mint'
              ),
            ]) +
            spacer(20) +
            downloads([
              {
                title: 'Term 1 2027 Official Parent Circular (PDF)',
                note: 'Complete intake dates, fees, boarding rules, CAPE programme &amp; Orphans Bursary guidelines.',
                href: '/files/Jiddah_Term1_2027_Parent_Circular.pdf',
              },
              {
                title: '2027 Full-Time Residential Tahfeedh Circular (PDF)',
                note: 'Entry requirements, religious &amp; LC1 recommendations, uniform sets, and New Comer schedule.',
                href: '/files/Jiddah_Tahfeedh_Circular_2027.pdf',
              },
            ])
        )
      ),

      area(
        'gray-light',
        h(2, 'Everything Families Need Before Reporting', true) +
          scrollCards([
            {
              title: '2027 School Fees',
              html: 'Review official tuition tiers (Nursery, P.1–P.4, P.5–P.7, Full-Time Tahfeedh), uniforms, national exam fees, and payment channels. <a href="/school-fees">View fee tables</a>.',
              img: IMG.courtyard,
            },
            {
              title: 'Requirements &amp; Buy-Out',
              html: 'Compare full scholastic and personal boarding packing lists against our convenient cash buy-out (UGX 210,000 – 568,000). <a href="/requirements-and-buy-out">See requirements</a>.',
              img: IMG.notebooks,
            },
            {
              title: 'Orphans Bursary &amp; Aid',
              html: 'Learn which NIRA documents and passport photographs support confidential bursary review at entry. <a href="/orphans-bursary">Read bursary guide</a>.',
              img: IMG.podium,
            },
            {
              title: 'Diaspora &amp; Transfers',
              html: 'Seamless boarding care, diagnostic class placement, and Holiday Qur’an &amp; Arabic immersion for transferring and diaspora families. <a href="/diaspora-and-transfers">Explore transfer pathway</a>.',
              img: IMG.grad2026,
            },
            {
              title: 'Day Transport Zones',
              html: 'Check termly Day-scholar school van routes along Nakawuka Road and Wakiso corridors. <a href="/transport-zones">View transport table</a>.',
              img: IMG.van,
            },
          ])
      ),

      area(
        'gray-dark',
        h(2, 'Programmes Open for 2027 Entry', true) +
          threeCol([
            content(
              '<h4>Nursery &amp; Primary (P.1 – P.5)</h4><p>NCDC Early Childhood, Thematic, and English transition curriculum paired with daily Qur’an, Arabic reading, and Adab in both Day and Boarding sections.</p>'
            ),
            content(
              '<h4>Candidate Classes (P.6 – P.7 Boarding)</h4><p>Strictly Boarding so scholars complete calm, supervised evening preps (07:10 PM – 10:00 PM) toward P.6 IPLE and P.7 UNEB PLE excellence.</p>'
            ),
            content(
              '<h4>Full-Time Boarding Tahfeedh</h4><p>Dedicated residential memorization of all 30 Juz of the Holy Qur’an and six classical Islamic Mutuun for girls under 18 and boys under 15.</p>'
            ),
          ])
      ),

      area(
        'white',
        split(
          IMG.facade,
          'Jiddah Islamic Schools main building facade at Nsaggu Campus',
          content(
            '<h3>Key Documents &amp; Entry Policies</h3>' +
              '<p>Carry prior report cards, NIRA birth certificate copies, immunization cards (Nursery), and passport photographs to your child’s assessment. Recommendation letters from a recognized Muslim religious leader and stamped LC1 Chairperson apply for <a href="/tahfeedh-admissions-and-fees">Full-Time Tahfeedh</a>.</p>'
          ) +
            list([
              'Primary 6 &amp; Primary 7 are strictly Boarding for national IPLE and UNEB PLE readiness.',
              'External snacks and outside drinks are strictly prohibited across campus.',
              'Orphans Bursary applications are reviewed confidentially with valid NIRA documents.',
            ]) +
            buttons(
              [
                { label: 'Launch Admissions Portal', href: '/admissions-portal#apply' },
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
              title: '2027 School Fees',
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
              img: IMG.podium,
              href: '/orphans-bursary',
              desc: '<p>Compassionate support pathway reviewed with valid NIRA documentation.</p>',
            },
            {
              title: 'Transport Zones',
              img: IMG.van,
              href: '/transport-zones',
              desc: '<p>Termly Day-scholar school van routes along Nakawuka Road.</p>',
            },
          ])
      ),

      closingCta(
        'Ready to Apply for Term 1 2027?',
        'Complete your child’s application in our Online Admissions Portal or schedule a guided campus tour.'
      ),
    ],
  }),

  /* ========================================================================
   * 9. SCHOOL FEES
   * ====================================================================== */
  'school-fees': page({
    title: '2027 Tuition & Fee Structure',
    banner: {
      title: '2027 School Fees',
      desc: 'Transparent termly tuition for Nursery, Lower &amp; Upper Primary, and Full-Time Tahfeedh — plus uniforms, exam fees, and payment channels.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Transparent Termly Fees') +
            p(
              'Guided by our Core Value of Transparency, all tuition, uniform, national exam, and optional cash buy-out figures are published upfront so families budget with clarity.'
            ) +
            quickMenu(ADMISSIONS_MENU, 'Admissions &amp; Fees'),
          h(2, '2027 Tuition &amp; Boarding Structure') +
            p(
              'Tuition is structured clearly across Early Childhood Nursery, Primary 1–4, Primary 5–7, and Full-Time Residential Tahfeedh.'
            ) +
            table(
              ['Section / Programme', 'Day Scholar (Per Term)', 'Boarding Scholar (Per Term)', 'Programme Scope'],
              [
                [
                  'Nursery (Baby, Middle, Top)',
                  'UGX 250,000',
                  'UGX 550,000',
                  'Early Childhood Development + gentle Du’a; class stationery coordinated on campus (UGX 50,000)',
                ],
                [
                  'Lower &amp; Transition Primary (P.1 – P.4)',
                  'UGX 300,000',
                  'UGX 650,000',
                  'NCDC Thematic (P.1–P.3) &amp; P.4 English transition + daily Theology &amp; Yasarnah',
                ],
                [
                  'Upper Primary &amp; Candidates (P.5 – P.7)',
                  'UGX 350,000 (P.5 Day)',
                  'UGX 750,000',
                  'Primary 6 (IPLE) &amp; Primary 7 (UNEB PLE) are strictly Boarding for supervised evening preps',
                ],
                [
                  'Full-Time Boarding Tahfeedh',
                  'Boarding Only',
                  'UGX 750,000',
                  'Girls &lt;18, Boys &lt;15; complete New Comer entry package UGX 1,476,600 including uniforms &amp; books',
                ],
              ],
              'Jiddah Islamic Schools Official 2027 Termly Tuition Schedule'
            ) +
            spacer(18) +
            downloads([
              {
                title: 'Download Term 1 2027 Parent &amp; Fees Circular (PDF)',
                note: 'Official school circular detailing Term 1 dates, fees, buy-out &amp; requirements.',
                href: '/files/Jiddah_Term1_2027_Parent_Circular.pdf',
              },
              {
                title: 'Download 2027 Tahfeedh Itemised Fee Circular (PDF)',
                note: 'Complete 22-item breakdown of the UGX 1,476,600 New Comer Tahfeedh schedule.',
                href: '/files/Jiddah_Tahfeedh_Circular_2027.pdf',
              },
            ])
        )
      ),

      area(
        'gray-light',
        h(2, 'Entry, Uniform, Examination &amp; Ancillary Fees', true) +
          p(
            'To help guardians budget for the complete term outlay rather than tuition alone, all entry, uniform, examination, Ramadhan, and optional buy-out rates are listed below:',
            true
          ) +
          table(
            ['Fee / Contribution Item', 'Official Amount (UGX)', 'Frequency / Scope'],
            [
              ['Admissions Assessment Interview', 'UGX 20,000', 'One-off (new applicants)'],
              ['Official Admission Form', 'UGX 30,000', 'One-off (upon placement)'],
              ['School Uniform Package (Day / Boarding)', 'UGX 190,000 / UGX 240,000', 'Entry / as needed (issued at Campus Store)'],
              ['P.6 IPLE Registration &amp; Question Banks', 'UGX 100,000 + UGX 25,000', 'Annual (P.6 Candidates)'],
              ['P.7 UNEB PLE Registration &amp; Mock Exams', 'UGX 150,000', 'Annual (P.7 Candidates)'],
              ['Ramadhan Catering &amp; Programme Contribution', 'UGX 50,000', 'Term 1 (Ramadhan Season)'],
              ['Holiday Revision Package (P.1 – P.7)', 'UGX 10,000', 'Termly (end of term)'],
              ['Optional Requirements Cash Buy-Out', 'UGX 210,000 – UGX 568,000', 'Optional per class &amp; residency'],
            ]
          )
      ),

      area(
        'white',
        h(2, 'Official Payment Channels &amp; Bursar Reconciliation', true) +
          p(
            'Tuition and ancillary fees are processed strictly through official school channels with official Bursar receipts and SIS Parent Portal ledger tracking.',
            true
          ) +
          twoCol(
            callout(
              '<h3>SchoolPay Mobile Money (MTN &amp; Airtel)</h3><p>Pay conveniently from anywhere in Uganda using your child’s unique <strong>Jiddah SIS SchoolPay Payment Code</strong> issued upon enrollment and accessible inside the <a href="/parent-portal">SIS Parent Portal</a> or on your termly fee slip.</p>',
              'mint'
            ),
            callout(
              `<h3>Bank Deposit &amp; Campus Bursar Desk</h3><p>Bank deposit slips and campus Bursar receipts are reconciled daily at Nsaggu Campus (Mon – Sun, 8:00 AM – 5:00 PM). For fee statements or sibling payment plans, call <strong>${OFFICE_PHONE}</strong> or email <a href="mailto:bursar@jiddahislamicschools.ac.ug">bursar@jiddahislamicschools.ac.ug</a>.</p>`,
              'gold'
            )
          )
      ),

      area(
        'gray-dark',
        h(2, 'Understanding Fee Policies &amp; Financial Support', true) +
          accordion([
            {
              title: 'Why are Primary 6 and Primary 7 listed under Boarding?',
              html: '<p>Primary 6 and Primary 7 are strictly Boarding classes so candidates enjoy uninterrupted evening preps (07:10 PM – 10:00 PM) for P.6 IPLE and P.7 UNEB PLE without daily commuting fatigue.</p>',
            },
            {
              title: 'How does the Optional Requirements Cash Buy-Out (UGX 210,000 – 568,000) work?',
              html: '<p>Instead of shopping across multiple markets for exercise books, paper reams, soap, sugar, and rice, parents may pay the class cash buy-out so the school sources uniform, high-quality supplies directly on campus. See <a href="/requirements-and-buy-out">Requirements &amp; Buy-Out</a>.</p>',
            },
            {
              title: 'Is financial assistance available for orphaned learners?',
              html: '<p>Yes. Jiddah Islamic Schools maintains an <a href="/orphans-bursary">Orphans Bursary</a> reviewed confidentially by administration upon presentation of valid NIRA death and birth certificates and passport photographs.</p>',
            },
          ])
      ),

      closingCta(
        'Plan Your 2027 Intake With Confidence',
        'Apply via our Online Admissions Portal, explore Day transport zones, or contact the School Bursar.'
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
      desc: 'Complete termly scholastic and personal boarding packing checklists alongside our convenient UGX 210,000 – 568,000 cash buy-out option.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Reporting Prepared') +
            p('Boarding scholars report 30 – 31 January 2027 and Day scholars report Monday, 1 February 2027.') +
            quickMenu(ADMISSIONS_MENU, 'Admissions Guide'),
          h(2, 'Physical Supplies vs. Optional Cash Buy-Out') +
            p(
              'To save busy families hours of pre-term shopping, Jiddah Islamic Schools lets parents either bring the physical items listed below or select our <strong>Optional Requirements Cash Buy-Out (UGX 210,000 – UGX 568,000</strong> according to class and residency) so all scholastic and hygiene items are provided cleanly on campus.'
            ) +
            callout(
              '<strong>Nursery &amp; Nutrition Notes:</strong> Nursery classroom stationery (crayons, colours, serviettes, pencils, clear learning bag) is coordinated at school for UGX 50,000 termly. Boarding scholars also contribute <strong>5 kg of rice per term</strong> to support balanced campus meals, and external snacks remain strictly prohibited.',
              'mint'
            )
        )
      ),

      area(
        'gray-light',
        h(2, 'Termly Scholastic &amp; Campus Requirements Checklist', true) +
          p(
            'Official Day and Boarding supply checklist from our Term 1 2027 Parent Circular:',
            true
          ) +
          table(
            ['Requirement Item', 'Day Scholar', 'Boarding Scholar'],
            [
              [
                'Ream of Paper (Dolphin / Rotatrim)',
                '1 ream or UGX 25,000 (Nursery–P.3 once/yr; P.4–P.7 termly)',
                '1 ream or UGX 25,000',
              ],
              ['Rice (Boarding Nutrition)', 'Not applicable', '5 kg per term'],
              ['Sugar', '3 kg (P.1 – P.7)', '5 kg (Nursery – P.7)'],
              ['Laundry Soap (White Star) &amp; Omo', 'Per class circular', '5 bars White Star + 1 medium tin Omo'],
              ['Toilet Paper &amp; Brooms', '6 rolls · 1 soft &amp; 1 hard broom', '10 rolls · 1 soft &amp; 1 hard broom'],
              [
                'Exercise Books (96-page &amp; Counter)',
                'P.1–P.2: 2 doz · P.3–P.7: 2 doz + 6 black counter books',
                'P.1–P.2: 2 doz · P.3–P.7: 2 doz + 6 black counter books',
              ],
              [
                'Mathematical Set, Pens, Pencils &amp; Files',
                'P.3–P.7: 1 set, 1 doz pens · P.1–P.7: 1 doz pencils &amp; file',
                'P.3–P.7: 1 set, 1 doz pens · P.1–P.7: 1 doz pencils &amp; file',
              ],
              ['Holiday Revision Package', 'UGX 10,000 (P.1 – P.7)', 'UGX 10,000 (P.1 – P.7)'],
            ],
            'Scholastic &amp; Termly Supply Checklist (2027)'
          )
      ),

      area(
        'white',
        h(2, 'Personal Boarding Packing List &amp; Buy-Out Details', true) +
          p(
            'Expand each panel below to check personal boarding garments, bedding colour codes, worship texts, and buy-out guidance.',
            true
          ) +
          accordion([
            {
              title: 'Personal Boarding Packing List — Complete Checklist (7 Groups)',
              html:
                '<p>All Boarding scholars report with clearly labelled personal belongings matching our campus standards:</p><ul>' +
                '<li>Suitcase, mattress, blanket &amp; 2 pairs of bed sheets (<strong>Light blue for boys; Light pink for girls</strong>)</li>' +
                '<li>Round mosquito net (<strong>Light blue for boys; Light pink for girls</strong>) &amp; night wear</li>' +
                '<li>2 pairs of black shoes, 1 pair of canvas shoes, 1 pair of sandals (Crocs)</li>' +
                '<li>2 black kanzus (boys) or 2 black sharias (girls), vests (3), undergarments, handkerchiefs (2 pairs), sanitary towels (girls)</li>' +
                '<li>Towel, 2 bathing sponges, 5 pieces bathing soap, Vaseline (500g), scrubbing comb &amp; nail cutter</li>' +
                '<li>2 toothbrushes, 2 medium toothpastes, 2 medium shoe polishes, 2 shoe brushes &amp; 1 medium bucket</li>' +
                '<li>Holy Qur’an (Madiinah print) and Yasarnah (Pakistan print) — 1 piece each</li>' +
                '</ul>',
            },
            {
              title: 'Optional Requirements Cash Buy-Out (UGX 210,000 – 568,000)',
              html: '<p>Families preferring reporting-day convenience may pay the class cash buy-out (<strong>UGX 210,000 – UGX 568,000</strong> by section and Day/Boarding status) at the Bursar’s Office or via SchoolPay so all supplies are issued uniformly on campus. P.6 buy-out is UGX 543,000 (new) / UGX 493,000 (continuing); P.7 is UGX 568,000 (new) / UGX 518,000 (continuing).</p>',
            },
            {
              title: 'School Uniform Packages (Day, Boarding &amp; Tahfeedh)',
              html: '<p>Day Scholar uniform packages are <strong>UGX 190,000</strong> and Boarding Scholar uniform packages are <strong>UGX 240,000</strong>, issued through our Campus Store. Full-Time Tahfeedh scholars wear dedicated orange kanzus (boys) or orange dresses with jilbabs (girls) at UGX 250,000. Visit our <a href="/spirit-shop">Uniform &amp; Scholastic Store</a> to pre-order.</p>',
            },
            {
              title: 'Prohibited Items &amp; Campus Food Safety',
              html: '<p>To prevent food contamination, <strong>all external snacks, packed drinks, biscuits, and outside foods are strictly prohibited</strong> — including on Visitation Day. Personal phones, unapproved electronics, and sharp items are also forbidden. See our <a href="/student-parent-handbook">Student &amp; Parent Handbook</a>.</p>',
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
              '<p>Labelling every uniform, kanzu, sharia, shoe pair, and bed sheet before arrival helps dorm matrons and teachers keep belongings organized throughout the term. Pre-order uniforms or check your fee slip online ahead of reporting weekend.</p>'
          ) +
            buttons(
              [
                { label: 'Uniform &amp; Scholastic Store', href: '/spirit-shop', style: 'btnWhite' },
                { label: 'Safety &amp; Nutrition', href: '/safety-and-nutrition', style: 'btnWhite', outline: true },
              ],
              'Left'
            ),
          { imageFirst: true, bg: 'gray-dark' }
        ),
        'Small'
      ),

      closingCta(
        'Questions About What to Pack or Cash Buy-Out?',
        'Contact the Bursar’s Office, pre-order through our Uniform Store, or book a campus visit.'
      ),
    ],
  }),

  /* ========================================================================
   * 11. ORPHANS BURSARY
   * ====================================================================== */
  'orphans-bursary': page({
    title: 'Orphans Bursary & Financial Aid',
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
              'Rooted in our Islamic duty toward orphans and our core values of God Fearing care and Transparency, Jiddah welcomes confidential bursary applications during admissions.'
            ) +
            quickMenu(ADMISSIONS_MENU, 'Admissions Guide'),
          h(2, 'Supporting Orphaned Children With Dignity') +
            p(
              'Jiddah Islamic Schools maintains a dedicated <strong>Orphans Bursary</strong> for deserving learners whose parent(s) have passed away. Every application is handled discreetly by the Headteacher and Bursary Committee so that supported scholars enjoy the exact same classrooms, uniforms, meals, prayers, and CAPE opportunities as every peer.'
            ) +
            callout(
              '<p><strong>Sponsor an Orphan Scholar:</strong> Donors, parents, and Waqf partners wishing to underwrite an orphan scholar’s tuition or boarding care can contribute transparently via our <a href="/masjid-endowment"><strong>Masjid &amp; Waqf Endowment Fund →</strong></a></p>',
              'gold'
            )
        )
      ),

      area(
        'gray-light',
        h(2, 'Required NIRA &amp; Guardian Documents', true) +
          p(
            'Guardians applying for Orphans Bursary consideration should present the following official documents to the Headteacher’s office during the admissions window (beginning 11 January 2027):',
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
              '<h4>3. Passport Photographs</h4><p>Recent passport-size photographs of both the learner and the sponsoring guardian.</p>',
              'mint'
            ),
            callout(
              '<h4>4. Previous Report Card</h4><p>Latest school academic report card for learners entering or transferring into Primary classes.</p>',
              'mint'
            ),
          ])
      ),

      area(
        'white',
        h(2, 'Bursary Review Process &amp; Scope', true) +
          table(
            ['Bursary Component', 'Official Guidance'],
            [
              [
                'Required Verification Documents',
                'NIRA death certificate(s), learner NIRA birth certificate, guardian &amp; learner passport photos, prior academic report card',
              ],
              [
                'Submission Desk &amp; Window',
                'Office of the Headteacher at Nsaggu Campus (Mon – Fri, 8:00 AM – 5:00 PM; Term 1 intake opens 11 January 2027)',
              ],
              [
                'Fee Reduction &amp; Coverage Tiers',
                'Assessed individually by the Bursary Committee according to verified family need and available sponsorship capacity (partial or full tuition support)',
              ],
              [
                'Continuation &amp; Mentorship',
                'Bursary scholars receive full “Parent Teacher” academic mentoring, with annual renewal guided by attendance, effort, and respectful Adab',
              ],
            ]
          )
      ),

      area(
        'gray-dark',
        split(
          IMG.podium,
          'Jiddah Islamic Schools scholar speaking with confidence at campus podium',
          content(
            '<h3>Confidential, Respectful Assessment</h3>' +
              `<p>Guardians may inquire privately before travelling to Nsaggu by calling <strong>${OFFICE_PHONE}</strong> or emailing ${ADMISSIONS_EMAIL}. All family records and bursary arrangements remain strictly confidential between the guardian, the Headteacher, and the School Bursar.</p>`
          ) +
            buttons(
              [
                { label: 'Apply Online (Admissions Portal)', href: '/admissions-portal#apply', style: 'btnWhite' },
                { label: 'Sponsor an Orphan Scholar', href: '/masjid-endowment', style: 'btnWhite', outline: true },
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
              title: 'Can guardians verify document completeness before travelling to Nsaggu?',
              html: `<p>Yes. Contact our Admissions Office on <strong>${OFFICE_PHONE}</strong> or via our <a href="/contact-us">Contact page</a> ahead of your visit so your interview and bursary review are smooth.</p>`,
            },
            {
              title: 'Does the bursary apply across Day, Boarding, and Tahfeedh sections?',
              html: '<p>Eligible families across Nursery, Primary (Day &amp; Boarding), and Full-Time Tahfeedh may apply; final fee coverage is determined individually by the Bursary Committee according to verified need and sponsorship funds.</p>',
            },
            {
              title: 'Are bursary learners treated identically inside classrooms and dormitories?',
              html: '<p>Yes. Every child’s dignity is strictly protected — bursary administration takes place privately in the main office so every learner enjoys identical meals, classrooms, prayers, and CAPE opportunities.</p>',
            },
          ])
      ),

      closingCta(
        'Speak Confidentially With School Administration',
        'Start an online application, book a private office appointment, or partner in our Orphan Sponsorship Fund.'
      ),
    ],
  }),

  /* ========================================================================
   * 12. ADMISSIONS FAQ
   * ====================================================================== */
  'admissions-faq': page({
    title: 'Admissions FAQ & Downloads',
    banner: {
      title: 'Admissions FAQ',
      desc: 'Clear answers on 2027 admissions, fees, boarding safety, diaspora transfers, and Full-Time Tahfeedh — plus official PDF circulars.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Parent Answers') +
            p('Direct answers drawn from our official 2027 Parent Circular, Tahfeedh Circular, and Boarding Programme.') +
            callout(
              `<strong>Admissions Desk</strong><br>Tel: ${OFFICE_PHONE}<br>Email: ${ADMISSIONS_EMAIL}<br><a href="/contact-us">Send an Inquiry →</a>`,
              'mint'
            ) +
            spacer(16) +
            quickMenu(ADMISSIONS_MENU, 'Admissions Guide'),
          h(2, 'Frequently Asked Questions &amp; Downloads') +
            p(
              'Explore twelve essential questions asked by prospective parents across Wakiso, Kampala, and the Ugandan diaspora — or download our official 2027 PDF circulars below.'
            ) +
            downloads([
              {
                title: 'Term 1 2027 Official Parent Circular (PDF)',
                note: 'Term dates, fees, reporting checklist &amp; policies.',
                href: '/files/Jiddah_Term1_2027_Parent_Circular.pdf',
              },
              {
                title: '2027 Full-Time Tahfeedh Circular (PDF)',
                note: 'Eligibility, required letters, uniform package &amp; fees.',
                href: '/files/Jiddah_Tahfeedh_Circular_2027.pdf',
              },
              {
                title: 'Daily School &amp; Boarding Programme (PDF)',
                note: 'Complete 04:00 AM – 10:00 PM timetable &amp; safety rules.',
                href: '/files/Jiddah_Daily_School_Programme_2027.pdf',
              },
            ])
        )
      ),

      area(
        'gray-light',
        h(2, '1. Applications, Residency &amp; School Fees', true) +
          accordion([
            {
              title: 'When do Term 1 2027 interviews start and what should we bring?',
              html: '<p>Interviews open <strong>Monday, 11 January 2027</strong> (8:00 AM – 5:00 PM) at Nsaggu Campus. Carry your child’s previous report card (if transferring), NIRA birth certificate copy, immunization card (Nursery), and passport photos. Assessment fee is UGX 20,000; Admission Form is UGX 30,000.</p>',
            },
            {
              title: 'Can Nursery and Lower Primary pupils attend as Day scholars?',
              html: '<p>Yes. Day and Boarding options are available from Nursery through Primary 5. Primary 6 and Primary 7 are strictly Boarding classes for focused national exam preparation.</p>',
            },
            {
              title: 'Why are Primary 6 and Primary 7 strictly Boarding classes?',
              html: '<p>Primary 6 prepares for the national Islamic Primary Leaving Examination (IPLE) and Primary 7 prepares exclusively for UNEB PLE. Boarding secures calm, supervised evening preps from 07:10 PM to 10:00 PM.</p>',
            },
            {
              title: 'What are the 2027 tuition tiers, and how do families pay?',
              html: '<p>Termly tuition is <strong>Nursery</strong> (UGX 250,000 Day / 550,000 Boarding), <strong>P.1–P.4</strong> (UGX 300,000 / 650,000), <strong>P.5–P.7</strong> (UGX 350,000 P.5 Day / 750,000 Boarding), and <strong>Full-Time Tahfeedh</strong> (UGX 750,000 Boarding Only; New Comer package UGX 1,476,600). Payments are accepted via SchoolPay, approved bank deposits, and the Campus Bursar’s Office.</p>',
            },
            {
              title: 'How does the Optional Requirements Cash Buy-Out work?',
              html: '<p>Parents may bring physical supplies or select the school’s cash buy-out (<strong>UGX 210,000 – UGX 568,000</strong> by class and residency) so scholastic and cleaning items are arranged uniformly on campus.</p>',
            },
            {
              title: 'Do Nursery pupils bring the same stationery list as Primary classes?',
              html: '<p>No — Nursery classroom supplies (crayons, colours, serviettes, pencils, clear bag) are conveniently coordinated at school for UGX 50,000 per term.</p>',
            },
          ])
      ),

      area(
        'white',
        h(2, '2. Boarding Care, Faith, Tahfeedh &amp; Policies', true) +
          accordion([
            {
              title: 'Why are external snacks and outside drinks banned on campus?',
              html: '<p>All outside snacks and drinks are strictly prohibited — including on Visitation Day — to protect learners from food contamination. Balanced daily meals are prepared hygienically in our campus kitchen (supported by 5 kg rice per term for boarders).</p>',
            },
            {
              title: 'How are boarding scholars supervised from morning until lights out?',
              html: '<p>Wake-up is 04:00 AM, dormitories lock at 04:30 AM once learners are fully dressed, teachers and wardens supervise every routine until 10:00 PM bedtime, and dormitory security lights stay illuminated overnight.</p>',
            },
            {
              title: 'Are younger pupils required to fast on Mondays and Thursdays or in Ramadhan?',
              html: '<p>No. Optional Monday and Thursday Sunnah fasts apply to healthy P.4–P.7 pupils under supervision, and Nursery / Lower Primary learners receive full supervised daytime meals throughout Ramadhan.</p>',
            },
            {
              title: 'Who is eligible for Full-Time Residential Tahfeedh and what papers are needed?',
              html: '<p>Boarding Only for <strong>girls under 18</strong> and <strong>boys under 15</strong>. Requires a Muslim religious leader’s letter (Imam/Sheikh/Kadhi/Mufti), stamped LC1 letter &amp; active phone contact, NIRA birth certificate, guardian ID/passport, 4 passport photos, and prior reports.</p>',
            },
            {
              title: 'How can guardians apply for the Orphans Bursary?',
              html: '<p>Present official NIRA death certificate(s), learner NIRA birth certificate, guardian and learner passport photographs, and prior report cards privately to the Headteacher’s Office during admissions.</p>',
            },
            {
              title: 'What are the procedures for medical care and mid-term leave?',
              html: '<p>Sick boarders receive prompt campus sickbay attention with immediate guardian notification whenever off-campus care is needed. Any mid-term departure requires written Headteacher permission and verified guardian sign-out.</p>',
            },
          ])
      ),

      area(
        'gray-dark',
        h(2, 'Term 1 2027 Key Dates', true) +
          table(
            ['Date', 'Milestone', 'Detail'],
            [
              ['11 Jan 2027', 'Interviews Begin', '8:00 AM – 5:00 PM at Nsaggu Campus'],
              ['30 – 31 Jan 2027', 'Boarding Reports', 'Bring requirements or optional cash buy-out'],
              ['1 Feb 2027', 'Day Reports', 'First official class day of Term 1 2027'],
              ['8 Feb / 10 Mar 2027', 'Ramadhan / Eid Expected', 'Campus Suhoor &amp; Iftar care (UGX 50,000 contribution)'],
              ['27 Mar 2027', 'Visitation &amp; Careers Day', 'Family book review &amp; zero-external-snacks rule'],
              ['30 Apr 2027', 'End of Term 1', 'Term 1 closing &amp; Term 2 opening circular issued'],
            ]
          )
      ),

      closingCta(
        'Ready for Your Next Step?',
        'Launch our Online Admissions Portal, schedule a campus tour, or contact our Admissions Office.'
      ),
    ],
  }),

  /* ========================================================================
   * 13. TRANSPORT ZONES
   * ====================================================================== */
  'transport-zones': page({
    title: 'School Transport Zones',
    banner: {
      title: 'School Transport Zones',
      desc: 'Reliable supervised Day-scholar school van routes serving families along the Nakawuka Road and Wakiso District corridors.',
      img: BANNER.admissions,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Day-Scholar Transport') +
            p(
              'Published termly fare zones help Day families along Nakawuka Road and neighbouring Wakiso stages budget clearly from day one.'
            ) +
            quickMenu(ADMISSIONS_MENU, 'Admissions Guide'),
          h(2, 'Safe, Punctual School Van Routes to Nsaggu') +
            p(
              'Jiddah Islamic Schools operates dedicated, branded school vans across four Wakiso and Nakawuka Road fare zones so Day scholars in Nursery through Primary 5 arrive rested for morning assembly and return safely to their authorized home stage each evening.'
            ) +
            image(
              IMG.van,
              'Official Jiddah Islamic Schools branded school van serving Nakawuka Road and Wakiso transport zones'
            ) +
            spacer(16) +
            callout(
              '<strong>Boarding &amp; Tahfeedh Note:</strong> Primary 6, Primary 7, and Full-Time Tahfeedh are strictly Boarding programmes and do not require daily transport. Families comparing Day + Transport versus full Boarding can review both tables on <a href="/school-fees">2027 School Fees</a>.',
              'mint'
            )
        )
      ),

      area(
        'gray-light',
        h(2, 'Day-Scholar Transport Fare Zones (Per Term)', true) +
          p('Official termly Day-scholar school van zones serving Nsaggu Campus:', true) +
          table(
            ['Destination Zone / Corridor', 'Termly Van Fare (UGX)', 'Route Notes'],
            [
              ['Zone 1 · Butega / Nankonge / Nkungulutale', 'UGX 150,000', 'Immediate Nsaggu – Nakawuka neighbourhood stages'],
              ['Zone 2 · Nalubudde / Kisozi', 'UGX 200,000', 'Mid-corridor Nakawuka Road stages'],
              ['Zone 3 · Nakigalala / Kasenge', 'UGX 300,000', 'Kasenge – Buddo junction &amp; Nakigalala feeders'],
              ['Zone 4 · Nakawuka / Kinaawa', 'UGX 350,000', 'Extended Nakawuka &amp; Kinaawa approach corridor'],
            ],
            'Jiddah Islamic Schools Day-Scholar Transport Fare Schedule'
          )
      ),

      area(
        'white',
        h(2, 'Campus Corridor, Official Road Map &amp; Live Map', true) +
          twoCol(
            image(
              IMG.roadmap,
              'Official Jiddah Islamic Schools directional road map from Kampala, Natete, Busega, Kyengera, Nsangi, Kisozi, and Munkabira to Nsaggu'
            ),
            mapCard()
          )
      ),

      area(
        'gray-dark',
        split(
          IMG.van,
          'Jiddah Islamic Schools school transport van',
          content(
            '<h3>Reserving a Transport Seat or Custom Stage</h3>' +
              `<p>If your home stage sits near one of our four zones — or along a connecting Kampala–Masaka, Nsangi, or Kyengera feeder road — confirm stage pickup times and seat allocation with our Transport Coordinator during registration or by calling <strong>${OFFICE_PHONE}</strong>.</p>`
          ) +
            buttons(
              [
                { label: 'Apply &amp; Reserve Transport', href: '/admissions-portal#apply', style: 'btnWhite' },
                { label: 'Contact Transport Desk', href: '/contact-us', style: 'btnWhite', outline: true },
              ],
              'Left'
            ),
          { imageFirst: true, bg: 'gray-dark' }
        ),
        'Small'
      ),

      area(
        'white',
        h(2, 'Transport Safety &amp; Parent Questions', true) +
          accordion([
            {
              title: 'When are Day transport fares paid?',
              html: '<p>Transport is billed per term alongside tuition on your Bursar fee slip and SchoolPay ledger before Day scholars begin classes on Monday, 1 February 2027.</p>',
            },
            {
              title: 'How are morning pickups and evening handovers safeguarded?',
              html: '<p>Every route operates with an experienced school driver and an assigned transit attendant. Exact stage pickup windows and authorized-guardian drop-off verification are assigned to each family before opening week.</p>',
            },
            {
              title: 'Can Day scholars switch to Boarding mid-year or at Primary 6?',
              html: '<p>Yes. Families may transition learners into Boarding at the start of any term — and all scholars board in Primary 6 and Primary 7 for candidate preparation. See <a href="/requirements-and-buy-out">Boarding Requirements</a>.</p>',
            },
            {
              title: 'Is transport included in the Requirements Cash Buy-Out?',
              html: '<p>No. The optional requirements buy-out (UGX 210,000 – 568,000) covers scholastic and cleaning supplies only; Day-scholar van transport is billed separately by zone.</p>',
            },
          ])
      ),

      closingCta(
        'Reserve Your Child’s Route Before Term Opens',
        'Check 2027 fees, submit your online application, or call our Nsaggu Campus office to confirm your stage.'
      ),
    ],
  }),
};
