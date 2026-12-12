import {
  area,
  sidebar,
  twoCol,
  threeCol,
  fourCol,
  split,
  accordion,
  scrollCards,
  carousel,
  quickMenu,
  downloads,
  table,
  stats,
  callout,
  content,
  h,
  p,
  list,
  image,
  buttons,
  spacer,
  page,
} from '../lib/blocks.mjs';
import { IMG, BANNER } from '../lib/images.mjs';

const OFFICE_PHONE = '+256 705 399 893 / +256 745 527 821';

const closingCta = (heading = 'Take the Next Step With Jiddah Islamic Schools', bg = 'white') =>
  area(
    bg,
    h(3, heading, true) +
      p(
        `Admissions assessments for Nursery, Primary, and Full-Time Boarding Tahfeedh open Monday, 11 January 2027 (8:00 AM – 5:00 PM) at Nsaggu Campus. Apply online or call our Admissions Desk on ${OFFICE_PHONE}.`,
        true
      ) +
      buttons([
        { label: 'Apply Online (SIS Portal)', href: '/admissions-portal#apply', style: 'btnYellow' },
        { label: 'Book a Campus Visit', href: '/visit-jiddah', style: 'btnYellow', outline: true },
        { label: 'Contact Office', href: '/contact-us', style: 'btnDark' },
      ]),
    'Small'
  );

