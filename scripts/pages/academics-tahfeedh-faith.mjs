import {
  tag, area, sidebar, twoCol, threeCol, fourCol, split, accordion, scrollCards,
  carousel, quickMenu, table, stats, callout, content, h, p, list, image, buttons,
  spacer, page,
} from '../lib/blocks.mjs';
import { IMG, BANNER } from '../lib/images.mjs';

const closingCta = (heading = 'Take the Next Step With Jiddah Islamic Schools', bg = 'white') =>
  area(
    bg,
    h(3, heading, true) +
      p(
        'Admissions interviews for Nursery, Primary, and Full-Time Boarding Tahfeedh open Monday, 11 January 2027 (8:00 AM – 5:00 PM) at Nsaggu Campus, or reach the Principal’s desk directly on WhatsApp (+256 745 527 821).',
        true,
      ) +
      buttons([
        { label: 'Apply for 2027', href: '/apply', style: 'btnYellow' },
        { label: 'Book a Campus Visit', href: '/visit-jiddah', style: 'btnYellow', outline: true },
        { label: 'Contact Us', href: '/contact-us', style: 'btnYellow', outline: true },
      ]),
    'Small',
  );

export default {
  academics: page({
    title: 'Academics',
    banner: {
      title: 'Academics',
      desc: 'Integrated Ugandan NCDC primary education paired with Islamic theology, daily Qur’an fluency, P.6 IPLE, and P.7 UNEB PLE preparation.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'The Jiddah Academic Model') +
            p('Dual mastery for this life and the hereafter — NCDC secular rigour anchored by morning Aqeedah, Yasarnah, and daily Qur’an.') +
            image(IMG.classroom, 'Sunlit classroom desks prepared for primary instruction'),
          h(2, 'Strong Ugandan Academics Rooted in Faith') +
            p(
              'At Jiddah Islamic Nursery and Primary School, families do not have to choose between strong Ugandan national academics and steady Islamic upbringing. From Early Childhood Development through Primary 7, learners follow the National Curriculum Development Centre (NCDC) syllabus while opening and closing every school day with Qur’an recitation, Aqeedah, Hadith, and Adab.',
            ) +
            p(
              'Progression across our primary sections is deliberate: Nursery nurtures joyful speech and numeracy readiness; Lower Primary (P.1–P.3) builds core reading and arithmetic through the NCDC Thematic Curriculum; Primary 4 bridges learners cleanly into English-medium subject study; and Primary 6 and Primary 7 guide boarding candidates through two national milestones — P.6 IPLE first, followed by P.7 UNEB PLE.',
            ) +
            callout(
              '<p><span lang="ar" dir="rtl" class="jbArabic">«رَبِّ زِدْنِي عِلْمًا»</span> — <em>“My Lord, increase me in knowledge” (Qur’an 20:114)</em>. Every section follows continuous assessment across weekly tests plus beginning-of-term, mid-term, and end-of-term Theology and Secular examinations.</p>',
              'mint',
            ) +
            buttons(
              [
                { label: 'Apply for 2027 Intake', href: '/apply' },
                { label: 'Explore School Fees', href: '/school-fees', outline: true },
              ],
              'Left',
            ),
        ),
        'Large',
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
              img: IMG.blocks,
            },
            {
              title: 'Lower Primary (P.1 – P.3)',
              html: 'Uganda’s NCDC Thematic Curriculum paired with morning Yasarnah, Qur’an recitation, and continuous classroom checks. <a href="/lower-primary"><strong>Explore Lower Primary</strong></a>.',
              img: IMG.notebooks,
            },
            {
              title: 'Upper Primary (P.4 – P.7)',
              html: 'Subject-specialised UNEB instruction across English, Maths, Science, and SST, with strictly Boarding candidate classes in P.6 and P.7. <a href="/upper-primary"><strong>Explore Upper Primary</strong></a>.',
              img: IMG.books,
            },
            {
              title: 'Islamic Studies &amp; Theology',
              html: 'Daily morning Aqeedah and Adab, Yasarnah, Madiinah Qur’an circles, and evening Hadith lessons woven into the timetable. <a href="/islamic-studies"><strong>Explore Islamic Studies</strong></a>.',
              img: IMG.quran,
            },
            {
              title: 'P.6 IPLE &amp; P.7 UNEB PLE',
              html: 'Dedicated candidate preparation sitting national IPLE in P.6 so P.7 candidates focus completely on UNEB PLE achievement. <a href="/ple-and-iple"><strong>Explore P.6 IPLE &amp; P.7 PLE</strong></a>.',
              img: IMG.hands,
            },
          ]),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'How Every Term Builds Lasting Competence', true) +
          spacer(18) +
          threeCol([
            h(4, 'Weekly &amp; Termly Testing') +
              p(
                'Progress from Nursery through P.6 is tracked through weekly tests alongside Beginning-of-Term, Mid-Term, and End-of-Term examinations in both Theology and Secular tracks.',
              ),
            h(4, '“Parent Teachers” Mentoring') +
              p(
                'Each teacher monitors a dedicated group of learners across classwork, study discipline, personal hygiene, and career aspirations rather than chasing exam grades in isolation.',
              ),
            h(4, 'Structured Classroom Support') +
              p(tag('OQ-17', 'sample', 'Sample — teaching approach to confirm')) +
              p(
                'Guided phonics circles, holiday study packages, and targeted remediation clinics help day and boarding pupils build steady comprehension without last-minute cramming.',
              ),
          ]),
        'Medium',
      ),
      area(
        'primary',
        h(4, 'Explore Every Academic Level &amp; Track') +
          spacer(16) +
          carousel([
            {
              title: 'Nursery (ECD)',
              img: IMG.blocks,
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
              img: IMG.classroom,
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
              title: 'P.6 IPLE &amp; P.7 PLE',
              img: IMG.books,
              href: '/ple-and-iple',
              desc: '<p>Separated national exam milestones with supervised evening preps.</p>',
            },
            {
              title: 'Academic Results',
              img: IMG.courtyard,
              href: '/academic-results',
              desc: '<p>Transparent UNEB PLE &amp; IPLE reporting and parent feedback.</p>',
            },
          ]),
        'Medium',
      ),
      area(
        'white',
        quickMenu(
          [
            ['Nursery (ECD)', '/nursery-ecd'],
            ['Lower Primary (P.1–P.3)', '/lower-primary'],
            ['Upper Primary (P.4–P.7)', '/upper-primary'],
            ['Islamic Studies', '/islamic-studies'],
            ['P.6 IPLE &amp; P.7 PLE', '/ple-and-iple'],
            ['Academic Results', '/academic-results'],
            ['Full-Time Tahfeedh', '/tahfeedh'],
            ['2027 School Fees', '/school-fees'],
          ],
          'Academic Quick Menu',
        ),
        'Small',
      ),
      closingCta('Ready to Visit Classrooms or Apply for 2027?', 'gray-light'),
    ],
  }),

  'nursery-ecd': page({
    title: 'Nursery (ECD)',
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
            p('Day and Boarding pathways available at Nsaggu Campus with classroom supplies handled directly at school.') +
            image(IMG.blocks, 'Wooden building blocks and early childhood learning materials'),
          h(2, 'Warm First Steps in Learning &amp; Islamic Manners') +
            p(
              'Jiddah’s Nursery section follows Uganda’s NCDC Early Childhood Development framework across Baby, Middle, and Top Class so young children grow confident in speech, listening, early counting, sharing, and personal cleanliness before entering Primary 1.',
            ) +
            p(
              'Per our Term 1 2027 admissions circular, Nursery applicants attending an interview or registration bring a valid birth certificate and an immunization card. Core classroom items — including crayons, colours, serviettes, pencils, and a clear learning bag — are conveniently coordinated on campus so parents do not scramble across multiple stationery shops.',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        split(
          IMG.classroom,
          'Sunlit primary learning room prepared for early childhood lessons',
          h(3, 'Nursery Tuition Tier &amp; Class Supplies') +
            p(tag('OQ-05', 'bursar', 'Pending Bursar confirmation')) +
            p(
              'Under the school’s brochure tier grouping, Nursery tuition is UGX 250,000 per term for Day learners and UGX 550,000 per term for Boarding learners (sub-class details and final 2027 schedule pending Bursar sign-off).',
            ) +
            list([
              'All Nursery class items (crayons, colours, serviettes, pencils, disc wallet/clear bag): UGX 50,000 termly (per circular).',
              'Stationery basics: 1 dozen 48-page exercise books; 1 ream of paper once a year (Baby–P.3); class file managed at school.',
              'Optional basic requirements buy-out: UGX 210,000 – 240,000 (Day) or UGX 301,500 – 331,500 (Boarding), pending Bursar confirmation.',
            ]),
          { imageFirst: true, bg: 'white' },
        ),
        'Small',
      ),
      area(
        'white',
        h(2, 'How Baby, Middle &amp; Top Class Progress', true) +
          p(tag('OQ-17', 'sample') + ' Illustrative NCDC Early Childhood classroom milestones pending Academic Office confirmation.', true) +
          spacer(18) +
          threeCol([
            h(4, 'Baby Class') +
              p(
                'Gentle separation comfort, action songs, greeting elders with Salam, naming everyday objects, hygiene routines, and guided outdoor play.',
              ),
            h(4, 'Middle Class') +
              p(
                'Letter sounds and early phonics awareness, counting and sorting shapes, neat colouring control, short everyday Du’a, and sharing with classmates.',
              ),
            h(4, 'Top Class (P.1 Readiness)') +
              p(
                'Blending simple words, confident number bonds, tidy pencil grip in 48-page books, short Surahs, and smooth transition into Primary 1.',
              ),
          ]),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Safeguarding, Meals &amp; Gentle Faith Care', true) +
          spacer(18) +
          twoCol(
            h(4, 'Unrushed Islamic Manners') +
              p(
                'Young pupils learn short Surahs, eating and waking Du’as, and clean habits in a warm atmosphere. Nursery learners are never required to fast during Ramadhan or Sunnah days, and always receive full, supervised daytime meals.',
              ),
            h(4, 'Strict Zero-External-Snacks Rule') +
              p(
                'To protect every child from contaminated outside snacks and drinks, no external eatables are allowed on campus. Fresh school meals are prepared in our campus kitchen under matron oversight.',
              ),
          ),
        'Medium',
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
          'Explore Related Pages',
        ),
        'Small',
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
            p('Available in both Day and Boarding sections, preparing fluent readers before Primary 4.') +
            image(IMG.notebooks, 'Open exercise books and pencils arranged neatly on a desk'),
          h(2, 'Fluent Literacy, Numeracy &amp; Daily Qur’an Reading') +
            p(
              'Primary 1 through Primary 3 consolidate Uganda’s NCDC Thematic Curriculum so learners master reading comprehension, neat handwriting, mental arithmetic, and environmental understanding while Arabic reading and Islamic manners take root naturally.',
            ) +
            p(
              'Alongside daytime secular lessons (07:10 AM – 04:40 PM), Lower Primary scholars follow morning Aqeedah and Adab (04:50 AM – 05:50 AM), Subhi prayer with Adhkar, and dedicated Yasarnah and Qur’an recitation (06:10 AM – 07:00 AM). Continuous weekly tests plus beginning-of-term, mid-term, and end-of-term exams verify steady progress in both Theology and Secular tracks.',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'Inside Lower Primary Learning', true) +
          p(tag('OQ-17', 'sample') + ' Classroom instructional descriptions below are sample summaries awaiting Academic Office review.', true) +
          spacer(18) +
          accordion([
            {
              title: 'Literacy, Phonics &amp; Neat Handwriting (P.1 – P.3)',
              html: '<p>Teachers prioritize independent reading aloud, clear sentence construction, and legible handwriting in 96-page exercise books (P.1–P.2) before introducing counter books and structured written comprehension in P.3.</p>',
            },
            {
              title: 'Numeracy &amp; Mental Arithmetic Mastery',
              html: '<p>Daily mental maths drills build confidence with place value, addition, subtraction, multiplication facts, measurement, and practical word problems ahead of P.4.</p>',
            },
            {
              title: 'Yasarnah, Short Surahs &amp; Wudhu Practice',
              html: '<p>Morning Yasarnah and Qur’an circles guide every pupil through Arabic letter articulation using Pakistan-printed Yasarnah and Madiinah-printed Holy Qur’an copies, alongside respectful Wudhu and congregational Salah habits.</p>',
            },
            {
              title: 'Weekly Continuous Assessment &amp; Holiday Packages',
              html: '<p>Verified circular practice: learners take weekly checks plus Beginning-of-Term (Feb), Mid-Term (Mar), and End-of-Term (Apr) Theology and Secular assessments, receiving structured holiday revision packages (UGX 10,000 termly, pending Bursar confirmation) at term close.</p>',
            },
          ]),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Balanced Day, Prayer &amp; CAPE Recreation', true) +
          spacer(18) +
          twoCol(
            h(4, 'Afternoon CAPE &amp; Talent Discovery') +
              p(
                'Lower Primary learners enjoy timetabled Creative Art and Physical Education (CAPE) periods covering swimming, football, netball, fire safety awareness, and running — developing coordination and joyful teamwork alongside classroom study.',
              ),
            h(4, 'Lower Primary Daily Anchors (Boarding Programme)') +
              list([
                '04:50 AM – 07:00 AM: Aqeedah &amp; Adab, Subhi &amp; Adhkar, Yasarnah &amp; Qur’an',
                '07:10 AM – 01:00 PM: NCDC Thematic academic blocks with morning break',
                '01:00 PM – 04:40 PM: Dhuhr prayer, balanced lunch, afternoon lessons &amp; CAPE',
                '07:10 PM – 09:30 PM: Evening Qur’an &amp; Hadith, Isha prayer &amp; evening preps',
              ]),
          ),
        'Medium',
      ),
      area(
        'white',
        split(
          IMG.books,
          'Stacked primary school textbooks ready for lower primary study',
          h(3, 'Tuition Tier &amp; Scholastic Basics') +
            p(tag('OQ-05', 'bursar', 'Pending Bursar confirmation')) +
            p(
              'Under Jiddah’s brochure tier grouping, P.1–P.4 tuition is UGX 300,000 per term for Day scholars and UGX 650,000 per term for Boarding learners (2027 schedule pending Bursar confirmation).',
            ) +
            p(
              'Parents may supply physical termly items (books, Nataraj pencils, pens from P.3, spring file, sugar, and 5 kg rice) or opt for the school’s cash buy-out package (UGX 214,500 – 392,000 across P.1–P.3, pending Bursar sign-off).',
            ),
          { imageFirst: true, bg: 'white' },
        ),
        'Small',
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Nursery (ECD)', '/nursery-ecd'],
            ['Upper Primary (P.4–P.7)', '/upper-primary'],
            ['Daily Programme', '/daily-programme'],
            ['CAPE &amp; Sports', '/cape-and-sports'],
            ['2027 School Fees', '/school-fees'],
            ['Requirements &amp; Buy-Out', '/requirements-and-buy-out'],
          ],
          'Continue Exploring',
        ),
        'Small',
      ),
      closingCta('Questions About P.1 – P.3 Placement or Day Transport?'),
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
            p('Transition in P.4–P.5 followed by focused boarding preparation in P.6 and P.7.') +
            image(IMG.hands, 'Pupil hands writing structured revision notes in an exercise book'),
          h(2, 'Bridging Into UNEB Mastery &amp; Candidate Responsibility') +
            p(
              'Primary 4 initiates Uganda’s NCDC transition into full English-medium instruction across Mathematics, English Language, Integrated Science, and Social Studies, complemented by Religious Education and daily Theology. By Primary 5, learners handle counter books, graph books, geometry sets, and deeper analytical assignments.',
            ) +
            p(
              'Primary 6 and Primary 7 are strictly Boarding classes so candidates can focus calmly without daily travel. Primary 6 sits the national Islamic Primary Leaving Examination (IPLE) a full year ahead of UNEB PLE, giving Primary 7 learners uninterrupted preparation for secular national examinations.',
            ) +
            callout(
              '<p><strong>Verified 2027 Circular Policies:</strong> P.6 and P.7 learners must board on campus. Healthy P.4–P.7 pupils are also gently supported in optional Monday and Thursday Sunnah fasting, with school-provided refreshments to break their fast.</p>',
              'mint',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'Upper Primary Class Structure &amp; Tuition Tiers', true) +
          p(
            tag('OQ-05', 'bursar', 'Pending Bursar 2027 confirmation') +
              ' ' +
              tag('OQ-17', 'sample', 'Sample — subject stream notes to confirm'),
            true,
          ) +
          spacer(16) +
          table(
            ['Class Level', 'Residency &amp; Brochure Tier', 'Key Academic &amp; Tarbiyah Milestones'],
            [
              [
                'Primary 4 (Transition)',
                'Day UGX 300,000 · Boarding UGX 650,000 (P.1–P.4 tier)',
                'Full English-medium transition; Sunnah Mon/Thu optional fasting begins; termly ream &amp; graph book introduced',
              ],
              [
                'Primary 5 (Middle Upper)',
                'Day UGX 350,000 · Boarding UGX 750,000 (P.5 Day/Boarding policy to confirm)',
                'Subject specialization across English, Maths, Science, SST &amp; Theology; box file &amp; CAPE enrichment',
              ],
              [
                'Primary 6 (IPLE Candidate)',
                'Strictly Boarding · UGX 750,000 / term',
                'National P.6 IPLE registration &amp; question banks; extended candidate preps (07:10 PM – 10:00 PM)',
              ],
              [
                'Primary 7 (UNEB Candidate)',
                'Strictly Boarding · UGX 750,000 / term',
                'UNEB PLE registration &amp; regular mocks; dedicated evening revision &amp; secondary school readiness',
              ],
            ],
          ),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Whole-Child Mentorship Beyond Grades Alone', true) +
          spacer(18) +
          threeCol([
            h(4, '“Parent Teachers” Care') +
              p(
                'Circulars note that grades alone do not determine life. Assigned mentor teachers follow small learner groups across academic progress, Adab, counselling, and future secondary follow-up.',
              ),
            h(4, 'Visitation &amp; Careers Day') +
              p(
                'Scheduled for Saturday, 27 March 2027 in Term 1, learners showcase career displays before parents, reinforced by parent talks and occupational videos inspiring diligence.',
              ),
            h(4, '2027 CAPE &amp; Academic Tours') +
              p(
                'Swimming, football, netball, fire alert awareness, and running build resilience alongside an authorised 2027 academic tour conducted with MoES and Uganda Police clearance.',
              ),
          ]),
        'Medium',
      ),
      area(
        'white',
        split(
          IMG.courtyard,
          'Wide view of Jiddah Islamic primary classroom block and paved assembly courtyard at Nsaggu',
          h(3, 'Dedicated Candidate Prep &amp; Exam Rhythm') +
            p(
              'Every evening after Maghrib, non-candidates attend Qur’an and Hadith circles until 08:00 PM before preps end at 09:30 PM, while P.6 and P.7 candidates devote 07:10 PM – 10:00 PM to supervised revision — backed by weekly tests and three exam sittings each term.',
            ) +
            buttons([{ label: 'Explore P.6 IPLE &amp; P.7 PLE', href: '/ple-and-iple' }], 'Left'),
          { imageFirst: true, bg: 'white' },
        ),
        'Small',
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['P.6 IPLE &amp; P.7 PLE', '/ple-and-iple'],
            ['Islamic Studies', '/islamic-studies'],
            ['Academic Results', '/academic-results'],
            ['Boarding Life', '/boarding-life'],
            ['CAPE &amp; Sports', '/cape-and-sports'],
            ['Holidays &amp; Careers Day', '/holidays-and-careers-day'],
          ],
          'Upper Primary Links',
        ),
        'Small',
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
              'At Jiddah Islamic Schools, Islamic Studies is never treated as an optional afterthought. Guided by the Qur’anic supplication <span lang="ar" dir="rtl" class="jbArabic">«رَبِّ زِدْنِي عِلْمًا»</span> (Qur’an 20:114, “My Lord, increase me in knowledge”), Theology opens the school morning before dawn and gathers learners again in the evening.',
            ) +
            p(
              'Through structured lessons in Aqeedah (Islamic creed), Adab (Islamic etiquette and character), Yasarnah (step-by-step Arabic reading), Holy Qur’an recitation and memorization, and Hadith, pupils gain practical confidence in their faith and prepare smoothly for the P.6 Islamic Primary Leaving Examination (IPLE).',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'Core Pillars of Primary Theology', true) +
          p(tag('OQ-17', 'sample') + ' Class-by-class curriculum breakdowns await final confirmation by the Director of Theology.', true) +
          spacer(18) +
          fourCol([
            h(4, 'Aqeedah (Creed)') +
              p(
                'Knowing Allah, His messengers, and the articles of Iman and Islam taught directly during the 04:50 AM – 05:50 AM morning session.',
              ),
            h(4, 'Adab &amp; Manners') +
              p(
                'Practicing honesty, cleanliness, courteous greetings, care for younger pupils, and deep respect for parents and elders.',
              ),
            h(4, 'Yasarnah &amp; Qur’an') +
              p(
                'Building fluent Arabic articulation and Tajweed using Pakistan-printed Yasarnah and Madiinah-printed Holy Qur’an copies every morning.',
              ),
            h(4, 'Hadith &amp; Worship') +
              p(
                'Evening Qur’an and Hadith lessons (07:10 PM – 08:00 PM) paired with practical Wudhu and five daily prayers.',
              ),
          ]),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Daily Timetable Integration &amp; Theology Assessments', true) +
          spacer(18) +
          twoCol(
            h(4, 'Verified Daily Theology Rhythm') +
              list([
                '04:50 AM – 05:50 AM: Morning Aqeedah and Adab lessons',
                '05:50 AM – 06:10 AM: Subhi (Fajr) prayer and morning Adhkar (full package)',
                '06:10 AM – 07:00 AM: Yasarnah &amp; Qur’an memorization and recitation',
                '01:00 PM &amp; 04:40 PM: Congregational Dhuhr and Asr prayers &amp; Adhkar',
                '06:40 PM – 08:10 PM: Evening Adhkar in the mosque, Maghrib, Qur’an &amp; Hadith, and Isha',
              ]),
            h(4, 'Structured Testing &amp; Texts') +
              p(
                'Theology is examined formally alongside secular subjects. In Term 1 2027, Theology sits Beginning-of-Term exams (14–15 February), Mid-Term exams (22–23 March), and End-of-Term exams (20–21 April) in addition to weekly assessments.',
              ) +
              p(
                'Scholastic materials include a once-off Pakistan-printed Yasarnah (UGX 5,000) and Madiinah-printed Holy Qur’an (UGX 10,000), plus 10-litre and 3-litre ablution jerry cans for boarders (' +
                  tag('OQ-05', 'bursar', 'Pending Bursar confirmation') +
                  ').',
              ),
          ),
        'Medium',
      ),
      area(
        'white',
        split(
          IMG.calligraphy,
          'Close view of study books and classic calligraphy craft without portraits',
          h(3, 'Pathway to P.6 IPLE or Full-Time Tahfeedh') +
            p(
              'All primary learners build toward the national Primary 6 IPLE sitting before focusing on P.7 UNEB PLE. Families desiring dedicated, full-time Hifdh memorization without secular coursework may apply for our separate residential Tahfeedh centre.',
            ) +
            p(tag('OQ-11', 'tbc', 'Examining board name for IPLE — to be confirmed')) +
            buttons(
              [
                { label: 'Explore P.6 IPLE', href: '/ple-and-iple' },
                { label: 'Explore Tahfeedh', href: '/tahfeedh', outline: true },
              ],
              'Left',
            ),
          { imageFirst: true, bg: 'white' },
        ),
        'Small',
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
          'Theology &amp; Faith Menu',
        ),
        'Small',
      ),
      closingCta('Discuss Integrated Theology or Tahfeedh With Our Team'),
    ],
  }),

  'ple-and-iple': page({
    title: 'P.6 IPLE & P.7 UNEB PLE',
    banner: {
      title: 'P.6 IPLE &amp; P.7 UNEB PLE',
      desc: 'A structured two-year boarding candidate pathway guiding pupils through national Islamic and secular primary leaving exams.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Candidate Structure') +
            p('P.6 sits IPLE one full year before P.7 UNEB PLE. Both classes are strictly Boarding.') +
            image(IMG.books, 'Stacked revision texts prepared for upper primary exam candidates'),
          h(2, 'Separating IPLE &amp; PLE for Calm, High-Focus Preparation') +
            p(
              'Across Uganda, balancing Islamic and secular leaving exams in the same final term places heavy pressure on twelve-year-olds. At Jiddah Islamic Schools, learners sit the national Islamic Primary Leaving Examination (IPLE) in Primary 6, then devote Primary 7 exclusively to mastering English, Mathematics, Integrated Science, and Social Studies for the UNEB Primary Leaving Examination (PLE).',
            ) +
            p(
              'Per our Term 1 2027 circular, both Primary 6 and Primary 7 are strictly Boarding classes. Living on campus removes daily commuting fatigue and secures dedicated evening preps from 07:10 PM to 10:00 PM under teacher supervision.',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'Verified Candidate Registration &amp; Prep Fee Schedule', true) +
          p(
            tag('OQ-04', 'bursar', 'Pending Bursar confirmation for 2027') +
              ' ' +
              tag('OQ-05', 'bursar', 'Brochure P.5–P.7 boarding tier to confirm') +
              ' ' +
              tag('OQ-11', 'tbc', 'IPLE examining body name — to confirm'),
            true,
          ) +
          spacer(16) +
          table(
            ['Candidate Fee / Item', 'Class', 'Circular Figure', 'Notes'],
            [
              ['P.6 IPLE Registration &amp; Mock Fee', 'P.6', 'UGX 100,000', 'Once a year — sitting &amp; continuous mock exams'],
              ['IPLE Question Banks', 'P.6', 'UGX 25,000', 'Once a year — dedicated IPLE revision question banks'],
              ['P.7 UNEB PLE Registration &amp; Mock Exams', 'P.7', 'UGX 150,000', 'Once a year — UNEB sitting &amp; mock preparation'],
              ['Brochure Boarding Tuition (P.5–P.7 Tier)', 'P.6 &amp; P.7', 'UGX 750,000 / term', 'Strictly boarding; pending Bursar confirmation (OQ-05)'],
              [
                'Alternative Basic Requirements Buy-Out',
                'P.6 / P.7',
                'P.6: UGX 543,000 new / 493,000 old · P.7: UGX 568,000 new / 518,000 old',
                'Optional cash alternative to bringing physical basic items',
              ],
            ],
          ),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'How Candidates Prepare Throughout the Year', true) +
          spacer(18) +
          threeCol([
            h(4, 'Extended 10:00 PM Preps') +
              p(
                'On our official timetable, P.6 and P.7 candidates dedicate 07:10 PM – 10:00 PM to structured evening study and past-paper practice while non-candidates conclude prep at 09:30 PM.',
              ),
            h(4, 'Termly Exam Checkpoints') +
              p(
                'Weekly tests feed into Beginning-of-Term (Feb), Mid-Term (Mar), and End-of-Term (Apr) Theology and Secular exams so weak topics are spotted early.',
              ),
            h(4, 'Targeted Revision Clinics') +
              p(tag('OQ-17', 'sample', 'Sample — revision details to confirm')) +
              p(
                'Teachers guide candidates through UNEB marking precision, structured Science diagrams, Comprehension skills, and IPLE theology oral and written readiness.',
              ),
          ]),
        'Medium',
      ),
      area(
        'white',
        callout(
          '<h4>Zero Invented Pass-Rate Numbers</h4>' +
            '<p>Jiddah Islamic Schools never publishes estimated or unverified exam percentages. Multi-year UNEB PLE Division 1 counts and P.6 IPLE summaries are verified directly from official examination registers and appear on our Academic Results page once confirmed by school administration. ' +
            tag('OQ-09', 'sample', 'Verified exam metrics — school to supply') +
            '</p>',
          'gold',
        ) +
          spacer(16) +
          buttons([{ label: 'View Academic Results Slots', href: '/academic-results' }]),
        'Small',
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
          'Candidate Quick Menu',
        ),
        'Small',
      ),
      closingCta('Transferring Into P.6 or P.7? Book an Assessment Interview'),
    ],
  }),

  'academic-results': page({
    title: 'Academic Results',
    banner: {
      title: 'Academic Results',
      desc: 'Honest placeholder slots for auditable UNEB PLE and P.6 IPLE outcomes — zero invented figures — and how academic reports reach families.',
      img: BANNER.academics,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Transparency Policy') +
            p('Only verified official exam figures from UNEB and IPLE registers will appear here once signed off.') +
            image(IMG.library, 'Reference books and academic files arranged neatly on library shelves'),
          h(2, 'Auditable Examination Benchmarks') +
            p(
              'Guided by our brochure Core Value of Transparency, Jiddah Islamic Schools publishes no guessed or derived pass percentages. Our 2026 Primary 7 cohort sat their UNEB Primary Leaving Examinations on 3–4 November 2026 and their P.7 theology examinations in November 2026. Auditable historical counts for UNEB PLE, P.6 IPLE, and class ratios are reserved cleanly below until provided by the Academic Office.',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'School Performance Benchmarks (Awaiting Official Data)', true) +
          p(tag('OQ-09', 'sample', 'Sample slots — Academic Office to supply verified figures'), true) +
          spacer(18) +
          stats([
            { n: '—', label: 'UNEB PLE Division 1 Rate (Last Sitting)', tag: tag('OQ-09', 'sample', 'Sample — school to confirm') },
            { n: '—', label: 'P.6 IPLE Distinctions &amp; Passes', tag: tag('OQ-09', 'sample', 'Sample — school to confirm') },
            { n: '—', label: 'Average Class Size &amp; Ratio', tag: tag('OQ-09', 'sample', 'Sample — school to confirm') },
            { n: '—', label: 'Full-Time Tahfeedh Completions', tag: tag('OQ-09', 'sample', 'Sample — school to confirm') },
          ]),
        'Medium',
      ),
      area(
        'white',
        h(2, 'How Academic Results Are Shared With Parents', true) +
          p(tag('OQ-17', 'sample', 'Sample — reporting procedures to confirm'), true) +
          spacer(18) +
          twoCol(
            h(4, 'Continuous Termly Reporting') +
              p(
                'Across every term from Nursery to P.7, learner progress is measured through weekly tests plus Beginning-of-Term (Feb), Mid-Term (Mar), and End-of-Term (Apr) Theology and Secular assessments. Parents receive full report cards alongside holiday study packages at term close (30 April 2027 for Term 1).',
              ),
            h(4, 'Visitation Reviews &amp; Direct Updates') +
              p(
                'During Visitation &amp; Careers Day (Saturday, 27 March 2027), parents inspect exercise books and meet their child’s “Parent Teacher” mentor in person. Urgent academic updates go through the Principal’s WhatsApp desk (+256 745 527 821), with digital statements planned under our future Parent Portal (' +
                  tag('OQ-13', 'tbc', 'SIS Portal TBC') +
                  ').',
              ),
          ),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Reviewing Records in Person During Admissions', true) +
          spacer(18) +
          threeCol([
            h(4, '1. Inspection at Nsaggu Campus') +
              p('Prospective guardians visiting Monday to Friday (8:00 AM – 5:00 PM) may discuss recent P.6 IPLE and P.7 PLE performance directly with school administration.'),
            h(4, '2. Dual-Track Balance') +
              p('Review how Theology and Secular scores are tracked side by side so strong Islamic values reinforce disciplined secular achievement.'),
            h(4, '3. Secondary School Placement') +
              p('Through our “Parent Teachers” careers initiative, administration follows graduates into their secondary schools to monitor long-term progress.'),
          ]),
        'Medium',
      ),
      area(
        'white',
        quickMenu(
          [
            ['P.6 IPLE &amp; P.7 PLE', '/ple-and-iple'],
            ['Upper Primary (P.4–P.7)', '/upper-primary'],
            ['Parent Portal', '/parent-portal'],
            ['Visitation Day', '/visitation-day'],
            ['Parent Circulars', '/circulars'],
          ],
          'Results &amp; Families Menu',
        ),
        'Small',
      ),
      closingCta('Visit Campus to Discuss Your Child’s Academic Placement', 'gray-light'),
    ],
  }),

  tahfeedh: page({
    title: 'Full-Time Tahfeedh',
    banner: {
      title: 'Full-Time Tahfeedh',
      desc: 'A dedicated boarding Qur’an and Hadith memorization centre at Nsaggu Campus — admitting girls below 18 and boys below 15.',
      img: BANNER.tahfeedh,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Residential Hifdh Centre') +
            p('Boarding-only Qur’an and classical Islamic sciences programme running on Uganda’s termly school calendar.') +
            image(IMG.quran, 'Hardbound Holy Qur’an resting neatly on a stand in soft sunlight'),
          h(2, 'Focused Memorization of the Holy Qur’an &amp; Classical Texts') +
            p(
              'Jiddah Islamic Schools operates an official Full-Time Tahfeedh memorization centre directly on our Nsaggu Campus grounds. Aligned with Ministry of Education and Sports (MoES) term dates, the programme provides a tranquil residential community where learners devote every day to accurate Qur’an memorization (Hifdh), daily revision (Muraja’ah), Tajweed mastery, and six classical books of Islamic creed and Hadith.',
            ) +
            callout(
              '<h4>Essential Programme Rules (Tahfeedh Circular)</h4>' +
                '<ul>' +
                '<li><strong>Boarding Only:</strong> Strictly residential to protect memorization focus and daily revision consistency.</li>' +
                '<li><strong>Dedicated Track:</strong> Because of the fixed memorization timetable, learners attend Full-Time Tahfeedh exclusively without engaging in other secular academic programmes until completion or otherwise directed.</li>' +
                '<li><strong>Age Limits:</strong> Admits <strong>girls below the age of 18</strong> and <strong>boys below the age of 15</strong>.</li>' +
                '</ul>' +
                '<p>' +
                tag('OQ-04', 'bursar', '2027 effective date &amp; fee wording pending confirmation') +
                '</p>',
              'gold',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'Explore the Full-Time Tahfeedh Programme', true) +
          p('Select a guide below to inspect the six classical texts, daily memorization rhythm, entry documents, and New Comer fees.', true) +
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
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Why Guardians Choose Nsaggu’s Tahfeedh Track', true) +
          spacer(18) +
          threeCol([
            h(4, 'Undivided Memorization Focus') +
              p(
                'Running Tahfeedh separately from secular timetables lets learners progress smoothly with standardized Madiinah mushaf copies and 96-page Tajweed notebooks.',
              ),
            h(4, 'Distinctive Modest Uniform') +
              p(
                'Boys wear orange kanzus with white caps and under-trousers; girls wear orange class dresses, green casual dresses, and white/green jilbabs (' +
                  tag('OQ-11', 'tbc', 'Uniform photos &amp; examining board TBC') +
                  ').',
              ),
            h(4, 'Protected Campus Welfare') +
              p(
                'Tahfeedh students benefit from on-campus medical care, balanced meals, Ramadhan care, and strict zero-external-snacks protection under warden supervision.',
              ),
          ]),
        'Medium',
      ),
      area(
        'white',
        split(
          IMG.facade,
          'Wide view of Jiddah Islamic Schools main campus building at Nsaggu',
          h(3, 'Choosing Between Integrated Primary &amp; Full-Time Tahfeedh') +
            p(
              'If your child needs full Ugandan NCDC secular subjects alongside daily Qur’an, Aqeedah, and P.6 IPLE, choose our Primary Day or Boarding track. If your family is seeking dedicated residential Qur’an memorization and classical Mutoon study, Full-Time Tahfeedh is built specifically for that goal.',
            ) +
            buttons(
              [
                { label: 'Curriculum &amp; 6 Texts', href: '/tahfeedh-curriculum' },
                { label: 'Documents &amp; Fees', href: '/tahfeedh-admissions-and-fees', outline: true },
              ],
              'Left',
            ),
          { imageFirst: true, bg: 'white' },
        ),
        'Small',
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
          'Tahfeedh Navigation',
        ),
        'Small',
      ),
      closingCta('Inquire or Apply for Full-Time Boarding Tahfeedh'),
    ],
  }),

  'tahfeedh-curriculum': page({
    title: 'Tahfeedh Curriculum',
    banner: {
      title: 'Tahfeedh Curriculum',
      desc: 'Complete Holy Qur’an memorization with Tajweed paired with three fundamental and three subsidiary classical Islamic texts.',
      img: BANNER.tahfeedh,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Qur’an &amp; Classical Mutoon') +
            p('Standardized Madiinah Qur’an copies, Pakistan-printed Yasarnah foundations, and six classic Islamic books.') +
            image(IMG.calligraphy, 'Islamic geometric study book detail representing classical scholarship'),
          h(2, 'Memorizing the Qur’an Alongside Foundational Scholarship') +
            p(
              'In Jiddah’s Full-Time Tahfeedh centre, learners memorize the Holy Qur’an carefully while grounding their understanding of Tawheed, Hadith, and worship through six revered Islamic texts. Every morning opens with the heart of sacred study: <span lang="ar" dir="rtl" class="jbArabic">«رَبِّ زِدْنِي عِلْمًا»</span> (Qur’an 20:114, “My Lord, increase me in knowledge”).',
            ) +
            p(
              'Per the official Tahfeedh circular, learners study with standardized Madiinah-printed Holy Qur’an copies (UGX 10,000), Pakistan-printed Yasarnah primers (UGX 5,000), and ½ dozen 96-page Picfare notebooks dedicated to Tajweed rules and memorization logs. ' +
                tag('OQ-04', 'bursar', 'Pending Bursar 2027 confirmation') +
                ' ' +
                tag('OQ-11', 'tbc', 'Certifying Hifdh examination board — to confirm'),
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'The Six Classical Texts Studied Alongside the Qur’an', true) +
          p(
            tag('OQ-17', 'sample') +
              ' The six book titles below come verbatim from the official Tahfeedh circular; descriptive summaries await Director of Tahfeedh sign-off.',
            true,
          ) +
          spacer(18) +
          accordion([
            {
              title: '1. Kitaabu Tawheed (Fundamental Book 1)',
              html: '<p>Listed first among the three fundamental noble books in the Tahfeedh circular. Students memorize core chapters affirming pure Islamic monotheism (Tawheed), sincere worship of Allah alone, and guarding faith against innovation.</p>',
            },
            {
              title: '2. Al-Arba’uuna Al-Nawawiyyah (Fundamental Book 2)',
              html: '<p>Imam Al-Nawawi’s classic collection of Forty Hadith summarizing foundational prophetic teachings on intention, sincerity, halal livelihood, brotherhood, and daily righteousness.</p>',
            },
            {
              title: '3. Umdatul Ahkaam (Fundamental Book 3)',
              html: '<p>A widely memorized compilation of agreed-upon Hadith narrations establishing clear practical rulings for purification (Taharah), prayer (Salah), fasting, Zakah, and worship.</p>',
            },
            {
              title: '4. Buluughul Maraam (Subsidiary Book 1)',
              html: '<p>Listed first among the three subsidiary texts, expanding students’ familiarity with Hadith evidences underpinning Islamic jurisprudence and scholarly precision.</p>',
            },
            {
              title: '5. Mutuuni Al-Ilmiyyah (Subsidiary Book 2)',
              html: '<p>Concise scholarly primers (Mutoon) cultivating structured memorization discipline, core Arabic theological vocabulary, and classical study habits.</p>',
            },
            {
              title: '6. Usuul Thalaatha (Subsidiary Book 3)',
              html: '<p>The Three Fundamental Principles grounding learners clearly in knowing their Lord, their religion of Islam, and the life and guidance of Prophet Muhammad (peace be upon him).</p>',
            },
          ]),
        'Medium',
      ),
      area(
        'white',
        h(2, 'Sample Tahfeedh Daily Memorization Rhythm', true) +
          p(
            tag('OQ-17', 'sample') +
              ' Aligned to Jiddah’s verified 04:00 AM – 10:00 PM campus prayer and meal schedule; exact Tahfeedh halqa allocations await Director of Tahfeedh sign-off.',
            true,
          ) +
          spacer(16) +
          table(
            ['Time Window', 'Daily Memorization &amp; Worship Focus', 'Routine Notes'],
            [
              ['04:00 AM – 04:50 AM', 'Wake-up, Bathing, Dormitory Lock (04:30 AM) &amp; Early Tea', 'Fresh start before dawn worship and morning review'],
              ['04:50 AM – 06:10 AM', 'Morning Aqeedah &amp; Adab, Subhi (Fajr) &amp; Morning Adhkar', 'Full congregational prayer and mosque remembrance'],
              ['06:10 AM – 09:50 AM', 'Primary Hifdh (New Memorization) &amp; Tajweed', 'Peak morning retention using Madiinah Qur’an &amp; Tajweed books'],
              ['10:20 AM – 01:00 PM', 'Classical Mutoon Circles &amp; Recent Revision (Sabqi)', 'Reciting and memorizing the 6 classical books with tutors'],
              ['01:00 PM – 04:40 PM', 'Dhuhr Prayer, Lunch, Quiet Rest &amp; Muraja’ah', 'Consolidating previously memorized Juz through peer checks'],
              ['04:40 PM – 07:10 PM', 'Asr Prayer, Recreation, Bathing, Supper, Adhkar &amp; Maghrib', 'Balanced physical break and evening mosque gathering'],
              ['07:10 PM – 10:00 PM', 'Evening Revision Prep, Isha Prayer &amp; Lights-Out', 'Preparing next morning’s lines before supervised 10:00 PM rest'],
            ],
          ),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Essential Study Books &amp; Classroom Discipline', true) +
          spacer(18) +
          twoCol(
            h(4, 'Circular Book &amp; Tajweed Package') +
              p(tag('OQ-04', 'bursar', 'Pending Bursar confirmation for 2027')) +
              list([
                'Copy of Yasarnah (Pakistan printed copy): UGX 5,000 once',
                'Copy of the Holy Qur’an (Madiinah printed copy): UGX 10,000',
                'Costs of fundamental and subsidiary books (set of 6 texts): UGX 50,000',
                '½ dozen 96-page Picfare books for Tajweed lessons: UGX 6,000 termly',
              ]),
            h(4, 'Dedicated Residential Consistency') +
              p(
                'Using uniform Madiinah page prints across every halqa circle helps memorizers anchor visual page recall while tutors correct Makharij and Tajweed rules systematically term by term.',
              ),
          ),
        'Medium',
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
          'Tahfeedh Curriculum Menu',
        ),
        'Small',
      ),
      closingCta('Check Tahfeedh Entry Documents &amp; 2027 Fee Schedule', 'gray-light'),
    ],
  }),

  'tahfeedh-admissions-and-fees': page({
    title: 'Tahfeedh Admissions & Fees',
    banner: {
      title: 'Tahfeedh Admissions &amp; Fees',
      desc: 'Eligibility rules, required religious and LC1 recommendations, dress code sets, and the itemised UGX 1,476,600 New Comer schedule flagged for 2027 confirmation.',
      img: BANNER.tahfeedh,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Entry Rules Snapshot') +
            p('Strictly Boarding Only. Admits girls under 18 and boys under 15. All entry documents are required prior to admission.') +
            image(IMG.notebooks, 'Admission documents and notebooks ready for review'),
          h(2, 'Mandatory Entry Documents Checklist') +
            p(
              'Per Jiddah Islamic Schools’ official Tahfeedh circular, every applicant must submit all of the following documents before admission is granted:',
            ) +
            list([
              'Recommendation letter from a recognized Muslim religious leader (Imam, County Sheikh, District Kadhi/Qadhwi, or the eminent Mufti).',
              'Photocopy of the parent or guardian’s valid National Identity Card (or photocopy of a valid passport for foreign nationals).',
              'Valid NIRA birth certificate of the applicant.',
              'Four (4) recent passport-size facial photographs (2 for the guardian and 2 for the applicant).',
              'Stamped recommendation letter from the Local Council I (LC1) Chairperson.',
              'Valid and fully operating phone contact of the Local Council I (LC1) Chairperson.',
              'Previous educational documents or report cards (where applicable).',
            ]) +
            callout(
              '<p><strong>Circular Clarification Note:</strong> The proposed circular printed a typographical phrase (“No learner shall be admitted with all the above”) where <em>“without all the above”</em> was meant, and still carried 2026 text in its opening paragraph. Both items and all 2027 fees are logged under ' +
                tag('OQ-04', 'bursar', 'Confirm 2027 wording &amp; fee schedule') +
                '.</p>',
              'gold',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'Tahfeedh Termly Tuition &amp; Itemised New Comer Package', true) +
          p(
            tag('OQ-04', 'bursar', 'Pending Bursar confirmation for 2027') +
              ' Termly tuition is <strong>UGX 750,000</strong>. The proposed circular states a <strong>Total Billed New Comer Package of UGX 1,476,600</strong>; Bursar to verify final 2027 figures and line-item totals.',
            true,
          ) +
          spacer(16) +
          table(
            ['Circular Line Item', 'Amount (UGX)', 'Frequency / Details'],
            [
              ['Tuition (School Fees — Boarding Only)', '750,000', 'Termly'],
              ['1. Admission Fee', '30,000', 'Paid once on entry'],
              ['2. Development Fee', '50,000', 'Annually'],
              ['3. Complete Uniform Set (Boys or Girls)', '250,000', 'Entry / as needed (see breakdown below)'],
              ['4. Medical Fee &amp; Ramadhan Fee', '40,000 + 50,000', 'Medical termly; Ramadhan fee Term 1'],
              ['5. 5 kg Rice (4,500/kg) &amp; 19. 5 kg Sugar (circular line)', '22,500 + 18,000', 'Termly food contributions'],
              ['6. Yasarnah (Pakistan) &amp; 7. Holy Qur’an (Madiinah)', '5,000 + 10,000', 'Once (Yasarnah) / Standard study Mushaf'],
              ['8. Fundamental &amp; Subsidiary Classical Books (6 Texts)', '50,000', 'Complete Mutoon study set'],
              ['9. ½ doz 96p Picfare Books (Tajweed) &amp; 10. Pens/Pencils Set', '6,000 + 5,100', 'Termly (3 pens, 3 pencils, rubber, sharpener)'],
              ['11. Sanitation Fee &amp; 12. Hair Trimming', '15,000 + 10,000', 'Termly'],
              ['13. School Identity Card &amp; 14. V.D Card', '10,000 + 10,000', 'ID card annually; V.D card termly'],
              ['15. 10 Rolls Toilet Paper &amp; 16. 10L + 3L Ablution Jerry Cans', '5,000 + 15,000', 'Toilet paper termly; jerry cans annually'],
              ['17. Plastic Plate &amp; Cup &amp; 18. 5 Bars Washing Soap (7,000/bar)', '5,000 + 35,000', 'Termly'],
              ['20. Nail Cutter, 21. 2 Bathing Sponges &amp; 22. Bucket/Basin', '1,000 + 2,000 + 7,000', 'Termly personal care'],
              ['<strong>Stated Circular Total Billed Fees for New Comers</strong>', '<strong>1,476,600</strong>', '<strong>Flagged to confirm with Bursar for 2027 (OQ-04)</strong>'],
            ],
          ),
        'Medium',
      ),
      area(
        'white',
        h(2, 'Tahfeedh Uniform Package Breakdown (UGX 250,000)', true) +
          p(tag('OQ-11', 'tbc', 'Confirm 2027 uniform piece counts &amp; photos'), true) +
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
              ]),
          ),
        'Medium',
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
                'Bottle of disinfectant (JIK), knife (kept per matron policy), plus shared towel, shoes, toothbrushes, toothpaste &amp; non-perfumed Vaseline',
              ]),
          ),
        'Medium',
      ),
      area(
        'white',
        callout(
          '<p><strong>Payment Channels:</strong> Official SchoolPay school code and approved bank deposit instructions are awaiting Bursar publication (' +
            tag('OQ-06', 'tbc', 'SchoolPay / Bank details TBC') +
            '). For immediate verification before bringing a learner, message Principal WhatsApp <strong>+256 745 527 821</strong>.</p>',
          'mint',
        ),
        'Small',
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Tahfeedh Hub', '/tahfeedh'],
            ['Tahfeedh Curriculum', '/tahfeedh-curriculum'],
            ['2027 School Fees', '/school-fees'],
            ['Uniforms Guide', '/uniforms'],
            ['Admissions FAQ', '/admissions-faq'],
          ],
          'Tahfeedh Admissions Menu',
        ),
        'Small',
      ),
      closingCta('Ready to Apply for Full-Time Boarding Tahfeedh?'),
    ],
  }),

  faith: page({
    title: 'Faith & Tarbiyah',
    banner: {
      title: 'Faith &amp; Tarbiyah',
      desc: 'Five daily congregational prayers, morning and evening mosque Adhkar, Qur’an love, and calm Islamic character across every hour of school life.',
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
              'At Jiddah Islamic Schools, Islamic character is not an extra club added after classes — it shapes the entire school day, <span lang="ar" dir="rtl" class="jbArabic">الْحَمْدُ لِلَّهِ</span>. From morning Aqeedah and Adab before dawn through all five congregational prayers, evening mosque Adhkar, and optional Monday and Thursday Sunnah fasting in Upper Primary, learners experience Islam as calm, joyful discipline.',
            ) +
            p(
              'Supported by our “Parent Teachers” mentoring ethos and caring residential wardens, both Day and Boarding pupils learn how worship strengthens honesty in class, kindness toward younger classmates, and deep respect for parents.',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'Explore Faith &amp; Tarbiyah Pillars', true) +
          p('Discover how daily worship, character mentoring, and Ramadhan care come together at Nsaggu Campus.', true) +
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
              img: IMG.garden,
            },
            {
              title: 'Ramadhan, Sunnah Fasts &amp; Eid',
              html: 'Term 1 2027 Ramadhan care (expected 8 February 2027), Eid celebration (expected 10 March 2027), and P.4–P.7 Mon/Thu Sunnah fasts. <a href="/ramadhan-and-eid"><strong>Explore Ramadhan &amp; Eid</strong></a>.',
              img: IMG.lanterns,
            },
            {
              title: 'Full-Time Residential Tahfeedh',
              html: 'Dedicated boarding centre memorizing the Holy Qur’an and six classical Islamic books. <a href="/tahfeedh"><strong>Explore Full-Time Tahfeedh</strong></a>.',
              img: IMG.quran,
            },
          ]),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Our Brochure Core Values in Daily Practice', true) +
          spacer(18) +
          threeCol([
            h(4, 'God Fearing &amp; Transparency') +
              p(
                'Teaching pupils to act truthfully when no adult is watching, supported by transparent parent circulars and clear boarding expectations.',
              ),
            h(4, 'Quality Education &amp; Academic Excellence') +
              p(
                'Demonstrating that timely prayer and mosque remembrance cultivate the calm focus needed for P.6 IPLE and P.7 UNEB PLE mastery.',
              ),
            h(4, 'Self-Reliance') +
              p(
                'Helping boys and girls take ownership of personal Wudhu, neat clothing, clean beds, and punctual attendance without constant reminders.',
              ),
          ]),
        'Medium',
      ),
      area(
        'white',
        split(
          IMG.quran,
          'Hardbound Holy Qur’an resting cleanly in quiet morning light',
          h(3, 'Our Campus Mosque &amp; Spiritual Community') +
            p(
              'The campus mosque anchors daily Subhi, Dhuhr, Asr, Evening Adhkar, Maghrib, and Isha prayers across the entire student body. Specific Masjid seating capacity details and original campus Masjid photography await confirmation before final launch.',
            ) +
            p(
              tag('OQ-18', 'tbc', 'Masjid capacity &amp; facilities inventory to confirm') +
                ' ' +
                tag('OQ-14', 'sample', 'Real campus Masjid photograph to supply'),
            ) +
            buttons(
              [
                { label: 'Salah &amp; Qur’an Schedule', href: '/salah-and-quran' },
                { label: 'Ramadhan 2027 Guide', href: '/ramadhan-and-eid', outline: true },
              ],
              'Left',
            ),
          { imageFirst: true, bg: 'white' },
        ),
        'Small',
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Salah &amp; Qur’an', '/salah-and-quran'],
            ['Adab &amp; Mentoring', '/adab-and-mentoring'],
            ['Ramadhan &amp; Eid', '/ramadhan-and-eid'],
            ['Islamic Studies (Primary)', '/islamic-studies'],
            ['Full-Time Tahfeedh', '/tahfeedh'],
            ['Daily Programme', '/daily-programme'],
          ],
          'Faith Quick Menu',
        ),
        'Small',
      ),
      closingCta('Experience Faith &amp; Learning Together at Nsaggu Campus'),
    ],
  }),

  'salah-and-quran': page({
    title: 'Salah & Qur’an',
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
              'Building consistent prayer habits in childhood requires steady daily rhythm. On Jiddah Islamic Schools’ timetable, all five daily prayers sit cleanly between academic lessons so learners perform ablution carefully and stand together in congregation.',
            ) +
            p(
              'Each morning begins with Aqeedah and Adab before Subhi (Fajr), followed by the full morning Adhkar package and a dedicated fifty-minute Yasarnah and Qur’an memorization and recitation session prior to secular NCDC classes.',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'Verified Daily Prayer &amp; Qur’an Schedule', true) +
          p('Excerpted directly from Jiddah’s official Primary One to Primary Seven daily programme.', true) +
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
            ],
          ),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Practical Readiness &amp; Gentle Guidance', true) +
          spacer(18) +
          twoCol(
            h(4, 'Personal Worship Essentials') +
              p(
                'Boarders prepare cleanly with a 10-litre and a 3-litre ablution jerry can, two black kanzus (boys) or two black sharias (girls) alongside school uniform, plus personal copies of the Madiinah Holy Qur’an and Pakistan Yasarnah.',
              ),
            h(4, 'Patient Teaching for Younger Pupils') +
              p(tag('OQ-17', 'sample', 'Sample — devotional pedagogy to confirm')) +
              p(
                'Nursery and Lower Primary learners receive step-by-step coaching in Wudhu sequence, prayer postures, and clear Arabic letter articulation so love for worship grows naturally without fear.',
              ),
          ),
        'Medium',
      ),
      area(
        'white',
        split(
          IMG.quran,
          'Open copy of the Holy Qur’an resting neatly in warm study light',
          h(3, 'Deepening Your Child’s Qur’an Journey') +
            p(
              'Explore how primary learners combine daily Qur’an circles with NCDC academics in Islamic Studies, or inspect our dedicated residential programme for full-time memorizers.',
            ) +
            buttons(
              [
                { label: 'Islamic Studies &amp; Theology', href: '/islamic-studies' },
                { label: 'Full-Time Tahfeedh', href: '/tahfeedh', outline: true },
              ],
              'Left',
            ),
          { imageFirst: true, bg: 'white' },
        ),
        'Small',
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
          'Worship &amp; Study Links',
        ),
        'Small',
      ),
      closingCta('Visit Campus to Observe Our Daily Routine'),
    ],
  }),

  'adab-and-mentoring': page({
    title: 'Adab & Mentoring',
    banner: {
      title: 'Adab &amp; Mentoring',
      desc: 'Nurturing honesty, respect for parents, self-reliance, and compassionate guidance through our “Parent Teachers” system.',
      img: BANNER.faith,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '“Parent Teachers” Ethos') +
            p('Every learner is known by a dedicated mentor teacher tracking character, hygiene, study focus, and life goals.') +
            image(IMG.garden, 'Quiet campus greenery conveying calm discipline and order'),
          h(2, 'Character Formation Alongside Academic Excellence') +
            p(
              'Academic grades matter, yet our 2027 parent circular reminds families that grades alone do not define a child’s life. At Jiddah Islamic Schools, we instituted the “Parent Teachers” mentoring system: every teacher oversees a manageable group of pupils to follow their whole development — prayer consistency, neatness, courtesy, emotional confidence, and academic progress.',
            ) +
            p(
              'Every weekday morning begins with Aqeedah and Adab lessons (04:50 AM – 05:50 AM), reinforcing truthfulness, clean speech, greeting elders respectfully, and looking out for younger pupils across Day and Boarding life.',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'Four Everyday Pillars of Adab at Nsaggu', true) +
          spacer(18) +
          fourCol([
            h(4, 'Honoring Parents') +
              p(
                'Our 2027 circular introduces parent talks and occupational recordings so pupils witness their parents’ sacrifices and grow in gratitude and respect.',
              ),
            h(4, 'Truthfulness &amp; Humility') +
              p(
                'Grounded in our Core Value of God Fearing, learners are guided toward honest test work, sincere apologies, and calm speech.',
              ),
            h(4, 'Careers &amp; Goal Setting') +
              p(
                'Regular counselling and termly Careers Day (27 March 2027) inspire children from Nursery upward to connect diligence with purposeful service.',
              ),
            h(4, 'Cleanliness &amp; Self-Reliance') +
              p(
                'Learners leave dormitories fully dressed in uniform by 04:30 AM, manage personal hygiene tools, and treat shared spaces responsibly.',
              ),
          ]),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Boarding Oversight &amp; Pastoral Care Standards', true) +
          spacer(18) +
          twoCol(
            h(4, 'Attentive Adult Presence') +
              p(
                'Teachers-on-duty and residential wardens supervise every transition from 04:00 AM waking through 10:00 PM lights-out. Dormitories remain locked during daytime lessons (with entry only via explicit teacher approval) and overnight security lighting stays on throughout the night.',
              ),
            h(4, 'Pastoral Conduct &amp; Peer Leadership') +
              p(tag('OQ-19', 'sample', 'Sample — school discipline &amp; pastoral wording to confirm')) +
              p(
                'Older P.6–P.7 pupils and circle leaders are mentored to set a gentle example in dining queues, mosque etiquette, and welcoming new Term 1 pupils — fostering dignified brotherhood and sisterhood free from harshness.',
              ),
          ),
        'Medium',
      ),
      area(
        'white',
        callout(
          '<h4>Home and School Walking Together</h4>' +
            '<p>Adab thrives when parents and teachers share one voice. Visit with your child’s mentor during <strong>Visitation &amp; Careers Day (Saturday, 27 March 2027)</strong>, inspect our <a href="/parent-teacher-partnership">Parent-Teacher Partnership</a> page, or reach the Principal directly on WhatsApp (+256 745 527 821).</p>',
          'mint',
        ),
        'Small',
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Faith Hub', '/faith'],
            ['Salah &amp; Qur’an', '/salah-and-quran'],
            ['Ramadhan &amp; Eid', '/ramadhan-and-eid'],
            ['Parent-Teacher Partnership', '/parent-teacher-partnership'],
            ['Mission, Vision &amp; Values', '/mission-vision-values'],
          ],
          'Character &amp; Community',
        ),
        'Small',
      ),
      closingCta('Partner With Our “Parent Teachers” for Your Child’s Upbringing'),
    ],
  }),

  'ramadhan-and-eid': page({
    title: 'Ramadhan & Eid',
    banner: {
      title: 'Ramadhan &amp; Eid',
      desc: 'Ramadhan expected 8 February 2027 and Eid expected 10 March 2027 (subject to moon sighting), alongside year-round Mon/Thu Sunnah fasts.',
      img: BANNER.faith,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '2027 Expected Dates') +
            p('Ramadhan expected Monday, 8 February 2027; Eid celebration expected 10 March 2027 — subject to official moon sighting.') +
            image(IMG.lanterns, 'Warm glowing lanterns symbolizing Ramadhan nights and Eid celebration'),
          h(2, 'Welcoming Ramadhan Together in Term 1 2027') +
            p(
              '<span lang="ar" dir="rtl" class="jbArabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span> — Term 1 2027 opens on 30–31 January (Boarding) and 1 February (Day), bringing our entire school community directly into the blessed month of Ramadhan. Per Jiddah’s official 2027 parent circular, Ramadhan is expected to begin on <strong>Monday, 8 February 2027</strong> (<em>Insh’Allah</em>), culminating in Eid expected on <strong>10 March 2027</strong> — both subject to official moon sighting.',
            ) +
            p(
              'Observing Ramadhan on campus allows learners to experience shared Suhoor and Iftar discipline, heightened Qur’an recitation, and gentle spiritual reflection without losing momentum in NCDC and Theology classes.',
            ),
        ),
        'Large',
      ),
      area(
        'gray-light',
        h(2, 'Ramadhan Contribution &amp; Age-Sensitive Care', true) +
          spacer(18) +
          twoCol(
            h(4, 'Term 1 Ramadhan Contribution (UGX 50,000)') +
              p(tag('OQ-04', 'bursar', 'Pending Bursar confirmation')) +
              p(
                'In the Term 1 2027 circular, the Ramadhan contribution was updated from UGX 40,000 to <strong>UGX 50,000</strong> (an increment of UGX 10,000) to support nutritious Suhoor and Iftar catering and campus Ramadhan programmes across the month.',
              ),
            h(4, 'Caring for Younger &amp; Fasting Learners') +
              p(tag('OQ-17', 'sample', 'Sample — boarding Suhoor/Iftar daily care notes to confirm')) +
              p(
                'Young pupils in Nursery and Lower Primary are never pressured to fast; they receive full daytime meals while learning the virtues of the month. Older fasting learners enjoy supervised pre-dawn meals, calm afternoon pacing, and warm communal Iftar.',
              ),
          ),
        'Medium',
      ),
      area(
        'gray-dark',
        h(2, 'Optional Monday &amp; Thursday Sunnah Fasts (P.4 – P.7)', true) +
          spacer(18) +
          twoCol(
            h(4, 'Living Prophetic Tradition All Year') +
              p(
                'Verified in Section 13 of our Term 1 2027 circular: as part of the school’s Dawa fee budget, healthy learners from <strong>Primary 4 through Primary 7</strong> are guided in observing optional Monday and Thursday Sunnah fasts throughout regular school weeks.',
              ),
            h(4, 'School-Provided Iftar Refreshments') +
              p(
                'Under the Dawa budget, the school provides supervised refreshments to help fasting P.4–P.7 pupils break their Monday and Thursday fasts comfortably — balancing worship with safe campus nutrition while keeping external snacks prohibited.',
              ),
          ),
        'Medium',
      ),
      area(
        'white',
        h(2, 'Term 1 2027 Milestones Around Ramadhan &amp; Eid', true) +
          p(tag('OQ-04', 'bursar', 'Ramadhan contribution pending Bursar confirmation'), true) +
          spacer(16) +
          table(
            ['Date (2027)', 'Event', 'Notes'],
            [
              ['30–31 Jan &amp; 1 Feb', 'Term 1 Reporting (Boarding &amp; Day)', 'Boarding check-in 30–31 Jan; Day opens 1 Feb at 07:00 AM'],
              ['8 Feb (Expected)', 'Ramadhan Begins', 'Subject to official moon sighting; Term 1 contribution UGX 50,000'],
              ['14–18 Feb', 'Beginning-of-Term Exams', 'Theology 14–15 Feb; Secular 17–18 Feb'],
              ['10 Mar (Expected)', 'Eid Celebration', 'Subject to official moon sighting'],
              ['27 Mar', 'Visitation &amp; Careers Day', 'Parents review learner books &amp; career presentations'],
              ['30 Apr', 'End of Term 1 2027', 'Breaking off for Term 1; Terms 2–3 dates TBC (' + tag('OQ-07', 'tbc', 'Terms 2–3 TBC') + ')'],
            ],
          ),
        'Medium',
      ),
      area(
        'gray-light',
        quickMenu(
          [
            ['Faith Hub', '/faith'],
            ['Salah &amp; Qur’an', '/salah-and-quran'],
            ['Adab &amp; Mentoring', '/adab-and-mentoring'],
            ['2027 Calendar', '/calendar'],
            ['Safety &amp; Nutrition', '/safety-and-nutrition'],
          ],
          'Faith &amp; Calendar Links',
        ),
        'Small',
      ),
      closingCta('Questions on Ramadhan Care or Term 1 Reporting?'),
    ],
  }),
};