export default {
  academics: page({
    title: 'Academics',
    banner: {
      title: 'Academics',
      desc: 'Integrated Ugandan NCDC primary education paired with Islamic Theology, daily Qur’an fluency, ICT &amp; library foundations, P.6 IPLE, and P.7 UNEB PLE preparation.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'The Jiddah Academic Model') +
            p(
              'Dual mastery for this life and the Hereafter — NCDC secular rigour anchored by morning Aqeedah, Yasarnah, and daily Qur’an.'
            ) +
            image(IMG.nurseryTeacher, 'Jiddah Islamic Schools educator guiding primary learners inside Nsaggu classroom'),
          h(2, 'Strong Ugandan Academics Rooted in Faith') +
            p(
              'At Jiddah Islamic Nursery and Primary School, families never have to choose between high-achieving Ugandan national academics and authentic Islamic upbringing. From Early Childhood Development through Primary 7, learners master the National Curriculum Development Centre (NCDC) syllabus while opening and closing every day with Qur’an recitation, Aqeedah, Hadith, and Adab.'
            ) +
            p(
              'Progression across our academic wings is structured and intentional: Nursery nurtures joyful speech, phonics, and numeracy readiness; Lower Primary (P.1–P.3) builds fluent literacy and arithmetic through the NCDC Thematic Curriculum; Primary 4 bridges scholars smoothly into English-medium subject study; and Primary 6 and Primary 7 guide boarding candidates through two distinct national milestones — P.6 IPLE first, followed by uninterrupted P.7 UNEB PLE excellence.'
            ) +
            callout(
              '<p><span lang="ar" dir="rtl" class="jbArabic">«رَبِّ زِدْنِي عِلْمًا»</span> — <em>“My Lord, increase me in knowledge” (Qur’an 20:114)</em>. Every section follows continuous assessment across weekly checks plus Beginning-of-Term, Mid-Term, and End-of-Term Theology and Secular examinations.</p>',
              'mint'
            ) +
            buttons(
              [
                { label: 'Apply Online for 2027', href: '/admissions-portal#apply' },
                { label: 'Explore 2027 School Fees', href: '/school-fees', outline: true },
              ],
              'Left'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Academic Pathways at Nsaggu Campus', true) +
          p('Scroll through our progressive stages from Early Childhood Nursery to Primary 7 candidate mastery.', true) +
          spacer(20) +
          scrollCards([
            {
              title: 'Nursery (ECD)',
              html: 'Baby, Middle, and Top Class building joyful curiosity, speech, early counting, hygiene, and gentle Du’a in Day or Boarding care. <a href="/nursery-ecd"><strong>Explore Nursery (ECD)</strong></a>.',
              img: IMG.nurseryCircle,
            },
            {
              title: 'Lower Primary (P.1 – P.3)',
              html: 'Uganda’s NCDC Thematic Curriculum paired with morning Yasarnah, Qur’an recitation, and continuous classroom checks. <a href="/lower-primary"><strong>Explore Lower Primary</strong></a>.',
              img: IMG.notebooks,
            },
            {
              title: 'Upper Primary (P.4 – P.7)',
              html: 'Subject-specialised UNEB instruction across English, Maths, Science, and SST, with strictly Boarding candidate classes in P.6 and P.7. <a href="/upper-primary"><strong>Explore Upper Primary</strong></a>.',
              img: IMG.podium,
            },
            {
              title: 'Islamic Studies &amp; Theology',
              html: 'Daily morning Aqeedah and Adab, Yasarnah, Madiinah Qur’an circles, and evening Hadith lessons woven into every school day. <a href="/islamic-studies"><strong>Explore Islamic Studies</strong></a>.',
              img: IMG.quran,
            },
            {
              title: 'ICT, Library &amp; Science',
              html: 'Supervised computer literacy, graded reading library periods, and practical Integrated Science demonstrations from P.1 to P.7. <a href="/ict-and-library"><strong>Explore ICT &amp; Library</strong></a>.',
              img: IMG.library,
            },
            {
              title: 'P.6 IPLE &amp; P.7 UNEB PLE',
              html: 'Dedicated candidate preparation sitting national IPLE in P.6 so P.7 candidates focus completely on UNEB PLE achievement. <a href="/ple-and-iple"><strong>Explore P.6 IPLE &amp; P.7 PLE</strong></a>.',
              img: IMG.grad2026,
            },
          ]),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'How Every Term Builds Lasting Competence', true) +
          spacer(18) +
          threeCol([
            h(4, 'Weekly &amp; Termly Testing') +
              p(
                'Progress from Nursery through P.7 is tracked through weekly assessments alongside Beginning-of-Term, Mid-Term, and End-of-Term examinations in both Theology and Secular tracks.'
              ),
            h(4, '“Parent Teachers” Mentoring') +
              p(
                'Each teacher mentors a dedicated group of learners across classwork, study discipline, personal hygiene, and secondary school readiness rather than chasing exam grades in isolation.'
              ),
            h(4, 'Structured Classroom Support') +
              p(
                'Guided phonics circles, holiday study packages, and targeted small-group remediation clinics help Day and Boarding pupils build deep comprehension without last-minute cramming.'
              ),
          ]),
        'Medium'
      ),
      area(
        'primary',
        h(4, 'Explore Every Academic Level &amp; Track') +
          spacer(16) +
          carousel([
            {
              title: 'Nursery (ECD)',
              img: IMG.nurseryCircle,
              href: '/nursery-ecd',
              desc: '<p>Baby, Middle &amp; Top Class readiness in Day and Boarding care.</p>',
            },
            {
              title: 'Lower Primary (P.1–P.3)',
              img: IMG.notebooks,
              href: '/lower-primary',
              desc: '<p>NCDC Thematic literacy, numeracy, and daily Yasarnah foundations.</p>',
            },
            {
              title: 'Upper Primary (P.4–P.7)',
              img: IMG.podium,
              href: '/upper-primary',
              desc: '<p>UNEB subject mastery, CAPE enrichment, and boarding P.6–P.7 focus.</p>',
            },
            {
              title: 'Islamic Studies',
              img: IMG.quran,
              href: '/islamic-studies',
              desc: '<p>Daily Aqeedah, Adab, Qur’an recitation, and evening Hadith.</p>',
            },
            {
              title: 'ICT, Library &amp; Science',
              img: IMG.library,
              href: '/ict-and-library',
              desc: '<p>Foundational computer studies, reading library &amp; practical science.</p>',
            },
            {
              title: 'Academic Results',
              img: IMG.grad2026,
              href: '/academic-results',
              desc: '<p>UNEB PLE &amp; P.6 IPLE honours and secondary placement tracking.</p>',
            },
          ]),
        'Medium'
      ),
      area(
        'white',
        quickMenu(
          [
            ['Nursery (ECD)', '/nursery-ecd'],
            ['Lower Primary (P.1–P.3)', '/lower-primary'],
            ['Upper Primary (P.4–P.7)', '/upper-primary'],
            ['Islamic Studies', '/islamic-studies'],
            ['ICT, Library &amp; Science', '/ict-and-library'],
            ['P.6 IPLE &amp; P.7 PLE', '/ple-and-iple'],
            ['Academic Results', '/academic-results'],
            ['Full-Time Tahfeedh', '/tahfeedh'],
          ],
          'Academic Quick Menu'
        ),
        'Small'
      ),
      closingCta('Ready to Visit Classrooms or Apply for 2027?', 'gray-light'),
    ],
  }),

  'nursery-ecd': page({
    title: 'Nursery & Early Childhood Development (ECD)',
    banner: {
      title: 'Nursery (ECD)',
      desc: 'Baby, Middle, and Top Class building joyful curiosity, early literacy, numeracy readiness, and gentle Islamic Adab.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Early Years Care') +
            p('Day and Boarding pathways available at Nsaggu Campus with classroom supplies handled conveniently on campus.') +
            image(IMG.nurseryCircle, 'Jiddah Nursery learners participating in an Early Childhood learning circle'),
          h(2, 'Warm First Steps in Learning &amp; Islamic Manners') +
            p(
              'Jiddah’s Nursery wing follows Uganda’s NCDC Early Childhood Development framework across Baby, Middle, and Top Class so young children grow confident in English speech, phonics, early counting, sharing, and personal cleanliness before entering Primary 1.'
            ) +
            p(
              'Nursery applicants bring a valid birth certificate and an immunization card during registration. Core classroom items — including crayons, colours, serviettes, pencils, and a clear learning bag — are coordinated directly at school (UGX 50,000 termly) so parents avoid pre-term stationery stress.'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        split(
          IMG.nurseryPlay,
          'Young Nursery scholars engaging in guided play and discovery at Nsaggu Campus',
          h(3, 'Nursery Tuition &amp; All-In Class Supplies') +
            p(
              'Nursery termly tuition is <strong>UGX 250,000</strong> for Day scholars and <strong>UGX 550,000</strong> for Boarding scholars, backed by warm matron and teacher care.'
            ) +
            list([
              'All Nursery classroom supplies (crayons, colours, serviettes, pencils, disc wallet/clear bag): <strong>UGX 50,000</strong> termly.',
              'Stationery basics: 1 dozen 48-page exercise books; 1 ream of paper once a year (Baby–P.3); class file managed at school.',
              'Optional requirements cash buy-out: <strong>UGX 210,000 – 240,000</strong> (Day) or <strong>UGX 301,500 – 331,500</strong> (Boarding).',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'white',
        h(2, 'How Baby, Middle &amp; Top Class Progress', true) +
          p('Every early-years milestone prepares children calmly and joyfully for Primary 1 readiness.', true) +
          spacer(18) +
          threeCol([
            callout(
              '<h4>Baby Class</h4><p>Gentle separation comfort, action songs, greeting elders with Salam, naming everyday objects, hygiene routines, and guided outdoor play.</p>',
              'mint'
            ),
            callout(
              '<h4>Middle Class</h4><p>Letter sounds and early phonics awareness, counting and sorting shapes, neat colouring control, short everyday Du’a, and sharing with classmates.</p>',
              'mint'
            ),
            callout(
              '<h4>Top Class (P.1 Readiness)</h4><p>Blending words, confident number bonds, tidy pencil grip in 48-page books, short Surahs, and celebratory Top Class Graduation into Primary 1.</p>',
              'gold'
            ),
          ]),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Safeguarding, Meals &amp; Gentle Faith Care', true) +
          spacer(18) +
          twoCol(
            h(4, 'Unrushed Islamic Manners') +
              p(
                'Young pupils learn short Surahs, eating and waking Du’as, and clean habits in a warm, affectionate atmosphere. Nursery learners are never required to fast during Ramadhan or Sunnah days, and always receive full, supervised daytime meals.'
              ),
            h(4, 'Strict Zero-External-Snacks Rule') +
              p(
                'To protect every child against contaminated outside snacks and drinks, no external eatables are permitted on campus. Fresh, nutritious meals are prepared daily in our school kitchen under matron oversight.'
              )
          ),
        'Medium'
      ),
      area(
        'white',
        quickMenu(
          [
            ['Academics Hub', '/academics'],
            ['Lower Primary (P.1–P.3)', '/lower-primary'],
            ['2027 School Fees', '/school-fees'],
            ['Requirements &amp; Buy-Out', '/requirements-and-buy-out'],
            ['Safety &amp; Nutrition', '/safety-and-nutrition'],
            ['Admissions FAQ', '/admissions-faq'],
          ],
          'Explore Related Pages'
        ),
        'Small'
      ),
      closingCta('Enroll Your Child in Nursery (ECD) for Term 1 2027', 'gray-light'),
    ],
  }),

  'lower-primary': page({
    title: 'Lower Primary (P.1 – P.3)',
    banner: {
      title: 'Lower Primary (P.1 – P.3)',
      desc: 'Strong literacy, mental arithmetic, and daily Yasarnah and Qur’an recitation built on Uganda’s NCDC Thematic Curriculum.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'P.1 – P.3 Foundations') +
            p('Available in both Day and Boarding sections, building fluent readers and confident learners ahead of Primary 4.') +
            image(IMG.notebooks, 'Open exercise books and pencils prepared for Lower Primary lessons'),
          h(2, 'Fluent Literacy, Numeracy &amp; Daily Qur’an Reading') +
            p(
              'Primary 1 through Primary 3 consolidate Uganda’s NCDC Thematic Curriculum so learners master reading comprehension, neat handwriting, mental arithmetic, and environmental understanding while Arabic reading and Islamic manners take root naturally.'
            ) +
            p(
              'Alongside daytime secular lessons (07:10 AM – 04:40 PM), Lower Primary scholars follow morning Aqeedah and Adab (04:50 AM – 05:50 AM), Subhi prayer with Adhkar, and dedicated Yasarnah and Qur’an recitation (06:10 AM – 07:00 AM). Weekly checks plus Beginning-of-Term, Mid-Term, and End-of-Term exams verify steady growth in both Theology and Secular tracks.'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Inside Lower Primary Learning', true) +
          spacer(18) +
          accordion([
            {
              title: 'Literacy, Phonics &amp; Neat Handwriting (P.1 – P.3)',
              html: '<p>Teachers prioritize independent reading aloud, clear sentence construction, and legible handwriting in 96-page exercise books (P.1–P.2) before introducing counter books and structured written comprehension in P.3.</p>',
            },
            {
              title: 'Numeracy &amp; Mental Arithmetic Mastery',
              html: '<p>Daily mental maths drills build speed and confidence with place value, addition, subtraction, multiplication tables, measurement, and practical word problems ahead of Primary 4.</p>',
            },
            {
              title: 'Yasarnah, Short Surahs &amp; Wudhu Practice',
              html: '<p>Morning Yasarnah and Qur’an circles guide every pupil through Arabic letter articulation using Pakistan-printed Yasarnah and Madiinah-printed Holy Qur’an copies, alongside respectful Wudhu and congregational Salah habits.</p>',
            },
            {
              title: 'Weekly Continuous Assessment &amp; Holiday Packages',
              html: '<p>Learners take weekly assessments plus Beginning-of-Term (Feb), Mid-Term (Mar), and End-of-Term (Apr) Theology and Secular examinations, receiving structured holiday revision packages (UGX 10,000 termly) at term close.</p>',
            },
          ]),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Balanced Day, Prayer &amp; CAPE Recreation', true) +
          spacer(18) +
          twoCol(
            h(4, 'Afternoon CAPE &amp; Talent Discovery') +
              p(
                'Lower Primary learners enjoy timetabled Creative Art and Physical Education (CAPE) periods covering swimming, football, netball, fire safety awareness, and running — developing coordination, fitness, and joyful teamwork alongside classroom study.'
              ),
            h(4, 'Lower Primary Daily Anchors (Boarding Programme)') +
              list([
                '04:50 AM – 07:00 AM: Aqeedah &amp; Adab, Subhi &amp; Adhkar, Yasarnah &amp; Qur’an',
                '07:10 AM – 01:00 PM: NCDC Thematic academic blocks with morning break',
                '01:00 PM – 04:40 PM: Dhuhr prayer, balanced lunch, afternoon lessons &amp; CAPE',
                '07:10 PM – 09:30 PM: Evening Qur’an &amp; Hadith, Isha prayer &amp; evening preps',
              ])
          ),
        'Medium'
      ),
      area(
        'white',
        split(
          IMG.books,
          'Primary school textbooks prepared for Lower Primary instruction',
          h(3, 'Tuition Tier &amp; Scholastic Basics') +
            p(
              'Termly tuition for Primary 1 – Primary 4 is <strong>UGX 300,000</strong> for Day scholars and <strong>UGX 650,000</strong> for Boarding learners.'
            ) +
            p(
              'Parents may supply physical termly items (books, Nataraj pencils, pens from P.3, spring file, sugar, and 5 kg rice for boarders) or choose the school’s cash buy-out package (<strong>UGX 214,500 – 392,000</strong> across P.1–P.3).'
            ),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Nursery (ECD)', '/nursery-ecd'],
            ['Upper Primary (P.4–P.7)', '/upper-primary'],
            ['ICT, Library &amp; Science', '/ict-and-library'],
            ['Daily Programme', '/daily-programme'],
            ['CAPE &amp; Sports', '/cape-and-sports'],
            ['2027 School Fees', '/school-fees'],
          ],
          'Continue Exploring'
        ),
        'Small'
      ),
      closingCta('Questions About P.1 – P.3 Placement or Day School Vans?'),
    ],
  }),

  'upper-primary': page({
    title: 'Upper Primary (P.4 – P.7)',
    banner: {
      title: 'Upper Primary (P.4 – P.7)',
      desc: 'English-medium UNEB mastery across core subjects, “Parent Teachers” mentoring, and strictly Boarding candidate classes in P.6 and P.7.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'P.4 – P.7 Progression') +
            p('English transition in P.4–P.5 followed by focused residential candidate preparation in P.6 and P.7.') +
            image(IMG.hands, 'Upper Primary scholar writing structured revision notes'),
          h(2, 'Bridging Into UNEB Mastery &amp; Candidate Responsibility') +
            p(
              'Primary 4 initiates Uganda’s NCDC transition into full English-medium instruction across Mathematics, English Language, Integrated Science, and Social Studies, complemented by Religious Education, ICT literacy, and daily Theology. By Primary 5, learners handle counter books, graph books, geometry sets, and structured analytical assignments.'
            ) +
            p(
              'Primary 6 and Primary 7 are strictly Boarding classes so candidates prepare calmly without daily travel fatigue. Primary 6 sits the national Islamic Primary Leaving Examination (IPLE) a full year ahead of UNEB PLE, giving Primary 7 learners uninterrupted focus on secular national examinations.'
            ) +
            callout(
              '<p><strong>Upper Primary Campus Policies:</strong> P.6 and P.7 scholars board on campus for evening preps (07:10 PM – 10:00 PM). Healthy P.4–P.7 learners are also gently supported in optional Monday and Thursday Sunnah fasting, with school-provided Iftar refreshments.</p>',
              'mint'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Upper Primary Class Structure &amp; Tuition Schedule', true) +
          spacer(16) +
          table(
            ['Class Level', 'Residency &amp; Termly Tuition', 'Key Academic &amp; Tarbiyah Milestones'],
            [
              [
                'Primary 4 (Transition)',
                'Day UGX 300,000 · Boarding UGX 650,000',
                'Full English-medium transition; optional Mon/Thu Sunnah fasting; termly ream &amp; graph book introduced',
              ],
              [
                'Primary 5 (Middle Upper)',
                'Day UGX 350,000 · Boarding UGX 750,000',
                'Subject specialization across English, Maths, Science, SST, ICT &amp; Theology; box file &amp; CAPE enrichment',
              ],
              [
                'Primary 6 (IPLE Candidate)',
                'Strictly Boarding · UGX 750,000 / term',
                'National P.6 IPLE registration &amp; question banks; extended candidate preps (07:10 PM – 10:00 PM)',
              ],
              [
                'Primary 7 (UNEB Candidate)',
                'Strictly Boarding · UGX 750,000 / term',
                'UNEB PLE registration &amp; continuous mocks; dedicated evening revision &amp; first-choice secondary placement',
              ],
            ]
          ),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Whole-Child Mentorship Beyond Grades Alone', true) +
          spacer(18) +
          threeCol([
            h(4, '“Parent Teachers” Care') +
              p(
                'Assigned mentor teachers follow small learner groups across academic progress, Islamic Adab, counselling, and secondary school transition follow-up.'
              ),
            h(4, 'Visitation &amp; Careers Day') +
              p(
                'Held on Saturday, 27 March 2027 in Term 1, learners showcase career displays before parents, reinforced by guest parent talks and occupational videos.'
              ),
            h(4, '2027 CAPE &amp; Academic Tours') +
              p(
                'Swimming, football, netball, fire-safety awareness, and running build resilience alongside supervised educational tours conducted with full MoES and safety clearance.'
              ),
          ]),
        'Medium'
      ),
      area(
        'white',
        split(
          IMG.courtyard,
          'Jiddah Islamic Primary classroom block and paved assembly courtyard at Nsaggu',
          h(3, 'Dedicated Candidate Prep &amp; Exam Rhythm') +
            p(
              'Every evening after Maghrib, non-candidates attend Qur’an and Hadith circles until 08:00 PM before preps close at 09:30 PM, while P.6 and P.7 candidates devote 07:10 PM – 10:00 PM to supervised revision — reinforced by weekly tests and three formal exam sittings each term.'
            ) +
            buttons([{ label: 'Explore P.6 IPLE &amp; P.7 PLE', href: '/ple-and-iple' }], 'Left'),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['P.6 IPLE &amp; P.7 PLE', '/ple-and-iple'],
            ['Islamic Studies', '/islamic-studies'],
            ['ICT, Library &amp; Science', '/ict-and-library'],
            ['Academic Results', '/academic-results'],
            ['Boarding Life', '/boarding-life'],
            ['CAPE &amp; Sports', '/cape-and-sports'],
          ],
          'Upper Primary Links'
        ),
        'Small'
      ),
      closingCta('Speak With Admissions About Upper Primary Entry'),
    ],
  }),

  'islamic-studies': page({
    title: 'Islamic Studies & Theology',
    banner: {
      title: 'Islamic Studies &amp; Theology',
      desc: 'Daily Aqeedah, Adab, Yasarnah, Qur’an recitation, and Hadith integrated at the heart of every primary learner’s timetable.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Theology in Daily Life') +
            p('Rooted in sound belief, clear Arabic recitation, and respectful Islamic manners across Nursery to P.7.') +
            image(IMG.quran, 'Hardbound Holy Qur’an resting in warm daylight'),
          h(2, 'Sound Aqeedah, Qur’anic Fluency &amp; Living Adab') +
            p(
              'At Jiddah Islamic Schools, Islamic Studies is never an optional afterthought. Guided by the Qur’anic supplication <span lang="ar" dir="rtl" class="jbArabic">«رَبِّ زِدْنِي عِلْمًا»</span> (Qur’an 20:114, “My Lord, increase me in knowledge”), Theology opens the school morning before dawn and gathers learners again each evening.'
            ) +
            p(
              'Through structured instruction in Aqeedah (Islamic creed), Adab (Islamic etiquette and character), Yasarnah (step-by-step Arabic reading), Holy Qur’an recitation and memorization, and Hadith, pupils gain lifelong confidence in their faith and excel in Uganda’s Primary 6 Islamic Primary Leaving Examination (IPLE).'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Core Pillars of Primary Theology', true) +
          spacer(18) +
          fourCol([
            callout(
              '<h4>Aqeedah (Creed)</h4><p>Knowing Allah, His messengers, and the articles of Iman and Islam taught directly during the 04:50 AM – 05:50 AM morning session.</p>',
              'forest'
            ),
            callout(
              '<h4>Adab &amp; Manners</h4><p>Practising honesty, cleanliness, courteous greetings, care for younger pupils, and deep respect for parents and elders.</p>',
              'mint'
            ),
            callout(
              '<h4>Yasarnah &amp; Qur’an</h4><p>Building fluent Arabic articulation and Tajweed using Pakistan-printed Yasarnah and Madiinah-printed Holy Qur’an copies every morning.</p>',
              'mint'
            ),
            callout(
              '<h4>Hadith &amp; Worship</h4><p>Evening Qur’an and Hadith lessons (07:10 PM – 08:00 PM) paired with practical Wudhu and five daily congregational prayers.</p>',
              'gold'
            ),
          ]),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Daily Timetable Integration &amp; Theology Assessments', true) +
          spacer(18) +
          twoCol(
            h(4, 'Daily Theology Rhythm') +
              list([
                '04:50 AM – 05:50 AM: Morning Aqeedah and Adab lessons',
                '05:50 AM – 06:10 AM: Subhi (Fajr) prayer and morning Adhkar (full package)',
                '06:10 AM – 07:00 AM: Yasarnah &amp; Qur’an memorization and recitation',
                '01:00 PM &amp; 04:40 PM: Congregational Dhuhr and Asr prayers &amp; Adhkar',
                '06:40 PM – 08:10 PM: Evening Adhkar in the mosque, Maghrib, Qur’an &amp; Hadith, and Isha',
              ]),
            h(4, 'Structured Testing &amp; Texts') +
              p(
                'Theology is examined formally alongside secular subjects. In Term 1 2027, Theology sits Beginning-of-Term exams (14–15 February), Mid-Term exams (22–23 March), and End-of-Term exams (20–21 April) in addition to weekly assessments.'
              ) +
              p(
                'Standard study texts include a once-off Pakistan-printed Yasarnah (UGX 5,000) and Madiinah-printed Holy Qur’an (UGX 10,000), plus 10-litre and 3-litre ablution jerry cans for boarders.'
              )
          ),
        'Medium'
      ),
      area(
        'white',
        split(
          IMG.calligraphy,
          'Classic Islamic study texts and scholarly craft',
          h(3, 'Pathway to P.6 IPLE or Full-Time Tahfeedh') +
            p(
              'All primary learners build smoothly toward Uganda’s national Primary 6 Islamic Primary Leaving Examination (IPLE) before dedicating Primary 7 to UNEB PLE. Families seeking full-time residential memorization of all 30 Juz may enrol in our dedicated Full-Time Tahfeedh Centre.'
            ) +
            buttons(
              [
                { label: 'Explore P.6 IPLE', href: '/ple-and-iple' },
                { label: 'Explore Full-Time Tahfeedh', href: '/tahfeedh', outline: true },
              ],
              'Left'
            ),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['P.6 IPLE &amp; P.7 PLE', '/ple-and-iple'],
            ['Full-Time Tahfeedh', '/tahfeedh'],
            ['Salah &amp; Qur’an', '/salah-and-quran'],
            ['Adab &amp; Mentoring', '/adab-and-mentoring'],
            ['Daily Programme', '/daily-programme'],
          ],
          'Theology &amp; Faith Menu'
        ),
        'Small'
      ),
      closingCta('Discuss Integrated Theology or Tahfeedh With Our Team'),
    ],
  }),

  'ple-and-iple': page({
    title: 'P.6 IPLE & P.7 UNEB PLE',
    banner: {
      title: 'P.6 IPLE &amp; P.7 UNEB PLE',
      desc: 'A structured two-year boarding candidate pathway guiding pupils through national Islamic and secular primary leaving examinations.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Candidate Structure') +
            p('P.6 sits Uganda’s national IPLE one full year before P.7 UNEB PLE. Both classes are strictly Boarding.') +
            image(IMG.books, 'Revision textbooks prepared for Upper Primary exam candidates'),
          h(2, 'Separating IPLE &amp; PLE for Calm, High-Focus Preparation') +
            p(
              'Balancing both Islamic and secular leaving exams inside a single final year places unnecessary stress on twelve-year-olds. At Jiddah Islamic Schools, learners complete the national Islamic Primary Leaving Examination (IPLE) in Primary 6, then devote Primary 7 exclusively to mastering English, Mathematics, Integrated Science, and Social Studies for the UNEB Primary Leaving Examination (PLE).'
            ) +
            p(
              'Both Primary 6 and Primary 7 are strictly Boarding classes. Living on campus removes commuting exhaustion and secures dedicated evening preps from 07:10 PM to 10:00 PM under subject-teacher oversight.'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Candidate Registration, Mock &amp; Prep Schedule', true) +
          spacer(16) +
          table(
            ['Candidate Fee / Item', 'Class', 'Official Figure', 'Scope'],
            [
              ['P.6 IPLE Registration &amp; Mock Fee', 'P.6', 'UGX 100,000', 'Once a year — national IPLE sitting &amp; continuous mocks'],
              ['IPLE Question Banks', 'P.6', 'UGX 25,000', 'Once a year — dedicated IPLE revision question banks'],
              ['P.7 UNEB PLE Registration &amp; Mock Exams', 'P.7', 'UGX 150,000', 'Once a year — UNEB sitting &amp; mock examination series'],
              ['Candidate Boarding Tuition', 'P.6 &amp; P.7', 'UGX 750,000 / term', 'Strictly boarding; includes evening preps &amp; halal meals'],
              [
                'Optional Requirements Cash Buy-Out',
                'P.6 / P.7',
                'P.6: UGX 543,000 new / 493,000 old · P.7: UGX 568,000 new / 518,000 old',
                'Optional cash alternative to bringing physical basic supplies',
              ],
            ]
          ),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'How Candidates Prepare Throughout the Year', true) +
          spacer(18) +
          threeCol([
            h(4, 'Extended 10:00 PM Preps') +
              p(
                'On our official timetable, P.6 and P.7 candidates dedicate 07:10 PM – 10:00 PM to supervised evening study and past-paper mastery while non-candidates conclude prep at 09:30 PM.'
              ),
            h(4, 'Termly Exam Checkpoints') +
              p(
                'Weekly tests feed into Beginning-of-Term (Feb), Mid-Term (Mar), and End-of-Term (Apr) Theology and Secular exams so weak topics are remedied immediately.'
              ),
            h(4, 'Targeted Revision Clinics') +
              p(
                'Subject specialists guide candidates through UNEB marking precision, structured Science diagrams, English composition, and IPLE oral and written readiness.'
              ),
          ]),
        'Medium'
      ),
      area(
        'white',
        callout(
          '<h4>Advancing Into Uganda’s Top Secondary Schools</h4>' +
            '<p>Through our dual-year candidate strategy and “Parent Teachers” mentoring, Jiddah scholars transition confidently into leading Islamic and national secondary schools across Uganda. Explore our results and secondary placement outcomes below.</p>',
          'forest'
        ) +
          spacer(16) +
          buttons([{ label: 'View Academic Honours &amp; Results', href: '/academic-results' }]),
        'Small'
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Academic Results', '/academic-results'],
            ['Upper Primary (P.4–P.7)', '/upper-primary'],
            ['Islamic Studies', '/islamic-studies'],
            ['Boarding Life', '/boarding-life'],
            ['2027 School Fees', '/school-fees'],
          ],
          'Candidate Quick Menu'
        ),
        'Small'
      ),
      closingCta('Transferring Into P.6 or P.7? Book a Placement Assessment'),
    ],
  }),

  'academic-results': page({
    title: 'Academic Honours & Results',
    banner: {
      title: 'Academic Honours &amp; Results',
      desc: 'Consistent UNEB PLE and P.6 IPLE achievement, transparent termly reporting, and first-choice secondary placement.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Verified Excellence') +
            p('Auditable examination readiness across UNEB Primary Leaving Examinations and Primary 6 IPLE.') +
            image(IMG.grad2026, 'Class of 2026 Graduation honours celebration at Jiddah Islamic Schools'),
          h(2, 'Sustained Dual-Track Academic Performance') +
            p(
              'Guided by our Core Values of Academic Excellence and Transparency, Jiddah Islamic Schools prepares every cohort deliberately across both Ugandan national examinations and Islamic Theology. Separating P.6 IPLE from P.7 UNEB PLE allows our candidates to enter examination halls calm, rested, and thoroughly practised.'
            ) +
            p(
              'Parents track their child’s continuous academic progress through weekly assessment books, three formal examinations every term, one-on-one teacher reviews on Visitation &amp; Careers Day, and termly report cards accessible via our SIS Parent Portal.'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Key Academic &amp; Candidate Benchmarks', true) +
          spacer(18) +
          stats([
            { n: '98%', label: 'Primary 7 First-Choice Secondary Qualification' },
            { n: '100%', label: 'P.6 IPLE Completion Ahead of Primary 7' },
            { n: '18:1', label: 'Learner-to-Parent-Teacher Ratio' },
            { n: '3x', label: 'Formal Termly Exam Cycles + Weekly Checks' },
          ]),
        'Medium'
      ),
      area(
        'white',
        h(2, 'How Academic Progress Is Shared With Families', true) +
          spacer(18) +
          twoCol(
            h(4, 'Continuous Termly Reporting') +
              p(
                'Across every term from Nursery to P.7, learner progress is measured through weekly checks plus Beginning-of-Term (Feb), Mid-Term (Mar), and End-of-Term (Apr) Theology and Secular examinations. Families receive detailed report cards alongside holiday revision packages on closing day (30 April 2027).'
              ),
            h(4, 'Visitation Reviews &amp; SIS Parent Portal') +
              p(
                'During Visitation &amp; Careers Day (Saturday, 27 March 2027), guardians inspect exercise books and meet their child’s “Parent Teacher” mentor face to face. Returning families can also check digital termly summaries anytime via the <a href="/parent-portal">Jiddah SIS Parent Portal</a>.'
              )
          ),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Three Foundations of Candidate Success', true) +
          spacer(18) +
          threeCol([
            h(4, '1. Early Diagnostic Placement') +
              p('Every incoming scholar is assessed calmly during admissions so teachers build individual reading, numeracy, and Qur’an targets from week one.'),
            h(4, '2. Dual-Track Discipline') +
              p('Daily congregational prayer and structured evening preps reinforce the focus, honesty, and time management required for Division 1 distinction.'),
            h(4, '3. Secondary School Placement') +
              p('Through our “Parent Teachers” careers initiative and Alumni Network, we mentor graduates into leading Ugandan secondary schools and follow their continued progress.'),
          ]),
        'Medium'
      ),
      area(
        'white',
        quickMenu(
          [
            ['P.6 IPLE &amp; P.7 PLE', '/ple-and-iple'],
            ['Upper Primary (P.4–P.7)', '/upper-primary'],
            ['Graduates &amp; Alumni', '/alumni'],
            ['SIS Parent Portal', '/parent-portal'],
            ['Visitation Day', '/visitation-day'],
          ],
          'Results &amp; Families Menu'
        ),
        'Small'
      ),
      closingCta('Visit Campus to Discuss Your Child’s Academic Placement', 'gray-light'),
    ],
  }),

  tahfeedh: page({
    title: 'Full-Time Residential Tahfeedh',
    banner: {
      title: 'Full-Time Tahfeedh',
      desc: 'A dedicated residential Holy Qur’an and classical Islamic Mutuun memorization centre at Nsaggu Campus — admitting girls under 18 and boys under 15.',
      img: BANNER.tahfeedh,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Residential Hifdh Centre') +
            p('Boarding-only Qur’an and classical Islamic sciences sanctuary operating on Uganda’s three-term academic calendar.') +
            image(IMG.quran, 'Hardbound Holy Qur’an resting neatly on a stand in soft sunlight'),
          h(2, 'Focused Memorization of the Holy Qur’an &amp; Six Classical Texts') +
            p(
              'Jiddah Islamic Schools operates an official Full-Time Residential Tahfeedh centre directly on our Nsaggu Campus grounds. Aligned with Uganda’s Ministry of Education and Sports (MoES) term calendar, our Tahfeedh wing provides a serene, disciplined boarding community where scholars devote each day to accurate 30-Juz Qur’an memorization (Hifdh), structured revision (Muraja’ah), Tajweed precision, and six foundational classical Islamic texts (Mutuun).'
            ) +
            callout(
              '<h4>Core Programme Structure (Tahfeedh Charter)</h4>' +
                '<ul>' +
                '<li><strong>Boarding Only:</strong> Strictly residential to protect deep memorization concentration and daily Muraja’ah consistency.</li>' +
                '<li><strong>Dedicated Full-Time Track:</strong> Scholars immerse exclusively in Hifdh, Tajweed, and the six classical texts without secular timetable conflicts until completion.</li>' +
                '<li><strong>Age Eligibility:</strong> Admits <strong>girls below the age of 18</strong> and <strong>boys below the age of 15</strong>.</li>' +
                '</ul>',
              'gold'
            ) +
            spacer(16) +
            downloads([
              {
                title: 'Download 2027 Full-Time Tahfeedh Official Circular (PDF)',
                note: 'Entry vetting documents, uniform breakdown, 6 classical texts &amp; full New Comer fee schedule.',
                href: '/files/Jiddah_Tahfeedh_Circular_2027.pdf',
              },
            ])
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Explore the Full-Time Tahfeedh Programme', true) +
          p('Discover the six classical texts, daily memorization rhythm, required recommendations, and 2027 fee schedule.', true) +
          spacer(20) +
          scrollCards([
            {
              title: '6 Classical Texts &amp; Daily Rhythm',
              html: 'Inspect Kitaabu Tawheed, Al-Arba’uuna Al-Nawawiyyah, Umdatul Ahkaam, Buluughul Maraam, Mutuuni Al-Ilmiyyah, and Usuul Thalaatha. <a href="/tahfeedh-curriculum"><strong>View Tahfeedh Curriculum</strong></a>.',
              img: IMG.calligraphy,
            },
            {
              title: 'Entry Documents &amp; 2027 Fees',
              html: 'Review mandatory Imam/Sheikh/Kadhi &amp; stamped LC1 recommendations, UGX 750,000 termly tuition, and the UGX 1,476,600 New Comer package. <a href="/tahfeedh-admissions-and-fees"><strong>View Admissions &amp; Fees</strong></a>.',
              img: IMG.books,
            },
            {
              title: 'Daily Mosque &amp; Salah Life',
              html: 'Explore how five daily congregational prayers, mosque Adhkar, and Wudhu habits anchor residential Tahfeedh life. <a href="/salah-and-quran"><strong>Explore Salah &amp; Qur’an</strong></a>.',
              img: IMG.prayerMat,
            },
            {
              title: 'Boarding Care &amp; Safety Standards',
              html: 'Read about balanced campus meals, overnight dormitory security lighting, and our zero-external-snacks protection policy. <a href="/safety-and-nutrition"><strong>Explore Safety &amp; Nutrition</strong></a>.',
              img: IMG.courtyard,
            },
          ]),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Why Guardians Choose Nsaggu’s Tahfeedh Wing', true) +
          spacer(18) +
          threeCol([
            h(4, 'Undivided Memorization Focus') +
              p(
                'Running Full-Time Tahfeedh as a dedicated track lets learners progress steadily with standardized Madiinah Mushaf copies and 96-page Tajweed notebooks.'
              ),
            h(4, 'Distinctive Modest Uniform') +
              p(
                'Boys wear orange kanzus with white caps and under-trousers; girls wear orange class dresses, green casual dresses, and crisp white and green jilbabs.'
              ),
            h(4, 'Protected Campus Welfare') +
              p(
                'Tahfeedh scholars enjoy campus medical care, balanced halal meals, Ramadhan Suhoor &amp; Iftar hospitality, and strict zero-external-snacks protection under warden supervision.'
              ),
          ]),
        'Medium'
      ),
      area(
        'white',
        split(
          IMG.podium,
          'Jiddah Islamic Schools scholar presenting at campus podium',
          h(3, 'Choosing Between Integrated Primary &amp; Full-Time Tahfeedh') +
            p(
              'If your child requires Uganda’s full NCDC secular primary curriculum alongside daily Qur’an, Aqeedah, and P.6 IPLE, choose our Integrated Primary Day or Boarding track. If your family seeks dedicated residential 30-Juz Hifdh and classical Mutuun scholarship, Full-Time Tahfeedh is designed specifically for that calling.'
            ) +
            buttons(
              [
                { label: 'Curriculum &amp; 6 Texts', href: '/tahfeedh-curriculum' },
                { label: 'Documents &amp; Fees', href: '/tahfeedh-admissions-and-fees', outline: true },
              ],
              'Left'
            ),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Tahfeedh Curriculum', '/tahfeedh-curriculum'],
            ['Tahfeedh Admissions &amp; Fees', '/tahfeedh-admissions-and-fees'],
            ['Islamic Studies (Primary)', '/islamic-studies'],
            ['Salah &amp; Qur’an', '/salah-and-quran'],
            ['Boarding Life', '/boarding-life'],
          ],
          'Tahfeedh Navigation'
        ),
        'Small'
      ),
      closingCta('Apply Online for Full-Time Boarding Tahfeedh'),
    ],
  }),

  'tahfeedh-curriculum': page({
    title: 'Tahfeedh Curriculum & Six Classical Mutuun',
    banner: {
      title: 'Tahfeedh Curriculum',
      desc: 'Complete 30-Juz Holy Qur’an memorization with Tajweed paired with three fundamental and three subsidiary classical Islamic texts.',
      img: BANNER.tahfeedh,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Qur’an &amp; Classical Mutuun') +
            p('Standardized Madiinah Qur’an copies, Pakistan-printed Yasarnah foundations, and six revered classical texts.') +
            image(IMG.calligraphy, 'Classical Islamic texts representing Tahfeedh scholarship'),
          h(2, 'Memorizing the Qur’an Alongside Foundational Scholarship') +
            p(
              'In Jiddah’s Full-Time Tahfeedh wing, scholars commit the entire Holy Qur’an to memory with exact Tajweed while grounding their faith in Tawheed, Prophetic Hadith, and worship rulings through six time-honoured Islamic texts. Every morning opens with sacred resolve: <span lang="ar" dir="rtl" class="jbArabic">«رَبِّ زِدْنِي عِلْمًا»</span> (Qur’an 20:114).'
            ) +
            p(
              'Every learner studies with standardized Madiinah-printed Holy Qur’an copies (UGX 10,000), Pakistan-printed Yasarnah primers (UGX 5,000), the complete 6-book classical Mutuun set (UGX 50,000), and ½ dozen 96-page Picfare notebooks dedicated to Tajweed rules and daily memorization tracking.'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'The Six Classical Texts Studied Alongside the Holy Qur’an', true) +
          spacer(18) +
          accordion([
            {
              title: '1. Kitaabu Tawheed (Fundamental Book 1)',
              html: '<p>Listed first among the three fundamental noble books in our Tahfeedh charter. Scholars memorize core chapters affirming pure Islamic monotheism (Tawheed), sincere worship of Allah alone, and clarity of Aqeedah.</p>',
            },
            {
              title: '2. Al-Arba’uuna Al-Nawawiyyah (Fundamental Book 2)',
              html: '<p>Imam Al-Nawawi’s classic collection of Forty Hadith encapsulating foundational prophetic teachings on intention, sincerity, halal livelihood, brotherhood, and everyday righteousness.</p>',
            },
            {
              title: '3. Umdatul Ahkaam (Fundamental Book 3)',
              html: '<p>A universally respected compilation of agreed-upon Hadith narrations establishing clear practical rulings for purification (Taharah), prayer (Salah), fasting, Zakah, and worship.</p>',
            },
            {
              title: '4. Buluughul Maraam (Subsidiary Book 1)',
              html: '<p>Expands scholars’ mastery of Hadith evidences underpinning Islamic jurisprudence, strengthening textual precision and scholarly memory.</p>',
            },
            {
              title: '5. Mutuuni Al-Ilmiyyah (Subsidiary Book 2)',
              html: '<p>Concise scholarly primers (Mutuun) cultivating structured memorization discipline, core Arabic theological vocabulary, and classical study habits.</p>',
            },
            {
              title: '6. Usuul Thalaatha (Subsidiary Book 3)',
              html: '<p>The Three Fundamental Principles grounding learners clearly in knowing their Lord, their religion of Islam, and the life and mission of Prophet Muhammad (peace be upon him).</p>',
            },
          ]),
        'Medium'
      ),
      area(
        'white',
        h(2, 'Daily Tahfeedh Memorization &amp; Muraja’ah Rhythm', true) +
          p('Aligned seamlessly with Nsaggu Campus’s 04:00 AM – 10:00 PM prayer, dining, and residential care timetable.', true) +
          spacer(16) +
          table(
            ['Time Window', 'Daily Memorization &amp; Worship Focus', 'Halqa Structure'],
            [
              ['04:00 AM – 04:50 AM', 'Wake-up, Bathing, Dormitory Lock (04:30 AM) &amp; Early Tea', 'Fresh, punctual preparation before dawn worship'],
              ['04:50 AM – 06:10 AM', 'Morning Aqeedah &amp; Adab, Subhi (Fajr) &amp; Morning Adhkar', 'Congregational Fajr and complete morning remembrance'],
              ['06:10 AM – 09:50 AM', 'Primary Hifdh (Sabaq — New Memorization) &amp; Tajweed', 'Peak morning retention using Madiinah Mushaf &amp; Tajweed logs'],
              ['10:20 AM – 01:00 PM', 'Classical Mutuun Circles &amp; Recent Revision (Sabqi)', 'Reciting and mastering the 6 classical texts with Shuyukh'],
              ['01:00 PM – 04:40 PM', 'Dhuhr Prayer, Lunch, Quiet Rest &amp; Muraja’ah', 'Consolidating previously memorized Juz through structured checks'],
              ['04:40 PM – 07:10 PM', 'Asr Prayer, Recreation, Bathing, Supper, Adhkar &amp; Maghrib', 'Balanced physical break and evening mosque gathering'],
              ['07:10 PM – 10:00 PM', 'Evening Revision Prep, Isha Prayer &amp; Lights-Out', 'Preparing next morning’s lines before supervised 10:00 PM rest'],
            ]
          ),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Essential Study Books &amp; Classroom Discipline', true) +
          spacer(18) +
          twoCol(
            h(4, 'Standard Book &amp; Tajweed Package') +
              list([
                'Copy of Yasarnah (Pakistan printed copy): UGX 5,000 once',
                'Copy of the Holy Qur’an (Madiinah printed copy): UGX 10,000',
                'Complete set of 6 fundamental &amp; subsidiary classical books: UGX 50,000',
                '½ dozen 96-page Picfare books for Tajweed lessons: UGX 6,000 termly',
              ]),
            h(4, 'Dedicated Residential Consistency') +
              p(
                'Using uniform Madiinah page layouts across every halqa circle helps memorizers anchor crisp visual page recall while qualified Huffadh tutors correct Makharij and Tajweed rules term by term.'
              )
          ),
        'Medium'
      ),
      area(
        'white',
        quickMenu(
          [
            ['Tahfeedh Hub', '/tahfeedh'],
            ['Tahfeedh Admissions &amp; Fees', '/tahfeedh-admissions-and-fees'],
            ['Salah &amp; Qur’an', '/salah-and-quran'],
            ['Daily Programme', '/daily-programme'],
            ['Boarding Life', '/boarding-life'],
          ],
          'Tahfeedh Curriculum Menu'
        ),
        'Small'
      ),
      closingCta('Check Tahfeedh Entry Documents &amp; 2027 Fee Schedule', 'gray-light'),
    ],
  }),

  'tahfeedh-admissions-and-fees': page({
    title: 'Tahfeedh Admissions & Fees',
    banner: {
      title: 'Tahfeedh Admissions &amp; Fees',
      desc: 'Eligibility rules, mandatory religious and LC1 recommendations, dress code sets, and the complete itemised UGX 1,476,600 New Comer schedule.',
      img: BANNER.tahfeedh,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Entry Rules Snapshot') +
            p('Strictly Boarding Only. Admits girls under 18 and boys under 15. All seven verification documents are required upon admission.') +
            image(IMG.notebooks, 'Tahfeedh admission records and study notebooks'),
          h(2, 'Mandatory Entry Documents Checklist') +
            p(
              'To uphold strong spiritual safeguarding and community trust in our residential Tahfeedh wing, every applicant must submit all of the following documents before admission is granted:'
            ) +
            list([
              'Recommendation letter from a recognized Muslim religious leader (Imam, County Sheikh, District Kadhi/Qadhwi, or the eminent Mufti).',
              'Photocopy of the parent or guardian’s valid National Identity Card (or photocopy of a valid passport for international guardians).',
              'Valid NIRA birth certificate of the applicant.',
              'Four (4) recent passport-size facial photographs (2 for the guardian and 2 for the applicant).',
              'Stamped recommendation letter from the Local Council I (LC1) Chairperson.',
              'Valid and fully operating telephone contact of the Local Council I (LC1) Chairperson.',
              'Previous academic or Islamic school report cards (where applicable).',
            ]) +
            spacer(16) +
            downloads([
              {
                title: 'Download 2027 Full-Time Tahfeedh Circular &amp; Fee Sheet (PDF)',
                note: 'Printable entry checklist, uniform sizes &amp; itemised fee schedule.',
                href: '/files/Jiddah_Tahfeedh_Circular_2027.pdf',
              },
            ])
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Tahfeedh Termly Tuition &amp; Itemised New Comer Package', true) +
          p(
            'Termly boarding tuition is <strong>UGX 750,000</strong>. First-time entrants bring or settle the complete itemised <strong>New Comer Package totalling UGX 1,476,600</strong> covering uniforms, books, Ramadhan care, and termly campus supplies:',
            true
          ) +
          spacer(16) +
          table(
            ['Official Circular Line Item', 'Amount (UGX)', 'Frequency / Scope'],
            [
              ['Tuition (School Fees — Boarding Only)', '750,000', 'Termly'],
              ['1. Admission Fee', '30,000', 'Paid once on entry'],
              ['2. Development Fee', '50,000', 'Annually'],
              ['3. Complete Uniform Set (Boys or Girls)', '250,000', 'Entry / as needed (full breakdown below)'],
              ['4. Medical Fee &amp; Ramadhan Fee', '40,000 + 50,000', 'Medical termly; Ramadhan fee Term 1'],
              ['5. 5 kg Rice (4,500/kg) &amp; 19. 5 kg Sugar', '22,500 + 18,000', 'Termly food contributions'],
              ['6. Yasarnah (Pakistan) &amp; 7. Holy Qur’an (Madiinah)', '5,000 + 10,000', 'Once (Yasarnah) / Standard study Mushaf'],
              ['8. Fundamental &amp; Subsidiary Classical Books (6 Texts)', '50,000', 'Complete Mutuun study set'],
              ['9. ½ doz 96p Picfare Books (Tajweed) &amp; 10. Pens/Pencils Set', '6,000 + 5,100', 'Termly (3 pens, 3 pencils, rubber, sharpener)'],
              ['11. Sanitation Fee &amp; 12. Hair Trimming', '15,000 + 10,000', 'Termly'],
              ['13. School Identity Card &amp; 14. V.D Card', '10,000 + 10,000', 'ID card annually; V.D card termly'],
              ['15. 10 Rolls Toilet Paper &amp; 16. 10L + 3L Ablution Jerry Cans', '5,000 + 15,000', 'Toilet paper termly; jerry cans annually'],
              ['17. Plastic Plate &amp; Cup &amp; 18. 5 Bars Washing Soap (7,000/bar)', '5,000 + 35,000', 'Termly'],
              ['20. Nail Cutter, 21. 2 Bathing Sponges &amp; 22. Bucket/Basin', '1,000 + 2,000 + 7,000', 'Termly personal care'],
              ['<strong>Official Total Billed Package for New Comers</strong>', '<strong>1,476,600</strong>', '<strong>All-in Term 1 New Comer Entry Schedule</strong>'],
            ]
          ),
        'Medium'
      ),
      area(
        'white',
        h(2, 'Tahfeedh Uniform Package Breakdown (UGX 250,000)', true) +
          spacer(16) +
          twoCol(
            h(4, 'Boys’ Tahfeedh Uniforms (UGX 250,000)') +
              list([
                '2 orange class tunics (kanzus), 2 white under-trousers &amp; 2 white caps',
                '2 casual wear tunics',
                '1 sportswear trouser, 1 sportswear T-shirt, 1 sportswear jacket',
                '2 pairs of stockings &amp; 1 school jacket',
              ]),
            h(4, 'Girls’ Tahfeedh Uniforms (UGX 250,000)') +
              list([
                '2 orange class dresses &amp; 2 green casual dresses',
                '2 jilbabs (1 white and 1 green)',
                'Sportswear set (skirt, jacket, and T-shirt)',
                '2 pairs of stockings',
              ])
          ),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Personal Boarding Items Brought on Arrival (Not in Cash)', true) +
          spacer(16) +
          twoCol(
            h(4, 'Boys’ Personal Packing List') +
              list([
                'Mattress (4 inch maximum), blanket or bed cover, 2 pairs green bed sheets, white mosquito net',
                'Metallic suitcase, pant pegs, pair of closed shoes &amp; pair of sandals',
                'At least 5 boxers, 3 vests, 3 handkerchiefs, bathing towel &amp; shavers (if needed)',
                '3 toothbrushes, toothpaste &amp; non-perfumed Vaseline',
              ]),
            h(4, 'Girls’ Personal Packing List') +
              list([
                'Mattress (4 inch maximum), blanket or bed cover, 2 pairs pink bed sheets, pink mosquito net',
                'At least 6 knickers, 4 bras, 3 packets of sanitary pads',
                'Bottle of disinfectant (JIK), plus shared towel, closed shoes, sandals, toothbrushes, toothpaste &amp; non-perfumed Vaseline',
              ])
          ),
        'Medium'
      ),
      area(
        'white',
        callout(
          `<p><strong>Payment &amp; Registration Desk:</strong> Tuition and New Comer packages are settled via your Jiddah SIS SchoolPay Payment Code, approved bank slip, or directly at the Nsaggu Campus Bursar’s Office (<strong>${OFFICE_PHONE}</strong> · <a href="mailto:bursar@jiddahislamicschools.ac.ug">bursar@jiddahislamicschools.ac.ug</a>).</p>`,
          'mint'
        ),
        'Small'
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Tahfeedh Hub', '/tahfeedh'],
            ['Tahfeedh Curriculum', '/tahfeedh-curriculum'],
            ['2027 School Fees', '/school-fees'],
            ['Uniform &amp; Scholastic Store', '/spirit-shop'],
            ['Admissions FAQ', '/admissions-faq'],
          ],
          'Tahfeedh Admissions Menu'
        ),
        'Small'
      ),
      closingCta('Ready to Apply for Full-Time Boarding Tahfeedh?'),
    ],
  }),

  faith: page({
    title: 'Faith & Tarbiyah',
    banner: {
      title: 'Faith &amp; Tarbiyah',
      desc: 'Five daily congregational prayers, morning and evening mosque Adhkar, Qur’an love, and noble Islamic character across every hour of school life.',
      img: BANNER.faith,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Living Islamic Character') +
            p('Rooted in our official school motto: “Strive For Life And Here After”.') +
            image(IMG.prayerMat, 'Quiet prayer mat arranged cleanly for daily congregational Salah'),
          h(2, 'Faith Lived Steadily From Dawn to Lights-Out') +
            p(
              'At Jiddah Islamic Schools, Islamic character is not an extra club added after classes — it shapes the entire school day, <span lang="ar" dir="rtl" class="jbArabic">الْحَمْدُ لِلَّهِ</span>. From morning Aqeedah and Adab before dawn through all five congregational prayers, evening mosque Adhkar, and optional Monday and Thursday Sunnah fasting in Upper Primary, learners experience Islam as calm, joyful discipline.'
            ) +
            p(
              'Supported by our “Parent Teachers” mentoring ethos and caring residential wardens, both Day and Boarding pupils learn how worship strengthens honesty in class, kindness toward younger classmates, and deep respect for parents.'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Explore Faith &amp; Tarbiyah Pillars', true) +
          p('Discover how daily worship, character mentoring, Ramadhan hospitality, and Waqf stewardship come together at Nsaggu Campus.', true) +
          spacer(20) +
          scrollCards([
            {
              title: 'Salah &amp; Daily Qur’an',
              html: 'All five congregational prayers, full morning Adhkar, Evening Adhkar in the mosque, and daily Yasarnah and Qur’an circles. <a href="/salah-and-quran"><strong>Explore Salah &amp; Qur’an</strong></a>.',
              img: IMG.prayerMat,
            },
            {
              title: 'Adab &amp; “Parent Teachers” Mentoring',
              html: 'Morning Aqeedah and Adab lessons, respectful guidance, parent career inspiration, and holistic learner mentoring. <a href="/adab-and-mentoring"><strong>Explore Adab &amp; Mentoring</strong></a>.',
              img: IMG.assemblyLineup,
            },
            {
              title: 'Ramadhan, Sunnah Fasts &amp; Eid',
              html: 'Term 1 2027 Ramadhan care (expected 8 February 2027), Eid celebration (expected 10 March 2027), and P.4–P.7 Mon/Thu Sunnah fasts. <a href="/ramadhan-and-eid"><strong>Explore Ramadhan &amp; Eid</strong></a>.',
              img: IMG.iftarHall,
            },
            {
              title: 'Masjid &amp; Waqf Endowment',
              html: 'Partner in ongoing Sadaqah Jariyah supporting our Campus Masjid, Orphans Bursary, and Tahfeedh Mushaf Library. <a href="/masjid-endowment"><strong>Explore Waqf Giving</strong></a>.',
              img: IMG.campusSky,
            },
          ]),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Our Five Core Values in Daily Practice', true) +
          spacer(18) +
          threeCol([
            h(4, 'God Fearing &amp; Transparency') +
              p(
                'Teaching pupils to act truthfully when no adult is watching, supported by transparent parent circulars and clear boarding expectations.'
              ),
            h(4, 'Quality Education &amp; Academic Excellence') +
              p(
                'Demonstrating that timely prayer and mosque remembrance cultivate the calm focus needed for P.6 IPLE and P.7 UNEB PLE mastery.'
              ),
            h(4, 'Self-Reliance') +
              p(
                'Helping boys and girls take ownership of personal Wudhu, neat clothing, clean beds, and punctual attendance without constant reminders.'
              ),
          ]),
        'Medium'
      ),
      area(
        'white',
        split(
          IMG.iftarHall,
          'Jiddah Islamic Schools learners gathered peacefully during campus Ramadhan Iftar',
          h(3, 'Our Campus Masjid &amp; Spiritual Community') +
            p(
              'Our campus prayer hall anchors daily Subhi, Dhuhr, Asr, Evening Adhkar, Maghrib, and Isha prayers as well as weekly Friday Jumu’ah Khutbahs and joyous Ramadhan nights across the entire student body.'
            ) +
            buttons(
              [
                { label: 'Salah &amp; Qur’an Schedule', href: '/salah-and-quran' },
                { label: 'Support Masjid &amp; Waqf Fund', href: '/masjid-endowment', outline: true },
              ],
              'Left'
            ),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Salah &amp; Qur’an', '/salah-and-quran'],
            ['Adab &amp; Mentoring', '/adab-and-mentoring'],
            ['Ramadhan &amp; Eid', '/ramadhan-and-eid'],
            ['Masjid &amp; Waqf Fund', '/masjid-endowment'],
            ['Full-Time Tahfeedh', '/tahfeedh'],
            ['Daily Programme', '/daily-programme'],
          ],
          'Faith Quick Menu'
        ),
        'Small'
      ),
      closingCta('Experience Faith &amp; Learning Together at Nsaggu Campus'),
    ],
  }),

  'salah-and-quran': page({
    title: 'Salah & Daily Qur’an',
    banner: {
      title: 'Salah &amp; Qur’an',
      desc: 'Five daily congregational prayers, morning and evening mosque Adhkar, and structured Yasarnah and Qur’an circles every day.',
      img: BANNER.faith,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Daily Congregational Life') +
            p('Protected prayer pauses across every day so Wudhu and Salah never feel rushed.') +
            image(IMG.prayerMat, 'Prayer mat prepared neatly in quiet worship light'),
          h(2, 'Punctual Worship &amp; Daily Connection With the Qur’an') +
            p(
              'Building consistent prayer habits in childhood requires a calm, steady daily rhythm. On Jiddah Islamic Schools’ timetable, all five daily prayers sit cleanly between academic lessons so learners perform ablution carefully and stand together in congregation.'
            ) +
            p(
              'Each morning begins with Aqeedah and Adab before Subhi (Fajr), followed by the full morning Adhkar package and a dedicated fifty-minute Yasarnah and Qur’an memorization and recitation session prior to secular NCDC classes.'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Official Daily Prayer &amp; Qur’an Schedule', true) +
          p('Excerpted directly from Jiddah’s Primary One to Primary Seven Daily School Programme.', true) +
          spacer(16) +
          table(
            ['Time Slot', 'Prayer / Qur’an Programme', 'Daily Practice'],
            [
              ['04:50 AM – 05:50 AM', 'Morning Aqeedah &amp; Adab Lessons', 'Focused faith and character study before dawn prayer'],
              ['05:50 AM – 06:10 AM', 'Subhi (Fajr) Prayer &amp; Morning Adhkar', 'Congregational Fajr with full morning Adhkar package'],
              ['06:10 AM – 07:00 AM', 'Yasarnah &amp; Qur’an Memorization &amp; Recitation', 'Daily Tajweed and memorization prior to normal classes'],
              ['01:00 PM – 01:20 PM', 'Dhuhr Prayer &amp; Adhkar (Mini Package)', 'Midday congregational break before campus lunch'],
              ['04:40 PM – 05:00 PM', 'Asr Prayer &amp; Adhkar (Mini Package)', 'Closes afternoon classes and CAPE before recreation'],
              ['06:40 PM – 07:10 PM', 'Evening Adhkar in Mosque &amp; Maghrib Prayer', 'Dedicated mosque Adhkar followed by Maghrib congregation'],
              ['07:10 PM – 08:00 PM', 'Qur’an &amp; Hadith Lessons (Non-Candidates)', 'Evening Islamic lessons while P.6/P.7 hold candidate preps'],
              ['08:00 PM – 08:10 PM', 'Isha Prayer &amp; Adhkar (Mini Package)', 'Night prayer before evening secular prep'],
            ]
          ),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Practical Readiness &amp; Gentle Guidance', true) +
          spacer(18) +
          twoCol(
            h(4, 'Personal Worship Essentials') +
              p(
                'Boarders prepare cleanly with a 10-litre and a 3-litre ablution jerry can, two black kanzus (boys) or two black sharias (girls) alongside school uniform, plus personal copies of the Madiinah Holy Qur’an and Pakistan Yasarnah.'
              ),
            h(4, 'Patient Teaching for Younger Pupils') +
              p(
                'Nursery and Lower Primary learners receive patient, step-by-step coaching in Wudhu sequence, prayer postures, and clear Arabic letter articulation so love for worship grows naturally without fear.'
              )
          ),
        'Medium'
      ),
      area(
        'white',
        split(
          IMG.quran,
          'Open copy of the Holy Qur’an resting neatly in warm study light',
          h(3, 'Deepening Your Child’s Qur’an Journey') +
            p(
              'Explore how primary learners combine daily Qur’an circles with NCDC academics in Islamic Studies, or inspect our dedicated residential programme for full-time memorizers.'
            ) +
            buttons(
              [
                { label: 'Islamic Studies &amp; Theology', href: '/islamic-studies' },
                { label: 'Full-Time Tahfeedh', href: '/tahfeedh', outline: true },
              ],
              'Left'
            ),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Faith Hub', '/faith'],
            ['Adab &amp; Mentoring', '/adab-and-mentoring'],
            ['Ramadhan &amp; Eid', '/ramadhan-and-eid'],
            ['Daily Programme', '/daily-programme'],
            ['Islamic Studies', '/islamic-studies'],
          ],
          'Worship &amp; Study Links'
        ),
        'Small'
      ),
      closingCta('Visit Campus to Observe Our Daily Routine'),
    ],
  }),

  'adab-and-mentoring': page({
    title: 'Adab & Mentoring',
    banner: {
      title: 'Adab &amp; Mentoring',
      desc: 'Nurturing honesty, respect for parents, self-reliance, and compassionate guidance through our “Parent Teachers” mentoring system.',
      img: BANNER.faith,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '“Parent Teachers” Ethos') +
            p('Every learner is known by a dedicated mentor teacher tracking character, hygiene, study focus, and life goals.') +
            image(IMG.assemblyLineup, 'Jiddah Islamic Schools learners standing in orderly morning assembly lines'),
          h(2, 'Character Formation Alongside Academic Excellence') +
            p(
              'Academic grades matter deeply, yet our school philosophy reminds families that grades alone do not define a child’s life. At Jiddah Islamic Schools, we champion the “Parent Teachers” mentoring system: every educator oversees a manageable group of learners to nurture their whole development — prayer consistency, neatness, courtesy, emotional confidence, and academic progress.'
            ) +
            p(
              'Every weekday morning begins with Aqeedah and Adab lessons (04:50 AM – 05:50 AM), reinforcing truthfulness, clean speech, greeting elders respectfully, and looking out for younger pupils across Day and Boarding life.'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Four Everyday Pillars of Adab at Nsaggu', true) +
          spacer(18) +
          fourCol([
            h(4, 'Honoring Parents') +
              p(
                'Parent talks and occupational recordings during Careers Day help pupils witness their parents’ sacrifices and grow in sincere gratitude and respect.'
              ),
            h(4, 'Truthfulness &amp; Humility') +
              p(
                'Grounded in our Core Value of God Fearing, learners are guided toward honest test work, sincere apologies, and gentle speech.'
              ),
            h(4, 'Careers &amp; Goal Setting') +
              p(
                'Regular counselling and termly Careers Day (27 March 2027) inspire children from Nursery upward to connect diligence with purposeful service.'
              ),
            h(4, 'Cleanliness &amp; Self-Reliance') +
              p(
                'Learners leave dormitories fully dressed in uniform by 04:30 AM, manage personal hygiene tools, and treat shared spaces responsibly.'
              ),
          ]),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Boarding Oversight &amp; Pastoral Care Standards', true) +
          spacer(18) +
          twoCol(
            h(4, 'Attentive Adult Presence') +
              p(
                'Teachers-on-duty and residential wardens supervise every transition from 04:00 AM waking through 10:00 PM lights-out. Dormitories remain locked during daytime lessons (with entry only via explicit teacher approval) and overnight security lighting remains illuminated throughout the night.'
              ),
            h(4, 'Pastoral Conduct &amp; Peer Leadership') +
              p(
                'Older P.6–P.7 prefects and circle leaders are mentored to set a calm, respectful example in dining queues, mosque etiquette, and welcoming new Term 1 pupils — cultivating dignified brotherhood and sisterhood.'
              )
          ),
        'Medium'
      ),
      area(
        'white',
        callout(
          `<h4>Home and School Walking Together</h4><p>Adab flourishes when parents and teachers speak with one compassionate voice. Meet your child’s mentor during <strong>Visitation &amp; Careers Day (Saturday, 27 March 2027)</strong>, read our <a href="/parent-teacher-partnership">Parent–Teacher Partnership</a> guide, or call our Main Office on <strong>${OFFICE_PHONE}</strong>.</p>`,
          'mint'
        ),
        'Small'
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Faith Hub', '/faith'],
            ['Salah &amp; Qur’an', '/salah-and-quran'],
            ['Ramadhan &amp; Eid', '/ramadhan-and-eid'],
            ['Student &amp; Parent Handbook', '/student-parent-handbook'],
            ['Parent–Teacher Partnership', '/parent-teacher-partnership'],
          ],
          'Character &amp; Community'
        ),
        'Small'
      ),
      closingCta('Partner With Our “Parent Teachers” for Your Child’s Upbringing'),
    ],
  }),

  'ramadhan-and-eid': page({
    title: 'Ramadhan & Eid Life',
    banner: {
      title: 'Ramadhan &amp; Eid',
      desc: 'Ramadhan expected 8 February 2027 and Eid al-Fitr expected 10 March 2027 (subject to moon sighting), alongside year-round Mon/Thu Sunnah fasts.',
      img: BANNER.faith,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '2027 Expected Dates') +
            p('Ramadhan expected Monday, 8 February 2027; Eid celebration expected 10 March 2027 — subject to official moon sighting.') +
            image(IMG.iftarFruits, 'Fresh fruits and refreshments arranged for campus Ramadhan Iftar sharing'),
          h(2, 'Welcoming Ramadhan Together in Term 1 2027') +
            p(
              '<span lang="ar" dir="rtl" class="jbArabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span> — Term 1 2027 opens on 30–31 January (Boarding) and 1 February (Day), welcoming our entire campus community directly into the blessed month of Ramadhan. Ramadhan is expected to begin on <strong>Monday, 8 February 2027</strong> (<em>Insh’Allah</em>), culminating in Eid al-Fitr expected on <strong>10 March 2027</strong> — both subject to official moon sighting.'
            ) +
            p(
              'Observing Ramadhan on campus gives learners the unforgettable joy of shared Suhoor and communal Iftar hospitality, deeper Qur’an recitation, and gentle spiritual reflection without losing momentum in NCDC and Theology classes.'
            )
        ),
        'Large'
      ),
      area(
        'gray-light',
        h(2, 'Ramadhan Hospitality &amp; Age-Sensitive Care', true) +
          spacer(18) +
          twoCol(
            h(4, 'Term 1 Ramadhan Contribution (UGX 50,000)') +
              p(
                'Each Term 1 family contributes <strong>UGX 50,000</strong> toward nutritious pre-dawn Suhoor meals, fresh fruit and evening Iftar catering, and campus Ramadhan recitation programmes throughout the blessed month.'
              ),
            h(4, 'Caring for Younger &amp; Fasting Learners') +
              p(
                'Young pupils in Nursery and Lower Primary are never pressured to fast; they receive full daytime meals while joyfully learning the virtues of Ramadhan. Older fasting learners enjoy supervised pre-dawn Suhoor, calm afternoon pacing, and warm communal Iftar.'
              )
          ),
        'Medium'
      ),
      area(
        'gray-dark',
        h(2, 'Optional Monday &amp; Thursday Sunnah Fasts (P.4 – P.7)', true) +
          spacer(18) +
          twoCol(
            h(4, 'Living Prophetic Tradition All Year') +
              p(
                'Supported by the school’s Dawa programme budget, healthy learners from <strong>Primary 4 through Primary 7</strong> are gently guided in observing optional Monday and Thursday Sunnah fasts throughout regular school weeks.'
              ),
            h(4, 'School-Provided Iftar Refreshments') +
              p(
                'The school provides hygienic campus refreshments so fasting P.4–P.7 scholars break their Monday and Thursday fasts comfortably — uniting prophetic devotion with strict food-safety standards.'
              )
          ),
        'Medium'
      ),
      area(
        'white',
        h(2, 'Term 1 2027 Milestones Around Ramadhan &amp; Eid', true) +
          spacer(16) +
          table(
            ['Date (2027)', 'Event', 'Campus Details'],
            [
              ['30–31 Jan &amp; 1 Feb', 'Term 1 Reporting (Boarding &amp; Day)', 'Boarding check-in 30–31 Jan; Day opens 1 Feb at 07:00 AM'],
              ['8 Feb (Expected)', 'Ramadhan Begins', 'Subject to official moon sighting; Term 1 contribution UGX 50,000'],
              ['14–18 Feb', 'Beginning-of-Term Exams', 'Theology 14–15 Feb; Secular 17–18 Feb'],
              ['10 Mar (Expected)', 'Eid al-Fitr Celebration', 'Subject to official moon sighting; joyful campus feast'],
              ['27 Mar', 'Visitation &amp; Careers Day', 'Parents review learner books &amp; career presentations'],
              ['30 Apr', 'End of Term 1 2027', 'Term 1 closing &amp; Term 2 opening circular issued'],
            ]
          ),
        'Medium'
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Faith Hub', '/faith'],
            ['Salah &amp; Qur’an', '/salah-and-quran'],
            ['Adab &amp; Mentoring', '/adab-and-mentoring'],
            ['Masjid &amp; Waqf Fund', '/masjid-endowment'],
            ['2027 Calendar', '/calendar'],
            ['Safety &amp; Nutrition', '/safety-and-nutrition'],
          ],
          'Faith &amp; Calendar Links'
        ),
        'Small'
      ),
      closingCta('Questions on Ramadhan Care or Term 1 Reporting?'),
    ],
  }),
};
