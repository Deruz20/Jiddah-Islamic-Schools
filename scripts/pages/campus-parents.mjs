import {
  tag,
  content,
  h,
  p,
  list,
  spacer,
  divider,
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
  gallery,
  quickMenu,
  table,
  stats,
  callout,
  page,
} from '../lib/blocks.mjs';
import { IMG, BANNER } from '../lib/images.mjs';

const WA_HREF = 'https://wa.me/256745527821';
const WA_TEXT = '+256 745 527 821';

const DAILY_PROGRAMME_ROWS = [
  ['04:00 AM – 04:30 AM', 'Waking up, bathing, preparing, and going to classes (dormitories locked at 04:30 AM)', 'Early Morning', 'Rest &amp; Prep'],
  ['04:30 AM – 04:50 AM', 'Early morning tea', 'Early Morning', 'Meals'],
  ['04:50 AM – 05:50 AM', 'Morning Aqeedah and Adab lessons', 'Early Morning', 'Faith &amp; Prayer'],
  ['05:50 AM – 06:10 AM', 'Subhi (Fajr) prayer and morning Adhkar (full package)', 'Daily Classes', 'Faith &amp; Prayer'],
  ['06:10 AM – 07:00 AM', 'Yasarnah &amp; Qur&rsquo;an memorization and recitation programme', 'Daily Classes', 'Faith &amp; Prayer'],
  ['07:00 AM – 07:10 AM', 'Morning transition break before normal classes', 'Daily Classes', 'Rest &amp; Transition'],
  ['07:10 AM – 09:50 AM', 'Normal secular academic lessons (NCDC timetable)', 'Daily Classes', 'Academics'],
  ['09:50 AM – 10:20 AM', 'Morning break time', 'Daily Classes', 'Meals'],
  ['10:20 AM – 01:00 PM', 'Normal secular academic lessons', 'Daily Classes', 'Academics'],
  ['01:00 PM – 01:20 PM', 'Dhuhr prayer and Adhkar (mini package)', 'Daily Classes', 'Faith &amp; Prayer'],
  ['01:20 PM – 02:00 PM', 'Lunch time (balanced campus meals)', 'Daily Classes', 'Meals'],
  ['02:00 PM – 04:40 PM', 'Afternoon secular lessons &amp; CAPE / co-curricular periods', 'Daily Classes', 'Academics &amp; CAPE'],
  ['04:40 PM – 05:00 PM', 'Asr prayer and Adhkar (mini package)', 'Daily Classes', 'Faith &amp; Prayer'],
  ['05:00 PM – 05:40 PM', 'Off-class resting &amp; recreation time', 'Off Class', 'Rest &amp; Recreation'],
  ['05:40 PM – 06:10 PM', 'Evening bathing time', 'Off Class', 'Rest &amp; Hygiene'],
  ['06:10 PM – 06:40 PM', 'Supper time', 'Off Class', 'Meals'],
  ['06:40 PM – 07:00 PM', 'Evening Adhkar in the mosque', 'Evening Programme', 'Faith &amp; Prayer'],
  ['07:00 PM – 07:10 PM', 'Maghrib prayer and Adhkar (mini package)', 'Evening Programme', 'Faith &amp; Prayer'],
  ['07:10 PM – 08:00 PM', 'Qur&rsquo;an and Hadith lessons (non-candidate classes)', 'Evening Programme', 'Faith &amp; Prayer'],
  ['08:00 PM – 08:10 PM', 'Isha prayer and Adhkar (mini package)', 'Evening Programme', 'Faith &amp; Prayer'],
  ['08:10 PM – 09:30 PM', 'Evening extra secular lessons (preps) for non-candidates', 'Evening Programme', 'Academics'],
  ['07:10 PM – 10:00 PM', 'Evening extra secular lessons (preps) for P.6 &amp; P.7 candidates', 'Evening Programme', 'Academics'],
  ['10:00 PM – 04:00 AM', 'Supervised sleeping hours (dormitory security lights remain on overnight)', 'Evening Programme', 'Rest'],
];

const BOARDING_SAFETY_RULES = [
  'All assigned teachers and wardens strictly supervise every transition across the daily schedule.',
  'For security and welfare, dormitory lights remain on throughout the night and are switched off only during daytime.',
  'Learners leave dormitories at 04:30 AM in full school uniform, after which dormitories are locked until evening.',
  'No learner returns to the dormitory during daytime class hours without explicit approval from the teacher on duty.',
];

const PERSONAL_BOARDING_ITEMS = [
  ['Bedding &amp; Mosquito Net', 'Suitcase, mattress, blanket, 2 pairs of bed sheets, and a round mosquito net (<strong>Light blue for boys; Light pink for girls</strong>), plus night wear.'],
  ['Footwear', '2 pairs of black shoes, 1 pair of canvas shoes, and 1 pair of sandals (Crocs).'],
  ['Prayer &amp; Personal Clothing', '2 black kanzus (boys) or 2 black sharias (girls), 3 vests, undergarments, 2 pairs of handkerchiefs, and sanitary towels (girls).'],
  ['Hygiene &amp; Grooming', 'Towel, 2 bathing sponges, 5 pieces bathing soap, Vaseline (500g), scrubbing comb, nail cutter, 2 toothbrushes, 2 medium toothpastes, 2 medium shoe polishes, 2 shoe brushes, and 1 medium bucket.'],
  ['Islamic Study Texts', 'Holy Qur&rsquo;an and Yasarnah (1 piece each).'],
];

const CAMPUS_QUICK_LINKS = [
  ['Campus Life Overview', '/campus-life'],
  ['Daily Programme', '/daily-programme'],
  ['Boarding Life', '/boarding-life'],
  ['CAPE, Sports &amp; Houses', '/cape-and-sports'],
  ['Safety &amp; Nutrition', '/safety-and-nutrition'],
  ['Careers Day &amp; Holiday Support', '/holidays-and-careers-day'],
  ['Requirements &amp; Buy-Out', '/requirements-and-buy-out'],
  ['Term Calendar', '/calendar'],
];

const PARENTS_QUICK_LINKS = [
  ['Parents Hub', '/parents'],
  ['Circulars &amp; Notices', '/circulars'],
  ['Uniform Guide', '/uniforms'],
  ['Visitation Day', '/visitation-day'],
  ['Parent Portal', '/parent-portal'],
  ['Parent&ndash;Teacher Partnership', '/parent-teacher-partnership'],
  ['School Fees', '/school-fees'],
  ['Requirements &amp; Buy-Out', '/requirements-and-buy-out'],
  ['Daily Programme', '/daily-programme'],
  ['Term Calendar', '/calendar'],
];

export default {
  'campus-life': page({
    title: 'Campus Life',
    banner: {
      title: 'Campus Life',
      desc: 'From 04:00 AM Subhi preparation to 10:00 PM lights out, life at Nsaggu balances Islamic worship, focused study, healthy campus meals, and 2027 CAPE enrichment.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Life at Nsaggu') +
            p('Whether your child travels daily as a Day scholar or lives with us as a Boarding learner from Nursery to P.7 or in Full-Time Tahfeedh, every hour is shaped by care, discipline, and our motto: <em>Strive For Life And Here After</em>.') +
            p('<span lang="ar" dir="rtl" class="jbArabic">«رَبِّ زِدْنِي عِلْمًا»</span><br><em>(Qur&rsquo;an 20:114 &mdash; &ldquo;My Lord, increase me in knowledge&rdquo;)</em>') +
            button('View 23-Slot Timetable', '/daily-programme', { align: 'Left' }),
          scrollCards([
            {
              title: 'Daily Programme',
              html: 'Explore our verified 23-slot schedule from 04:00 AM waking and morning Aqeedah through classes, meals, and evening preps. <a href="/daily-programme">Open the timetable</a>.',
              img: IMG.prayerMat,
            },
            {
              title: 'Boarding Life',
              html: 'Supervised residential quarters, 04:30 AM dormitory lock-up rules, matron care, and verified personal packing lists. <a href="/boarding-life">See boarding care</a>.',
              img: IMG.courtyard,
            },
            {
              title: 'CAPE &amp; Sports',
              html: '2027 Creative Art &amp; Physical Education in swimming, football, netball, fire safety, and running across four school houses. <a href="/cape-and-sports">Explore CAPE &amp; houses</a>.',
              img: IMG.pitch,
            },
            {
              title: 'Safety &amp; Nutrition',
              html: 'Balanced meals cooked on campus, the termly 5 kg rice boarding contribution, and our strict ban on external snacks and drinks. <a href="/safety-and-nutrition">Read safety rules</a>.',
              img: IMG.meal,
            },
            {
              title: 'Careers Day &amp; Holiday Support',
              html: 'Join us on Saturday, 27 March 2027 for Visitation &amp; Careers Day and learn how holiday study is supported at term close. <a href="/holidays-and-careers-day">View details</a>.',
              img: IMG.books,
            },
          ]) +
            spacer(20) +
            h(3, 'Every hour of campus life keeps children&rsquo;s interest, safety and happiness at the centre.', true)
        )
      ),
      area(
        'gray-dark',
        h(2, 'Verified Pillars of Campus Routine', true) +
          spacer(20) +
          fourCol([
            h(4, '04:00 AM &ndash; 10:00 PM') + p('A structured 23-slot daily timetable balancing rest, five daily prayers, NCDC classes, and supervised evening preps.'),
            h(4, 'Mandatory P.6 &amp; P.7 Boarding') + p('Primary 6 and Primary 7 learners reside on campus so candidates prepare calmly for P.6 IPLE and P.7 UNEB PLE.'),
            h(4, 'Zero External Snacks') + p('Snacks and drinks from outside campus are strictly prohibited to safeguard learners against food contamination risks.'),
            h(4, '2027 CAPE Enrichment') + p('Structured afternoon co-curricular training in swimming, football, netball, fire safety, and running.'),
          ])
      ),
      area(
        'white',
        split(
          IMG.facade,
          'Wide rear view of Jiddah Islamic Schools main building facade and assembly courtyard at Nsaggu',
          h(3, 'Day &amp; Boarding Community Rhythm') +
            p(tag('OQ-17') + ' ' + tag('OQ-18')) +
            p('Along Nakawuka Road in Nsaggu, Wakiso District, Day scholars join the academic and prayer community from morning lessons through afternoon CAPE periods before returning home, while Boarding scholars and Full-Time Tahfeedh students enjoy supervised residential care.') +
            list([
              'Warm, respectful brotherhood and sisterhood guided by teachers who serve as &ldquo;Parent Teachers.&rdquo;',
              'Clear expectations around uniform cleanliness, punctuality for Salah, and dormitory order.',
              'Dedicated P.6 &amp; P.7 evening prep window (07:10 PM &ndash; 10:00 PM) with quiet teacher oversight.',
            ], '_list-checkmark') +
            button('Explore Boarding Care', '/boarding-life', { align: 'Left', style: 'btnDark', outline: true }),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-light',
        h(2, 'Campus &amp; Learning Atmosphere', true) +
          p(tag('OQ-14') + ' Real 2026 wide campus exterior and courtyard photographs appear first below, alongside clearly flagged stock images awaiting guardian-consented campus photography.', true) +
          spacer(20) +
          gallery([
            { src: IMG.facade, alt: 'Wide rear view of Jiddah Islamic Nursery and Primary School main building facade at Nsaggu' },
            { src: IMG.courtyard, alt: 'Wide rear view of classroom block and paved assembly courtyard at Jiddah Islamic Schools' },
            { src: IMG.classroom, alt: 'Sunlit primary classroom desks prepared for lessons (stock visual)' },
            { src: IMG.pitch, alt: 'Outdoor green sports pitch representing 2027 CAPE athletics (stock visual)' },
            { src: IMG.meal, alt: 'Balanced meal preparation representing clean campus catering (stock visual)' },
            { src: IMG.prayerMat, alt: 'Quiet prayer space representing daily congregational Salah and Adhkar (stock visual)' },
            { src: IMG.books, alt: 'Study books representing evening revision and P.6/P.7 preps (stock visual)' },
            { src: IMG.garden, alt: 'Green outdoor grounds representing calm campus surroundings (stock visual)' },
          ])
      ),
      area('white', quickMenu(CAMPUS_QUICK_LINKS, 'Campus Life Menu'), 'Small'),
      area(
        'gray-dark',
        h(2, 'Experience Nsaggu Campus in Person', true) +
          p('Admissions interviews run Monday to Friday, 8:00 AM &ndash; 5:00 PM at our Nsaggu Campus, Nakawuka Road. Bring your family for a guided walk-through.', true) +
          buttons(
            [
              { label: 'Apply for 2027', href: '/apply', style: 'btnWhite' },
              { label: 'Book a Visit', href: '/visit-jiddah', style: 'btnWhite', outline: true },
              { label: 'Contact Us', href: '/contact-us', style: 'btnYellow' },
            ],
            'Center'
          )
      ),
    ],
  }),

  'daily-programme': page({
    title: 'Daily Programme',
    banner: {
      title: 'Daily Programme',
      desc: 'Our official 04:00 AM – 10:00 PM daily timetable for Primary 1 to Primary 7, integrating Salah, Qur’an, NCDC lessons, meals, CAPE, and evening preps.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '04:00 AM &ndash; 10:00 PM') +
            p('Published verbatim from Jiddah Islamic Schools&rsquo; official <em>Daily School Programme</em> circular for Primary 1 to Primary 7.') +
            p('Every prayer, meal, lesson, and transition is supervised by assigned teachers and wardens.') +
            button('Boarding Life &amp; Packing', '/boarding-life', { align: 'Left' }),
          callout(
            '<h4>Four Rhythms of Every School Day</h4><p>Each day weaves Islamic devotion directly into national academic study: early morning Aqeedah &amp; Adab, Subhi and Qur&rsquo;an, NCDC lessons, CAPE activities, and evening preps.</p>',
            'mint'
          ) +
            h(3, 'Daily Phases Grouped by Routine') +
            p('Open any phase below to see how the 23 slots group across the day:') +
            accordion([
              {
                title: 'Phase 1: Early Morning (04:00 AM &ndash; 05:50 AM)',
                html: '<ul><li><strong>04:00 &ndash; 04:30 AM:</strong> Wake-up, bathing &amp; dressing (dormitories locked 04:30 AM)</li><li><strong>04:30 &ndash; 04:50 AM:</strong> Early morning tea</li><li><strong>04:50 &ndash; 05:50 AM:</strong> Morning Aqeedah &amp; Adab lessons</li></ul>',
              },
              {
                title: 'Phase 2: Daily Classes &amp; Prayers (05:50 AM &ndash; 05:00 PM)',
                html: '<ul><li><strong>05:50 &ndash; 07:10 AM:</strong> Subhi prayer &amp; full morning Adhkar; Yasarnah &amp; Qur&rsquo;an; transition break</li><li><strong>07:10 AM &ndash; 01:00 PM:</strong> NCDC secular lessons with morning break (09:50 &ndash; 10:20 AM)</li><li><strong>01:00 &ndash; 02:00 PM:</strong> Dhuhr prayer &amp; Adhkar; balanced campus lunch</li><li><strong>02:00 &ndash; 05:00 PM:</strong> Afternoon lessons &amp; CAPE periods; Asr prayer &amp; Adhkar</li></ul>',
              },
              {
                title: 'Phase 3: Off-Class Rest &amp; Supper (05:00 PM &ndash; 06:40 PM)',
                html: '<ul><li><strong>05:00 &ndash; 05:40 PM:</strong> Off-class resting &amp; recreation</li><li><strong>05:40 &ndash; 06:10 PM:</strong> Evening bathing time</li><li><strong>06:10 &ndash; 06:40 PM:</strong> Campus supper</li></ul>',
              },
              {
                title: 'Phase 4: Evening Programme &amp; Preps (06:40 PM &ndash; 04:00 AM)',
                html: '<ul><li><strong>06:40 &ndash; 08:10 PM:</strong> Mosque Adhkar, Maghrib, Qur&rsquo;an &amp; Hadith (non-candidates), Isha</li><li><strong>07:10 &ndash; 10:00 PM:</strong> P.6 &amp; P.7 candidate evening preps (non-candidate preps 08:10 &ndash; 09:30 PM)</li><li><strong>10:00 PM &ndash; 04:00 AM:</strong> Supervised sleep with overnight dormitory lighting</li></ul>',
              },
            ])
        )
      ),
      area(
        'gray-light',
        h(2, 'Complete 23-Slot Daily Programme', true) +
          p('Full verified timetable for Primary 1 through Primary 7 from Jiddah Islamic Schools&rsquo; official Daily School Programme circular.', true) +
          spacer(15) +
          table(
            ['Time', 'Activity', 'Phase', 'Category'],
            DAILY_PROGRAMME_ROWS,
            'Verified 23-Slot Daily School Programme (Primary 1 – Primary 7)'
          )
      ),
      area(
        'gray-dark',
        sidebar(
          h(3, 'Dormitory &amp; Transition Rules') +
            p('Direct written directives safeguarding every boarding learner throughout the 24-hour timetable.'),
          h(4, 'Four Mandatory Supervision Directives') +
            list(BOARDING_SAFETY_RULES, '_list-checkmark') +
            p('For families who wish to walk through the timetable with our staff, visit Nsaggu Campus between 8:00 AM and 5:00 PM (Mon &ndash; Fri) or message Principal WhatsApp at <a href="' + WA_HREF + '" target="_blank" rel="noopener noreferrer">' + WA_TEXT + '</a>.')
        )
      ),
      area(
        'white',
        split(
          IMG.classroom,
          'Sunlit classroom desks prepared for morning academic lessons (stock visual)',
          h(3, 'How Day, Candidate &amp; Nursery Schedules Align') +
            p(tag('OQ-17')) +
            p('While the 23-slot circular governs full-day and residential P.1 &ndash; P.7 learners, each section adapts thoughtfully:') +
            list([
              '<strong>Day Scholars (Nursery &ndash; P.5):</strong> Arrive for morning classes and participate in Dhuhr, lunch, afternoon secular lessons, and CAPE periods before home dismissal.',
              '<strong>P.6 &amp; P.7 Candidates (Mandatory Boarding):</strong> Transition from Maghrib straight into dedicated evening preps (07:10 PM &ndash; 10:00 PM) for IPLE and UNEB PLE mastery.',
              '<strong>Nursery (ECD):</strong> Follows an age-appropriate early childhood rhythm of play-based learning, Du&rsquo;a, mid-morning break, and afternoon rest.',
            ]),
          { imageFirst: false, bg: 'white' }
        ),
        'Small'
      ),
      area('gray-light', quickMenu(CAMPUS_QUICK_LINKS, 'Explore Campus Life'), 'Small'),
      area(
        'white',
        h(2, 'Questions About the Daily Timetable?', true) +
          p('Speak directly with our school office or schedule a campus visit during academic hours.', true) +
          buttons(
            [
              { label: 'Apply for 2027', href: '/apply', style: 'btnYellow' },
              { label: 'Book a Visit', href: '/visit-jiddah', style: 'btnDark', outline: true },
              { label: 'Contact Us', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'boarding-life': page({
    title: 'Boarding Life',
    banner: {
      title: 'Boarding Life',
      desc: 'Structured, nurturing residential care at Nsaggu Campus — combining dormitory safety directives, matron oversight, five daily prayers, and clear packing expectations.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Residential Care at Jiddah') +
            p('Day &amp; Boarding places are open from Nursery to P.5, while <strong>Primary 6 and Primary 7 are strictly Boarding</strong> so candidates enjoy calm evening revision for IPLE and UNEB PLE. Full-Time Tahfeedh is also strictly residential.') +
            p('<strong>Term 1 2027 Boarding Reporting:</strong><br>30 &ndash; 31 January 2027.') +
            button('Requirements &amp; Buy-Out', '/requirements-and-buy-out', { align: 'Left' }),
          h(3, 'A Home Built Around Worship, Study &amp; Dignity') +
            p('Parents choose boarding at Jiddah because residential life reinforces steady habits that are hard to sustain in busy commuter routines: waking together for Subhi prayer, keeping dormitories neat, eating freshly prepared campus meals, and studying under calm supervision.') +
            callout(
              '<h4>Verified Term 1 2027 Boarding Policy Notes</h4><ul><li><strong>Boarding Tuition Tier:</strong> Nursery UGX 550,000 · P.1&ndash;P.4 UGX 650,000 · P.5&ndash;P.7 UGX 750,000 · Full-Time Tahfeedh UGX 750,000 (' +
                tag('OQ-04', 'bursar') +
                ' ' +
                tag('OQ-05', 'bursar') +
                ').</li><li><strong>Optional Requirements Cash Buy-Out:</strong> UGX 210,000 &ndash; 568,000 depending on section and residency, eliminating reporting-weekend shopping hassle.</li><li><strong>Boarding Uniform Package:</strong> UGX 240,000 (' +
                tag('OQ-04', 'bursar') +
                ').</li></ul>',
              'mint'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'Verified Dormitory Supervision &amp; Security', true) +
          p('Every residential rule comes directly from Jiddah Islamic Schools&rsquo; written boarding directives:', true) +
          spacer(20) +
          fourCol([
            h(4, 'Supervised Transitions') + p('All assigned teachers and wardens strictly supervise every transition across the 23-slot daily schedule.'),
            h(4, 'Overnight Lighting') + p('For security and learner welfare, dormitory lights remain on throughout the night and are switched off only during daytime.'),
            h(4, '04:30 AM Lock-Up') + p('Learners leave dormitories at 04:30 AM in full school uniform, after which dormitories remain locked until evening.'),
            h(4, 'Daytime Approval') + p('No learner returns to the dormitory during daytime class hours without explicit approval from the teacher on duty.'),
          ])
      ),
      area(
        'white',
        split(
          IMG.courtyard,
          'Wide rear view of Jiddah Islamic Schools primary classroom block and paved assembly courtyard',
          h(3, 'Matron Care &amp; Daily Welfare') +
            p(tag('OQ-17') + ' ' + tag('OQ-19')) +
            p('Our residential matron and warden team serve in the spirit of &ldquo;Parent Teachers&rdquo;&mdash;looking after cleanliness, personal dignity, and gentle guidance for every boarder.') +
            list([
              '<strong>Warm Settling-In Support:</strong> Matrons guide younger Nursery and Lower Primary boarders through bed-making, evening bathing (05:40 PM &ndash; 06:10 PM), and dressing cleanly before Subhi.',
              '<strong>Hygiene &amp; Uniform Checks:</strong> Regular inspections keep kanzus, sharias, bedding, mosquito nets, and footwear tidy and accounted for.',
              '<strong>Sunnah Fasting Support:</strong> P.4 &ndash; P.7 boarders observing optional Monday and Thursday Sunnah fasts receive supervised care and evening Iftar support.',
              '<strong>Health &amp; Safeguarding:</strong> ' + tag('OQ-19', 'sample', 'Health &amp; safeguarding policy wording to confirm') + ' Any learner showing unwellness is promptly assessed and parents are contacted through the Principal&rsquo;s office.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-light',
        h(2, 'Verified Boarding Packing List Summary', true) +
          p('Bring physical items cleanly labelled on reporting weekend (30 &ndash; 31 January 2027), or use the school&rsquo;s <a href="/requirements-and-buy-out">optional cash buy-out package</a> for general scholastic supplies.', true) +
          spacer(15) +
          table(['Category', 'Verified Personal Boarding Requirements'], PERSONAL_BOARDING_ITEMS, 'Personal Boarding Kit (Brochure Checklist)') +
          spacer(15) +
          accordion([
            {
              title: 'Termly Kitchen &amp; Scholastic Provisions (Verified Circular &amp; Brochure)',
              html: '<ul><li><strong>Rice (Term 1 2027 Circular):</strong> 5 kg per term (Boarding).</li><li><strong>Sugar:</strong> 5 kg (Nursery &ndash; P.7 Boarding).</li><li><strong>Laundry Soap &amp; Detergent:</strong> 5 bars White Star + 1 medium tin Omo.</li><li><strong>Toilet Paper &amp; Brooms:</strong> 10 rolls + 1 soft &amp; 1 hard broom.</li><li><strong>Paper &amp; Exercise Books:</strong> 1 ream (Dolphin/Rotatrim) or UGX 25,000; P.1&ndash;P.2: 2 doz 96-page books; P.3&ndash;P.7: 2 doz + 6 counter books, math set, pens, pencils &amp; file; Holiday Package UGX 10,000 (P.1&ndash;P.7).</li></ul>',
            },
            {
              title: 'Colour-Coded Bedding &amp; Mosquito Nets (Boys vs. Girls)',
              html: '<p>To keep dormitories uniform and orderly, please bring <strong>Light blue</strong> bed sheets and round mosquito net for boys, and <strong>Light pink</strong> bed sheets and round mosquito net for girls.</p>',
            },
            {
              title: 'Prohibited Outside Items &amp; Boarding Leave Policy',
              html: '<p><strong>Verified Rule:</strong> Snacks and drinks from outside campus are strictly banned to protect learners from food contamination.</p><p>' +
                tag('OQ-19') +
                ' Sample policy note: Pocket money rules, electrical items restrictions, and emergency medical leave-out sign-out procedures are confirmed with guardians upon check-in.</p>',
            },
          ])
      ),
      area(
        'gray-dark',
        h(2, 'Dormitory Facilities &amp; Policy Confirmation', true) +
          p(tag('OQ-18') + ' ' + tag('OQ-19') + ' Detailed dormitory wing capacities, matron staffing ratios (' + tag('OQ-10', 'tbc', 'Matron name &amp; bio TBC') + '), and written boarding handbook wording will be finalized by school administration prior to public launch.', true)
      ),
      area(
        'white',
        h(2, 'Prepare for Boarding Reporting Weekend', true) +
          p('Review the complete requirements checklist or contact our office directly for boarding placement.', true) +
          buttons(
            [
              { label: 'Requirements &amp; Buy-Out', href: '/requirements-and-buy-out', style: 'btnYellow' },
              { label: 'Apply for Boarding', href: '/apply', style: 'btnDark', outline: true },
              { label: 'Visit Nsaggu Campus', href: '/visit-jiddah', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'cape-and-sports': page({
    title: 'CAPE, Sports &amp; Houses',
    banner: {
      title: 'CAPE, Sports &amp; Houses',
      desc: 'Creative Art &amp; Physical Education (CAPE) brings swimming, football, netball, fire safety, and running into our 2027 programme alongside four spirited school houses.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '2027 CAPE Enrichment') +
            p('Introduced in our 2027 school circular, <strong>Creative Art &amp; Physical Education (CAPE)</strong> builds physical strength, teamwork, and practical emergency awareness.') +
            p('<strong>Verified 2027 Disciplines:</strong><br>Swimming · Football · Netball · Fire Safety · Running.') +
            button('See Afternoon Timetable', '/daily-programme', { align: 'Left' }),
          h(3, 'Strive For Life And Here After &mdash; Mind, Body &amp; Character') +
            p('Jiddah&rsquo;s vision pledges to combine &ldquo;academic, skills and extra-curricular activities.&rdquo; During our afternoon co-curricular window (02:00 PM &ndash; 04:40 PM) and off-class recreation time (05:00 PM &ndash; 05:40 PM), learners step out from their desks to build stamina, learn life-saving skills, and practise Islamic sportsmanship.') +
            callout(
              '<h4>Five Verified CAPE Activities for 2027</h4><ul><li><strong>Swimming:</strong> Structured water confidence and fitness training.</li><li><strong>Football:</strong> Team coordination, passing discipline, and inter-house matches.</li><li><strong>Netball:</strong> Agility, court awareness, and team spirit.</li><li><strong>Fire Safety:</strong> Practical emergency prevention and response awareness.</li><li><strong>Running:</strong> Track stamina, pace, and inter-house athletics.</li></ul>',
              'mint'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'Inside Our Five CAPE Tracks', true) +
          p(tag('OQ-17') + ' ' + tag('OQ-18') + ' Sample programme details below await final sports-schedule and facility-capacity sign-off from the school.', true) +
          spacer(15) +
          accordion([
            {
              title: 'Swimming &amp; Water Safety',
              html: '<p>' + tag('OQ-17') + ' ' + tag('OQ-18') + ' Coaches guide learners step by step from basic water comfort to confident strokes under strict adult supervision, observing modest Islamic swimwear standards and pool-safety rules.</p>',
            },
            {
              title: 'Football &amp; Netball Team Play',
              html: '<p>' + tag('OQ-17') + ' Weekly drills help Primary learners develop ball control, communication, and fair play across age groups before friendly house fixtures.</p>',
            },
            {
              title: 'Fire Safety Life Skills',
              html: '<p>' + tag('OQ-17') + ' ' + tag('OQ-19') + ' Uniquely embedded in our 2027 CAPE circular, practical fire-safety sessions teach learners how to recognize hazards, raise an alarm calmly, and follow assembly evacuation procedures.</p>',
            },
            {
              title: 'Running &amp; Campus Athletics',
              html: '<p>' + tag('OQ-17') + ' Warm-up stretches, short sprints, and endurance relays promote healthy hearts, restful sleep, and sharp focus for evening preps.</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'School Sports House Colours (CAPE &amp; Sports Only)', true) +
          p('Sampled directly from our learners&rsquo; campus sports jerseys, the four house colours below apply <strong>strictly on this CAPE &amp; Sports page</strong> as team badges for athletics, football, netball, and running events.', true) +
          spacer(20) +
          fourCol([
            content(
              '<p><span class="cape-house-tag cape-house-tag--blue" style="display:inline-flex;align-items:center;padding:6px 14px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;background:#EEF2FF;color:#1E348A;border:1px solid #C7D2FE;">Blue House</span></p>' +
                '<h4>Blue House</h4>' +
                '<p>' + tag('OQ-10', 'tbc', 'House name &amp; captains to confirm') + '</p>' +
                '<p>' + tag('OQ-17') + ' Competes in inter-house football, netball, and track relays wearing blue team bibs and jerseys.</p>'
            ),
            content(
              '<p><span class="cape-house-tag cape-house-tag--green" style="display:inline-flex;align-items:center;padding:6px 14px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;background:#ECFDF3;color:#1D5E2A;border:1px solid #BBF7D0;">Green House</span></p>' +
                '<h4>Green House</h4>' +
                '<p>' + tag('OQ-10', 'tbc', 'House name &amp; captains to confirm') + '</p>' +
                '<p>' + tag('OQ-17') + ' Competes in inter-house football, netball, and track relays wearing green team bibs and jerseys.</p>'
            ),
            content(
              '<p><span class="cape-house-tag cape-house-tag--red" style="display:inline-flex;align-items:center;padding:6px 14px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;background:#FEF2F2;color:#A3262E;border:1px solid #FECACA;">Red House</span></p>' +
                '<h4>Red House</h4>' +
                '<p>' + tag('OQ-10', 'tbc', 'House name &amp; captains to confirm') + '</p>' +
                '<p>' + tag('OQ-17') + ' Competes in inter-house football, netball, and track relays wearing red team bibs and jerseys.</p>'
            ),
            content(
              '<p><span class="cape-house-tag cape-house-tag--orange" style="display:inline-flex;align-items:center;padding:6px 14px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;background:#FFF4EC;color:#B84414;border:1px solid #FED7AA;">Orange House</span></p>' +
                '<h4>Orange House</h4>' +
                '<p>' + tag('OQ-10', 'tbc', 'House name &amp; captains to confirm') + '</p>' +
                '<p>' + tag('OQ-17') + ' Competes in inter-house football, netball, and track relays wearing orange team bibs and jerseys.</p>'
            ),
          ])
      ),
      area(
        'gray-light',
        split(
          IMG.pitch,
          'Green outdoor sports field with crisp white boundary line (stock visual)',
          h(3, 'Sportsmanship, Modesty &amp; Athlete Safety') +
            p(tag('OQ-19')) +
            p('Physical training at Jiddah never replaces prayer or Islamic dignity. Games pause cleanly for Asr prayer at 04:40 PM, and learners uphold respectful conduct toward teammates, opponents, and teachers.') +
            list([
              'Modest, weather-appropriate athletic attire aligned with Islamic etiquette.',
              'Warm-up stretching, clean campus drinking water, and teacher-on-duty pitch supervision.',
              'Inclusive participation so Nursery, Lower Primary, and Upper Primary learners all stay active.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-dark',
        h(2, 'CAPE at a Glance', true) +
          spacer(20) +
          stats([
            { n: '5', label: 'Verified 2027 CAPE Activities' },
            { n: '4', label: 'Campus Sports House Colours' },
            { n: '02:00 PM', label: 'Afternoon CAPE Window Opens' },
            { n: '—', label: 'Inter-House Sports Day Date', tag: tag('OQ-07', 'tbc', 'Term sports day date TBC') },
          ])
      ),
      area(
        'white',
        h(2, 'See Our Campus Grounds in Person', true) +
          p('Schedule a guided visit to Nsaggu Campus or ask our office about 2027 CAPE participation.', true) +
          buttons(
            [
              { label: 'Book a Visit', href: '/visit-jiddah', style: 'btnYellow' },
              { label: 'Daily Programme', href: '/daily-programme', style: 'btnDark', outline: true },
              { label: 'Apply Online', href: '/apply', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'safety-and-nutrition': page({
    title: 'Safety &amp; Nutrition',
    banner: {
      title: 'Safety &amp; Nutrition',
      desc: 'Keeping children’s safety and wellbeing first through balanced campus-cooked meals, our 5 kg rice contribution, supervised transitions, and a zero-external-snacks policy.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Every Child Protected') +
            p('Jiddah&rsquo;s mission states plainly: <em>&ldquo;keeping children&rsquo;s interest, safety and happiness central to everything we do.&rdquo;</em>') +
            p('Food safety, clean water, overnight dormitory visibility, and supervised transitions work together every day.') +
            button('Visitation Day Rules', '/visitation-day', { align: 'Left' }),
          h(3, 'Strict Zero-External-Snacks Safeguard') +
            p('To protect every learner against food contamination and food-poisoning risks, <strong>snacks and drinks brought from outside campus are strictly prohibited</strong>&mdash;both on reporting days and on Visitation &amp; Careers Day.') +
            callout(
              '<h4>Verified Nutrition &amp; Termly Food Contributions</h4><ul><li><strong>5 kg Rice per Term:</strong> Verified Term 1 2027 boarding requirement supporting balanced campus meals.</li><li><strong>Termly Sugar Contribution:</strong> 5 kg for Boarding learners (Nursery&ndash;P.7) and 3 kg for Day learners (P.1&ndash;P.7).</li><li><strong>Campus-Cooked Meals Only:</strong> Early morning tea, morning break, lunch, and supper are prepared hygienically in the school kitchen.</li><li><strong>Ramadhan Care (Term 1 2027):</strong> UGX 50,000 contribution (' +
                tag('OQ-04', 'bursar') +
                ') supporting Suhoor and Iftar meals when Ramadhan begins (expected 8 February 2027).</li></ul>',
              'forest'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'Verified Daily Meal Schedule &amp; Sunnah Fasting', true) +
          p('Every meal window is scheduled and supervised as part of our 23-slot daily timetable:', true) +
          spacer(15) +
          table(
            ['Time Window', 'Meal / Care Provision', 'Verified Schedule Notes'],
            [
              ['04:30 AM &ndash; 04:50 AM', 'Early Morning Tea', 'Served immediately after learners dress cleanly and exit dormitories at 04:30 AM.'],
              ['09:50 AM &ndash; 10:20 AM', 'Morning Break Time', 'Scheduled mid-morning pause between NCDC academic lesson blocks.'],
              ['01:20 PM &ndash; 02:00 PM', 'Lunch Time', 'Balanced campus meals served following Dhuhr prayer (01:00 PM &ndash; 01:20 PM).'],
              ['06:10 PM &ndash; 06:40 PM', 'Supper Time', 'Evening meal following off-class recreation and evening bathing before mosque Adhkar.'],
            ],
            'Verified Daily Meal Windows (Daily School Programme)'
          ) +
          spacer(10) +
          twoCol(
            h(4, 'Monday &amp; Thursday Sunnah Fasts (P.4 &ndash; P.7)') +
              p('Upper Primary learners (Primary 4 to Primary 7) are gently supported in optional Monday and Thursday Sunnah fasting under teacher and matron supervision. Younger Nursery and P.1 &ndash; P.3 pupils are not required to fast.'),
            h(4, 'Weekly Menu &amp; Allergy Declarations') +
              p(tag('OQ-19') + ' Sample nutrition guidance: Guardians share any verified medical food allergies or dietary needs with the school nurse/matron and Principal&rsquo;s office during admissions so kitchen staff accommodate safely.')
          )
      ),
      area(
        'white',
        split(
          IMG.meal,
          'Balanced campus meal presentation representing hygienic school kitchen catering (stock visual)',
          h(3, 'Kitchen Hygiene &amp; Child Health Protocols') +
            p(tag('OQ-18') + ' ' + tag('OQ-19')) +
            p('Sample hygiene and medical care policies below await final approved wording from school administration:') +
            list([
              'Clean food storage, inspected water boiling/treatment, and disciplined kitchen handling.',
              'Prompt first-aid care on campus and immediate guardian notification via Principal WhatsApp (' + WA_TEXT + ') whenever off-campus medical attention is needed.',
              'Dedicated rest and sickbay supervision with parental sign-off before any prescription medication is administered.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-dark',
        h(2, 'Verified Supervised Transitions &amp; Campus Security', true) +
          spacer(15) +
          twoCol(
            h(4, 'Written Boarding Security Directives') + list(BOARDING_SAFETY_RULES, '_list-checkmark'),
            h(4, 'Gate Access &amp; Safeguarding Policies') +
              p(tag('OQ-19')) +
              list([
                'Parent and visitor check-in protocols at the Nsaggu campus gate.',
                '2027 CAPE Fire Safety awareness and calm emergency assembly drills for learners and staff.',
                'Zero-tolerance child protection, anti-bullying, and respectful teacher-learner Adab standards.',
              ])
          )
      ),
      area(
        'gray-light',
        h(3, 'Safety &amp; Nutrition Frequently Asked Questions', true) +
          accordion([
            {
              title: 'Why can parents not pack biscuits, juice, or home-cooked snacks for boarders?',
              html: '<p><strong>Verified Policy:</strong> Outside snacks and drinks introduce unverified storage and contamination risks. Keeping all food inside our supervised campus kitchen protects every child&rsquo;s health uniformly.</p>',
            },
            {
              title: 'How does the 5 kg rice contribution work for Boarding scholars?',
              html: '<p><strong>Verified Circular Item:</strong> Each boarding family brings 5 kg of rice per term alongside termly requirements (or selects the optional cash buy-out package on <a href="/requirements-and-buy-out">Requirements &amp; Buy-Out</a>).</p>',
            },
            {
              title: 'How are parents alerted if a boarding child falls sick?',
              html: '<p>' + tag('OQ-19') + ' Sample protocol: Matrons and teachers on duty monitor learners promptly and contact parents directly via phone or monitored Principal WhatsApp (<a href="' + WA_HREF + '" target="_blank" rel="noopener noreferrer">' + WA_TEXT + '</a>).</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'Questions About Campus Safety or Nutrition?', true) +
          p('Inspect our kitchen and campus grounds during a scheduled visit, or reach the Principal&rsquo;s office directly.', true) +
          buttons(
            [
              { label: 'Book a Campus Visit', href: '/visit-jiddah', style: 'btnYellow' },
              { label: 'Boarding Life', href: '/boarding-life', style: 'btnDark', outline: true },
              { label: 'Contact Us', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'holidays-and-careers-day': page({
    title: 'Careers Day &amp; Holiday Support',
    banner: {
      title: 'Careers Day &amp; Holiday Support',
      desc: 'Connecting classroom discipline with real-world aspiration on Visitation &amp; Careers Day (27 March 2027), plus term-closing support from 30 April 2027.',
      img: BANNER.campus,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Term 1 Key Dates') +
            p('<strong>Visitation &amp; Careers Day:</strong><br>Saturday, 27 March 2027') +
            p('<strong>End of Term 1 2027:</strong><br>Friday, 30 April 2027') +
            button('Full 2027 Calendar', '/calendar', { align: 'Left' }),
          h(3, 'Guiding Ambition for This Life and the Hereafter') +
            p('At Jiddah Islamic Schools, preparing for P.6 IPLE and P.7 UNEB PLE goes hand in hand with helping children imagine how they will serve their families, community, and Ummah as doctors, engineers, teachers, scholars, and honest entrepreneurs.') +
            callout(
              '<h4>Saturday, 27 March 2027 &mdash; Visitation &amp; Careers Day</h4><p>Our verified Term 1 2027 calendar pairs Parent Visitation Day with Careers Day so families review exercise books with teachers while learners engage with inspiring career mentorship.</p>',
              'gold'
            )
        )
      ),
      area(
        'gray-light',
        split(
          IMG.globe,
          'Study globe and learning desk representing learner career exploration (stock visual)',
          h(3, 'What Learners Gain From Careers Day') +
            p(tag('OQ-17')) +
            p('Sample Careers Day structure awaiting annual schedule confirmation:') +
            list([
              '<strong>Purpose-Driven Professions:</strong> Invited professionals, parents, and role models share real paths across medicine, engineering, education, agriculture, and Islamic scholarship.',
              '<strong>Connecting Subjects to Goals:</strong> Pupils see why English, Mathematics, Integrated Science, Social Studies, and Qur&rsquo;anic discipline each matter.',
              '<strong>Parent Involvement:</strong> Families attend mentorship sessions alongside reviewing their child&rsquo;s termly exercise books and class readiness.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'white',
        h(2, 'End of Term 1 &amp; Holiday Learning Continuity', true) +
          spacer(15) +
          twoCol(
            h(4, 'Verified Term Closing &amp; Holiday Package') +
              p('Term 1 2027 officially closes on <strong>Friday, 30 April 2027</strong>, when the school issues the holiday circular detailing reporting dates and holiday expectations.') +
              list([
                '<strong>Holiday Package Fee:</strong> UGX 10,000 for P.1 &ndash; P.7 (Day &amp; Boarding), listed on our verified brochure requirements schedule (' +
                  tag('OQ-04', 'bursar') +
                  ' ' +
                  tag('OQ-05', 'bursar') +
                  ').',
                '<strong>Holiday Circular Issue:</strong> Confirms next-term opening dates, uniform/book notes, and fee clearance reminders.',
              ]),
            h(4, 'Sample Holiday Support &amp; Qur&rsquo;an Revision') +
              p(tag('OQ-07') + ' ' + tag('OQ-17')) +
              p('To prevent academic and Hifdh momentum from fading between terms, sample holiday support initiatives include:') +
              list([
                'Structured holiday revision packages keeping literacy, numeracy, and P.6/P.7 candidate practice steady at home.',
                'Optional holiday Qur&rsquo;an Muraja&rsquo;ah (revision) or remedial coaching slots when announced by the office.',
                'Practical tips for parents to keep daily Salah times and respectful Adab consistent during holidays.',
              ])
          )
      ),
      area(
        'gray-dark',
        h(2, 'Term 1 2027 Milestones &amp; Terms 2&ndash;3 Outlook', true) +
          p('All Term 1 2027 dates below are verified from our school circular; Terms 2 and 3 dates await official issuance.', true) +
          spacer(15) +
          table(
            ['Date', 'Milestone', 'Details'],
            [
              ['11 Jan 2027', 'Admissions Interviews Begin', 'Mon &ndash; Fri, 8:00 AM &ndash; 5:00 PM at Nsaggu Campus'],
              ['30 &ndash; 31 Jan 2027', 'Boarding Scholars Report', 'Term 1 check-in with requirements or buy-out'],
              ['1 Feb 2027', 'Day Scholars Report', 'First official class day of Term 1 2027'],
              ['8 Feb 2027', 'Ramadhan Expected', 'Campus Sunnah &amp; Ramadhan programme begins'],
              ['10 Mar 2027', 'Eid Celebration Expected', 'Subject to official moon sighting'],
              ['27 Mar 2027', 'Visitation &amp; Careers Day', 'Parent visitation &amp; learner career mentorship'],
              ['30 Apr 2027', 'End of Term 1 2027', 'Term closing &amp; holiday circular issue'],
              ['Terms 2 &amp; 3 2027', 'Opening, Visitation &amp; Closing', tag('OQ-07', 'tbc', 'MoES-aligned dates TBC')],
            ],
            '2027 Key Term Dates'
          )
      ),
      area(
        'gray-light',
        h(3, 'Careers Day &amp; Holiday FAQs', true) +
          accordion([
            {
              title: 'Can parents volunteer to speak at Careers Day on 27 March 2027?',
              html: '<p>' + tag('OQ-17') + ' Sample guidance: Parents who work in trades, healthcare, business, engineering, education, or community service are warmly encouraged to express interest early through the Headteacher&rsquo;s office via WhatsApp (' + WA_TEXT + ').</p>',
            },
            {
              title: 'Does the zero-external-snacks rule also apply on Visitation &amp; Careers Day?',
              html: '<p><strong>Yes (Verified Policy).</strong> Please do not bring external snacks, home-cooked foods, or bottled drinks onto campus on 27 March 2027; full Visitation guidelines are on <a href="/visitation-day">Visitation Day</a>.</p>',
            },
            {
              title: 'When will Term 2 and Term 3 2027 holiday dates be shared?',
              html: '<p>' + tag('OQ-07') + ' Approved Term 2 and Term 3 dates will be published in the Term 1 closing circular on 30 April 2027 and updated on our <a href="/calendar">Term Calendar</a>.</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'Stay Connected Across Every Term', true) +
          p('Review Visitation guidelines, check the full 2027 calendar, or message the Principal&rsquo;s desk directly.', true) +
          buttons(
            [
              { label: 'Visitation Day Guide', href: '/visitation-day', style: 'btnYellow' },
              { label: '2027 Term Calendar', href: '/calendar', style: 'btnDark', outline: true },
              { label: 'Contact Us', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  parents: page({
    title: 'Parents &amp; Community',
    banner: {
      title: 'Parents &amp; Community',
      desc: 'Your central hub for 2027 parent circulars, school and Tahfeedh uniforms, Visitation Day guidance, the planned Parent Portal, and home–school collaboration.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        h(2, 'Everything Current Families Need in One Place', true) +
          p('Education succeeds when home and school walk together in transparency and trust. Jump directly to any parent guide below:', true) +
          spacer(15) +
          quickMenu(PARENTS_QUICK_LINKS, 'Quick Menu')
      ),
      area(
        'gray-light',
        sidebar(
          h(3, 'Parents &amp; Community') +
            p('Clear circulars, structured fee schedules, and direct communication with our Nsaggu Campus administration.') +
            p('<strong>Principal&rsquo;s Monitored WhatsApp:</strong><br>' + WA_TEXT + '<br><strong>Office Hours:</strong><br>Mon &ndash; Fri, 8:00 AM &ndash; 5:00 PM') +
            button('Message on WhatsApp', WA_HREF, { align: 'Left', target: '_blank' }),
          scrollCards([
            {
              title: 'Circulars &amp; Notices',
              html: 'Read verified summaries of the Term 1 2027 Parent Circular, Tahfeedh Circular, Daily Programme, and Requirements Sheet. <a href="/circulars">View circulars</a>.',
              img: IMG.notebooks,
            },
            {
              title: 'Uniform Guide',
              html: 'Primary green &amp; orange uniforms (Day UGX 190,000 / Boarding UGX 240,000) and Tahfeedh orange attire. <a href="/uniforms">Check uniforms</a>.',
              img: IMG.courtyard,
            },
            {
              title: 'Visitation Day',
              html: 'Guidelines for Saturday, 27 March 2027 Visitation &amp; Careers Day, gate arrival, and food safety rules. <a href="/visitation-day">Plan your visit</a>.',
              img: IMG.facade,
            },
            {
              title: 'Parent Portal',
              html: 'Status update on our upcoming digital SIS portal, interim WhatsApp support, and planned family features. <a href="/parent-portal">Open portal guide</a>.',
              img: IMG.classroom,
            },
            {
              title: 'Parent&ndash;Teacher Partnership',
              html: 'How our &ldquo;Parent Teachers&rdquo; collaborate with guardians on study habits, Adab, and child welfare. <a href="/parent-teacher-partnership">Read partnership guide</a>.',
              img: IMG.hands,
            },
          ]) +
            spacer(20) +
            h(3, 'Open communication and shared Adab strengthen every learner&rsquo;s journey.', true)
        )
      ),
      area(
        'gray-dark',
        h(2, 'Term 1 2027 Milestones for Families', true) +
          spacer(20) +
          fourCol([
            h(4, '11 Jan 2027') + p('Admissions interviews open Monday to Friday, 8:00 AM &ndash; 5:00 PM at Nsaggu Campus.'),
            h(4, '30&ndash;31 Jan / 1 Feb') + p('Boarding scholars report 30 &ndash; 31 January 2027; Day scholars report Monday, 1 February 2027.'),
            h(4, '27 Mar 2027') + p('Visitation &amp; Careers Day &mdash; family book review and learner career mentorship on campus.'),
            h(4, '30 Apr 2027') + p('End of Term 1 2027 &mdash; term closing and official holiday circular distribution.'),
          ])
      ),
      area(
        'white',
        h(2, 'Direct Office Desk &amp; Fee Payment Notices', true) +
          spacer(15) +
          twoCol(
            callout(
              '<h4>Reaching the School Office</h4><p><strong>Location:</strong> Nsaggu, Nakawuka Road, Wakiso District (P.O. Box 34008, Kampala (U)).</p><p><strong>Primary Contact:</strong> Monitored Principal WhatsApp <a href="' +
                WA_HREF +
                '" target="_blank" rel="noopener noreferrer">' +
                WA_TEXT +
                '</a>.</p><p>' +
                tag('OQ-01', 'tbc', 'Secondary / Bursar phone TBC') +
                ' ' +
                tag('OQ-02', 'tbc', 'Official domain &amp; formal email TBC') +
                '</p>',
              'mint'
            ),
            callout(
              '<h4>Fee Slips &amp; Payment Channels</h4><p>Review full brochure fee tiers on <a href="/school-fees">School Fees</a> and the optional UGX 210,000 &ndash; 568,000 package on <a href="/requirements-and-buy-out">Requirements &amp; Buy-Out</a>.</p><p>' +
                tag('OQ-06', 'tbc', 'Official SchoolPay code &amp; bank details TBC') +
                ' Confirm payment receipts directly with the School Bursar.</p>',
              'gold'
            )
          )
      ),
      area(
        'gray-light',
        h(3, 'Important Reminders for Every Term', true) +
          list([
            '<strong>Zero External Snacks Policy:</strong> Outside snacks and drinks are strictly forbidden on campus to safeguard learners from food contamination.',
            '<strong>P.6 &amp; P.7 Strictly Boarding:</strong> Candidate classes reside on campus to complete evening preps for IPLE and UNEB PLE.',
            '<strong>Orphans Bursary Support:</strong> Eligible guardians may apply with valid NIRA death/birth certificates and passport photographs via <a href="/orphans-bursary">Orphans Bursary</a>.',
          ], '_list-checkmark')
      ),
      area(
        'white',
        h(2, 'Need Help From Our Team Today?', true) +
          p('Explore official circulars, submit an admissions inquiry, or contact the Principal&rsquo;s office on WhatsApp.', true) +
          buttons(
            [
              { label: 'Read Parent Circulars', href: '/circulars', style: 'btnYellow' },
              { label: 'Apply Online', href: '/apply', style: 'btnDark', outline: true },
              { label: 'Contact Us', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  circulars: page({
    title: 'Circulars &amp; Notices',
    banner: {
      title: 'Circulars &amp; Notices',
      desc: 'Official termly documents issued by the school office — covering Term 1 2027 dates, Full-Time Tahfeedh, our Daily Programme, and Scholastic Requirements.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Issued by the Office') +
            p('All official circulars are prepared and signed by Jiddah Islamic Schools&rsquo; administration at Nsaggu Campus.') +
            p('Families receive printed copies at term closing and reporting, or can request a copy through the Principal&rsquo;s office.') +
            button('Request via WhatsApp', WA_HREF, { align: 'Left', target: '_blank' }),
          callout(
            '<h4>Official Circulars Issued by the School Office</h4><p>Official circulars, fee statements, and signed requirement checklists are issued directly by the school office at Nsaggu Campus (in person and via monitored Principal WhatsApp <a href="' +
              WA_HREF +
              '" target="_blank" rel="noopener noreferrer">' +
              WA_TEXT +
              '</a>). No placeholder or external PDF links are hosted on this website while final signed copies are prepared for release. ' +
              tag('OQ-04', 'bursar', 'Bursar-signed circular uploads pending confirmation') +
              '</p>',
            'gold'
          ) +
            h(3, 'Transparency in Every Termly Notice') +
            p('True to our core value of <strong>Transparency</strong>, circulars spell out reporting days, Ramadhan care, Uniforms, Visitation &amp; Careers Day, and exact scholastic expectations upfront so families plan calmly without last-minute surprises.')
        )
      ),
      area(
        'gray-light',
        h(2, 'Official Circular Topics on Record', true) +
          p('Below are the four verified school documents that anchor this website&rsquo;s dates, fees, schedules, and requirements:', true) +
          spacer(15) +
          twoCol(
            callout(
              '<h4>1. End of Year / Term 1 2027 Parent Circular</h4>' +
                '<p>Covers Admissions interviews (11 Jan 2027), Boarding reporting (30&ndash;31 Jan), Day reporting (1 Feb), Ramadhan (expected 8 Feb, UGX 50,000 ' +
                tag('OQ-04', 'bursar') +
                '), Eid (10 Mar), Visitation &amp; Careers Day (27 Mar), Term Close (30 Apr), P.6&ndash;P.7 mandatory boarding, 2027 CAPE, 5 kg rice, zero-external-snacks rule, and Orphans Bursary.</p>' +
                '<p><a href="/calendar">View Term 1 2027 Dates &rarr;</a></p>',
              'mint'
            ) +
              callout(
                '<h4>3. Daily School Programme (P.1 &ndash; P.7)</h4>' +
                  '<p>Publishes the complete 23-slot boarding and daily routine from 04:00 AM wake-up through Subhi, Yasarnah/Qur&rsquo;an, NCDC lessons, Dhuhr, lunch, CAPE, Asr, supper, Maghrib, Isha, candidate/non-candidate preps, and 10:00 PM rest, plus the four dormitory safety rules.</p>' +
                  '<p><a href="/daily-programme">View Complete 23-Slot Timetable &rarr;</a></p>',
                'mint'
              ),
            callout(
              '<h4>2. Proposed Full-Time Tahfeedh Circular (2027)</h4>' +
                '<p>Details full-time residential Qur&rsquo;an memorization, the six classical texts, age criteria (girls &lt;18, boys &lt;15), required Imam/Sheikh/Kadhi/Mufti &amp; LC1 recommendations, NIRA documents, orange uniform dress code, and fees (UGX 750,000/term; UGX 1,476,600 New Comer ' +
                tag('OQ-04', 'bursar') +
                ').</p>' +
                '<p><a href="/tahfeedh-admissions-and-fees">View Tahfeedh Admissions &amp; Fees &rarr;</a></p>',
              'mint'
            ) +
              callout(
                '<h4>4. Scholastic &amp; Personal Requirements Sheet</h4>' +
                  '<p>Itemizes termly Day and Boarding provisions (ream of paper, 5 kg rice boarding, sugar, White Star soap, Omo, toilet paper, brooms, exercise books, Holiday Package UGX 10,000), personal boarding bedding/uniform items, transport zones, and the optional UGX 210,000 &ndash; 568,000 cash buy-out.</p>' +
                  '<p><a href="/requirements-and-buy-out">View Requirements &amp; Buy-Out &rarr;</a></p>',
                'mint'
              )
          )
      ),
      area(
        'white',
        h(3, 'Summary of Official Circular Topics &amp; Reference Pages', true) +
          table(
            ['Circular / Document', 'Primary Scope', 'Key Verified Figures / Dates', 'Related Page'],
            [
              ['Term 1 2027 General Parent Circular', 'Term dates, boarding &amp; safety policy, CAPE', '11 Jan interviews; 30&ndash;31 Jan / 1 Feb report; 27 Mar Careers Day; 30 Apr close', '<a href="/calendar">Term Calendar</a>'],
              ['Proposed Tahfeedh Circular (2027)', 'Full-time residential Hifdh entry &amp; texts', 'Girls &lt;18, Boys &lt;15; 6 classical texts; orange attire; 750k / 1,476,600 ' + tag('OQ-04', 'bursar'), '<a href="/tahfeedh">Tahfeedh</a>'],
              ['Daily School Programme', 'Full P.1&ndash;P.7 schedule &amp; dormitory rules', '23 daily slots (04:00 AM &ndash; 10:00 PM) + 4 supervision rules', '<a href="/daily-programme">Daily Programme</a>'],
              ['Requirements &amp; Brochure Schedule', 'Termly scholastic &amp; personal items, transport', '5 kg rice; Day/Boarding kit; Buy-out UGX 210,000 &ndash; 568,000', '<a href="/requirements-and-buy-out">Requirements &amp; Buy-Out</a>'],
            ],
            'Verified School Circulars &amp; Where to View Each Topic'
          )
      ),
      area(
        'gray-dark',
        h(2, 'Upcoming Circulars &amp; Termly Updates', true) +
          p(tag('OQ-07') + ' ' + tag('OQ-15') + ' Once Terms 2 and 3 2027 calendars, PLE/IPLE celebration bulletins, and official Bursar-approved notices are issued by the school office, summaries will be added here promptly.', true) +
          spacer(15) +
          list([
            '<strong>Terms 2 &amp; 3 2027 Circulars:</strong> To be issued upon end-of-term closing (' + tag('OQ-07') + ').',
            '<strong>Campus News &amp; Event Bulletins:</strong> Published alongside circular highlights on <a href="/news">News</a> (' + tag('OQ-15') + ').',
            '<strong>Direct Family Inquiries:</strong> Contact Principal WhatsApp (' + WA_TEXT + ') anytime during office hours for clarification on any circular item.',
          ])
      ),
      area('gray-light', quickMenu(PARENTS_QUICK_LINKS, 'Parents Menu'), 'Small'),
      area(
        'white',
        h(2, 'Need a Printed or WhatsApp Copy of a Circular?', true) +
          p('Visit our office at Nsaggu Campus or message the Principal&rsquo;s WhatsApp desk directly.', true) +
          buttons(
            [
              { label: 'WhatsApp Principal', href: WA_HREF, style: 'btnYellow', target: '_blank' },
              { label: 'School Fees Guide', href: '/school-fees', style: 'btnDark', outline: true },
              { label: 'Contact Us', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  uniforms: page({
    title: 'Uniform Guide',
    banner: {
      title: 'Uniform Guide',
      desc: 'Modest, dignified uniforms in Jiddah’s forest-green and uniform-orange colours for Nursery and Primary, plus orange attire for Full-Time Tahfeedh.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Green &amp; Orange Identity') +
            p('Our school uniform expresses Islamic modesty, smart discipline, and proud unity across Nsaggu Campus.') +
            p('<strong>Verified Packages:</strong><br>Day: UGX 190,000<br>Boarding: UGX 240,000<br>' + tag('OQ-04', 'bursar')) +
            button('Check 2027 Fees', '/school-fees', { align: 'Left' }),
          h(3, 'Nursery &amp; Primary Dress Code') +
            p('Primary scholars wear Jiddah Islamic Schools&rsquo; distinctive <strong>orange</strong> tops and modest hijabs paired with deep <strong>forest-green</strong> skirts or trousers. Boarding scholars exit dormitories every morning at <strong>04:30 AM</strong> dressed neatly in full school uniform.') +
            callout(
              '<h4>Verified Uniform Fee Packages</h4><ul><li><strong>Day Scholar Uniform Package:</strong> UGX 190,000 (' +
                tag('OQ-04', 'bursar') +
                ' ' +
                tag('OQ-11', 'bursar') +
                ').</li><li><strong>Boarding Scholar Uniform Package:</strong> UGX 240,000 (' +
                tag('OQ-04', 'bursar') +
                ' ' +
                tag('OQ-11', 'bursar') +
                ').</li><li><strong>Full-Time Tahfeedh Uniform:</strong> Dedicated orange kanzus (boys) and orange dresses with modest jilbabs (girls), included inside the itemized New Comer package (' +
                tag('OQ-04', 'bursar') +
                ').</li></ul>',
              'mint'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'Uniform Colours &amp; Fee Summary', true) +
          spacer(15) +
          table(
            ['Section / Residency', 'Verified Uniform Colours &amp; Dress Code', 'Verified Package Amount'],
            [
              ['Day Scholars (Nursery &ndash; P.5)', 'Forest green &amp; orange school uniform (orange top / hijab with deep forest-green skirt or trousers)', 'UGX 190,000 ' + tag('OQ-04', 'bursar')],
              ['Boarding Scholars (Nursery &ndash; P.7)', 'Forest green &amp; orange school uniform plus boarding rotation readiness', 'UGX 240,000 ' + tag('OQ-04', 'bursar')],
              ['Full-Time Boarding Tahfeedh', 'Dedicated orange kanzus (boys) and orange dresses with modest jilbabs (girls)', 'Included in New Comer package (UGX 1,476,600 ' + tag('OQ-04', 'bursar') + ')'],
            ],
            'School &amp; Tahfeedh Uniform Guide'
          )
      ),
      area(
        'white',
        split(
          IMG.courtyard,
          'Wide rear view of learners in orange and forest-green uniforms facing the Jiddah Islamic Primary classroom block',
          h(3, 'Primary Green &amp; Orange vs. Tahfeedh Orange') +
            p(tag('OQ-11', 'bursar', 'Uniform piece breakdown &amp; captions to confirm')) +
            p('As seen in our wide 2026 campus courtyard photograph, Primary learners wear neat uniform orange tops alongside deep forest-green bottoms so children remain smart, comfortable, and easy to identify across campus.') +
            p('In our <strong>Full-Time Residential Tahfeedh</strong> track, scholars wear dedicated <strong>orange</strong> kanzus (boys) and <strong>orange</strong> dresses with full modest jilbabs (girls), reflecting their focused residential Hifdh community.'),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-dark',
        h(2, 'Additional Boarding Footwear &amp; Prayer Wear', true) +
          p('Alongside the school uniform package obtained through the school, Boarding learners bring the following verified personal garments and footwear:', true) +
          spacer(15) +
          twoCol(
            h(4, 'Verified Personal Attire Checklist') +
              list([
                '2 black kanzus (boys) or 2 black sharias (girls)',
                '2 pairs of black shoes, 1 pair of canvas shoes, and 1 pair of sandals (Crocs)',
                '3 vests, undergarments, and 2 pairs of handkerchiefs',
                'Night wear and 2 medium shoe polishes with 2 shoe brushes',
              ], '_list-checkmark'),
            h(4, 'Uniform Standards &amp; Labelling') +
              p(tag('OQ-19')) +
              list([
                'Label every uniform piece, kanzu, sharia, shoe, and sweater clearly with the learner&rsquo;s name before reporting.',
                'Ensure skirts, trousers, jilbabs, and hijabs remain neat, clean, and in modest repair throughout the term.',
                'Confirm exact uniform sizing and issuance times directly with the School Bursar on reporting weekend.',
              ])
          )
      ),
      area(
        'gray-light',
        h(3, 'Uniform Questions Answered', true) +
          accordion([
            {
              title: 'How many pieces are included in the UGX 190,000 Day and UGX 240,000 Boarding packages?',
              html: '<p>' + tag('OQ-11', 'bursar', 'Itemized piece counts per package — Bursar to confirm') + ' Uniforms are issued directly through the school office to guarantee exact forest-green and orange fabric consistency. The Bursar confirms exact item counts upon admission.</p>',
            },
            {
              title: 'Are Nursery uniforms different from Primary uniforms?',
              html: '<p>' + tag('OQ-11') + ' Sample guidance: Both Nursery and Primary reflect Jiddah&rsquo;s green and orange colours, while exact Nursery cut variations and sweater details are confirmed at the Bursar&rsquo;s desk during interviews.</p>',
            },
            {
              title: 'When are uniforms collected for new 2027 learners?',
              html: '<p>Uniform fitting and issuance take place during the Admissions Interview window (opening 11 January 2027) and ahead of Boarding (30 &ndash; 31 January) and Day (1 February) reporting.</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'Ready for Admission &amp; Uniform Fitting?', true) +
          p('Calculate total term costs or book your child&rsquo;s admissions interview at Nsaggu Campus.', true) +
          buttons(
            [
              { label: '2027 School Fees', href: '/school-fees', style: 'btnYellow' },
              { label: 'Requirements &amp; Buy-Out', href: '/requirements-and-buy-out', style: 'btnDark', outline: true },
              { label: 'Apply Online', href: '/apply', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'visitation-day': page({
    title: 'Visitation Day',
    banner: {
      title: 'Visitation Day',
      desc: 'Term 1 2027 Visitation &amp; Careers Day falls on Saturday, 27 March 2027 — bringing families, teachers, and learners together safely on Nsaggu Campus.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, 'Mark Your Calendar') +
            p('<strong>Term 1 2027 Date:</strong><br>Saturday, 27 March 2027<br><em>(Visitation &amp; Careers Day)</em>') +
            p('<strong>Confirm Gate Hours:</strong><br>Principal WhatsApp ' + WA_TEXT) +
            button('Check Full Calendar', '/calendar', { align: 'Left' }),
          h(3, 'A Joyful, Orderly Day for Boarding Families') +
            p('Visitation Day is one of the warmest Saturdays of every term&mdash;a chance for parents and guardians to greet their children, speak directly with class teachers and matrons, inspect exercise books, and take part in Careers Day mentorship.') +
            callout(
              '<h4>Strict Campus Food Safety Rule on Visitation Day</h4><p><strong>No outside snacks, home-cooked meals, sodas, or packed drinks are allowed onto campus.</strong> This verified safety policy protects every boarding child against food contamination and poisoning risks. Thank you for honouring it wholeheartedly.</p>',
              'forest'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'What You May Bring vs. What Is Prohibited', true) +
          spacer(15) +
          twoCol(
            callout(
              '<h4>Permitted Personal Replacements</h4><p>' +
                tag('OQ-19') +
                ' Sample guidance aligned with the boarding requirements list:</p><ul><li>Replacement toiletries (bathing soap, toothpaste, Vaseline, sanitary towels, toilet paper)</li><li>Replacement stationery (exercise books, pens, pencils)</li><li>Clean extra uniform pieces, kanzus/sharias, or footwear approved on the checklist</li></ul>',
              'mint'
            ),
            callout(
              '<h4>Strictly Prohibited on Campus</h4><p><strong>Verified School Circular Directive:</strong></p><ul><li>All external snacks, biscuits, sweets, pastries, and street foods</li><li>Outside home-cooked or restaurant meals</li><li>External juices, sodas, and bottled/packed drinks</li><li>Unapproved electronic gadgets or toys (' +
                tag('OQ-19') +
                ')</li></ul>',
              'gold'
            )
          )
      ),
      area(
        'white',
        split(
          IMG.facade,
          'Wide rear view of Jiddah Islamic Schools main building facade at Nsaggu Campus',
          h(3, 'How Visitation &amp; Careers Day Runs') +
            p(tag('OQ-17') + ' ' + tag('OQ-19')) +
            p('Sample schedule flow awaiting final circular timing notice:') +
            list([
              '<strong>Arrival &amp; Sign-In:</strong> Families check in politely at the Nsaggu gate before proceeding to designated family seating areas.',
              '<strong>Academic &amp; Qur&rsquo;an Review:</strong> Meet subject teachers, Theology instructors, and matrons to discuss exercise books, Hifdh progress, and Adab.',
              '<strong>Careers Day Mentorship:</strong> Join learner presentations and career talks celebrating purposeful professions.',
              '<strong>Congregational Prayer Pauses:</strong> Campus activities pause respectfully for Dhuhr (01:00 PM) and Asr (04:40 PM) prayers in the mosque.',
            ]),
          { imageFirst: true, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-dark',
        h(2, 'Directions &amp; Future Visitation Dates', true) +
          spacer(15) +
          twoCol(
            h(4, 'Reaching Nsaggu Campus') +
              p('Nsaggu, Nakawuka Road, Wakiso District (off Kampala &ndash; Masaka Road).') +
              list([
                'Natete &rarr; Kinawa &rarr; Kasenge &rarr; Nkungutale &rarr; Nsaggu &rarr; turn toward Munkabira',
                tag('OQ-03', 'tbc', 'Exact Google Maps gate pin to confirm'),
              ]),
            h(4, 'Upcoming 2027 Visitation Calendar') +
              list([
                '<strong>Term 1 2027:</strong> Saturday, 27 March 2027 (Verified &mdash; Visitation &amp; Careers Day)',
                '<strong>Term 2 2027:</strong> ' + tag('OQ-07', 'tbc', 'Term 2 visitation date TBC'),
                '<strong>Term 3 2027:</strong> ' + tag('OQ-07', 'tbc', 'Term 3 visitation date TBC'),
              ])
          )
      ),
      area(
        'gray-light',
        h(3, 'Visitation Day Questions', true) +
          accordion([
            {
              title: 'What time do gates open and close on Visitation Day?',
              html: '<p>' + tag('OQ-19') + ' Exact visiting gate hours for Saturday, 27 March 2027 are confirmed via the pre-visitation notice and Principal WhatsApp (<a href="' + WA_HREF + '" target="_blank" rel="noopener noreferrer">' + WA_TEXT + '</a>).</p>',
            },
            {
              title: 'Why can families not share home-cooked lunch on Visitation Day?',
              html: '<p><strong>Verified Policy:</strong> Prohibiting outside food and drinks eliminates contamination and food-poisoning risks across our entire boarding community, keeping every child safe.</p>',
            },
            {
              title: 'Can Day scholar families also attend on 27 March 2027?',
              html: '<p>' + tag('OQ-17') + ' Yes &mdash; because 27 March 2027 combines Parent Visitation with Careers Day, Day scholar parents are encouraged to join teacher check-ins and career sessions as well.</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'Planning to Visit on 27 March 2027?', true) +
          p('Confirm visiting hours with the Principal&rsquo;s desk or review directions to Nsaggu Campus.', true) +
          buttons(
            [
              { label: 'Careers Day Details', href: '/holidays-and-careers-day', style: 'btnYellow' },
              { label: 'Find Us &amp; Directions', href: '/find-us', style: 'btnDark', outline: true },
              { label: 'WhatsApp Principal', href: WA_HREF, style: 'btnYellow', outline: true, target: '_blank' },
            ],
            'Center'
          )
      ),
    ],
  }),

  'parent-portal': page({
    title: 'Parent Portal',
    banner: {
      title: 'Parent Portal',
      desc: 'Honest status of Jiddah’s upcoming digital Parent Portal — with immediate interim family support via the Principal’s monitored WhatsApp (+256 745 527 821).',
      img: BANNER.parents,
    },
    parts: [
      area('white', quickMenu(PARENTS_QUICK_LINKS, 'Quick Menu'), 'Small'),
      area(
        'gray-light',
        h(2, 'Jiddah Parent Portal (To Be Set Up)', true) +
          spacer(20) +
          sidebar(
            h(3, 'Interim Parent Support') +
              p('Our digital Parent Portal is not yet live. While our online system is set up, all family requests are handled directly by the school office.') +
              button('Message on WhatsApp', WA_HREF, { align: 'Left', target: '_blank' }),
            callout(
              '<h4>Honest Portal Status Notice</h4><p>Jiddah Islamic Schools&rsquo; digital Parent Portal and School Information System (SIS) are <strong>to be set up</strong> once our official domain and administrative system are provisioned. There is no portal username or login needed right now.</p><p><strong>Interim Channel Active Today:</strong> Parents receive immediate help with fee statements, admissions updates, boarding check-ins, and circular requests directly through the Principal&rsquo;s monitored WhatsApp at <a href="' +
                WA_HREF +
                '" target="_blank" rel="noopener noreferrer"><strong>' +
                WA_TEXT +
                '</strong></a> or in person at Nsaggu Campus (Mon &ndash; Fri, 8:00 AM &ndash; 5:00 PM).</p><p>' +
                tag('OQ-13', 'tbc', 'Digital Parent Portal URL, domain email &amp; SIS — to be set up') +
                '</p>',
              'gold'
            ) +
              p('Printed termly report cards, fee slips, and signed circulars remain our official records and continue to be issued directly by the Headteacher&rsquo;s and Bursar&rsquo;s offices.')
          )
      ),
      area(
        'gray-dark',
        sidebar(
          h(3, 'What the Portal Will Offer') +
            p(tag('OQ-13', 'sample', 'Sample — planned portal features to confirm')) +
            p('Once Jiddah&rsquo;s official domain (' + tag('OQ-02', 'tbc', 'Domain TBC') + ') and SIS launch, the portal is planned to offer families clear mobile-friendly access to school records.'),
          twoCol(
            h(4, 'Academic &amp; Attendance Views') +
              list([
                'Termly academic &amp; Theology report summaries for Nursery, Lower Primary, and Upper Primary',
                'P.6 IPLE and P.7 UNEB PLE candidate mock and revision updates',
                'Full-Time Tahfeedh Qur&rsquo;an memorization &amp; Muraja&rsquo;ah milestones',
                'Attendance tracking and boarding check-in records',
              ]),
            h(4, 'Fees, Circulars &amp; Direct Office Sync') +
              list([
                'Up-to-date termly tuition, uniform, and buy-out fee balances (' + tag('OQ-06', 'tbc', 'SchoolPay / bank reconciliation TBC') + ')',
                'Digital copies of termly parent circulars and requirement checklists',
                'Parent contact-detail updates without waiting for reporting weekend',
                'Direct relay to official domain inboxes (' + tag('OQ-02', 'tbc', 'Formal domain email TBC') + ')',
              ])
          )
        )
      ),
      area(
        'white',
        h(2, 'How Families Access Information Today', true) +
          spacer(15) +
          threeCol([
            callout(
              '<h4>1. Principal&rsquo;s WhatsApp Desk</h4><p>Message <a href="' + WA_HREF + '" target="_blank" rel="noopener noreferrer"><strong>' + WA_TEXT + '</strong></a> for quick answers on reporting dates, boarding welfare, fee slips, or interview bookings.</p>',
              'mint'
            ),
            callout(
              '<h4>2. Nsaggu Campus Office</h4><p>Visit the Headteacher&rsquo;s and Bursar&rsquo;s office Monday to Friday, 8:00 AM &ndash; 5:00 PM for printed circulars, Bursar receipts, and face-to-face meetings.</p>',
              'mint'
            ),
            callout(
              '<h4>3. Online Pre-Registration</h4><p>New families can submit child details on <a href="/apply">Apply Online</a> or send an inquiry via <a href="/contact-us">Contact Us</a>, routed straight to WhatsApp (' + tag('OQ-13') + ').</p>',
              'mint'
            ),
          ])
      ),
      area(
        'gray-light',
        h(3, 'Parent Portal FAQs', true) +
          accordion([
            {
              title: 'Do parents have a login or password for a portal today?',
              html: '<p><strong>No.</strong> The Parent Portal is still to be set up. Do not enter passwords on any unofficial third-party site; use official school circulars and Principal WhatsApp (' + WA_TEXT + ') until the school announces portal launch (' + tag('OQ-13') + ').</p>',
            },
            {
              title: 'How do I check my child&rsquo;s 2027 fees or SchoolPay details right now?',
              html: '<p>Visit our <a href="/school-fees">School Fees</a> page for brochure tuition tiers (' + tag('OQ-05', 'bursar') + ') and contact the School Bursar or Principal WhatsApp for your child&rsquo;s exact termly slip (' + tag('OQ-06', 'tbc', 'SchoolPay code TBC') + ').</p>',
            },
            {
              title: 'Will the future portal work cleanly on mobile phones in Uganda?',
              html: '<p>' + tag('OQ-13') + ' Sample design goal: Yes &mdash; any future portal and website forms are planned to stay lightweight and easy to use on Android smartphones.</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'Connect With Jiddah Administration Today', true) +
          p('Use our interim WhatsApp desk or visit our Nsaggu Campus office whenever your family needs support.', true) +
          buttons(
            [
              { label: 'WhatsApp Principal', href: WA_HREF, style: 'btnYellow', target: '_blank' },
              { label: 'Read Circulars', href: '/circulars', style: 'btnDark', outline: true },
              { label: 'Contact Us', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),

  'parent-teacher-partnership': page({
    title: 'Parent&ndash;Teacher Partnership',
    banner: {
      title: 'Parent&ndash;Teacher Partnership',
      desc: 'Rooted in Jiddah’s “Parent Teachers” ethos — uniting homes and classrooms in Taqwa, daily Adab, academic diligence, and transparent care.',
      img: BANNER.parents,
    },
    parts: [
      area(
        'white',
        sidebar(
          h(3, '&ldquo;Parent Teachers&rdquo; Ethos') +
            p('In Jiddah&rsquo;s official circulars, staff are called <strong>&ldquo;Parent Teachers&rdquo;</strong>&mdash;educators who guide children with both classroom rigour and genuine parental care.') +
            p('<span lang="ar" dir="rtl" class="jbArabic">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>') +
            button('Meet School Leadership', '/staff-directory', { align: 'Left' }),
          h(3, 'Walking Together for This Life and the Hereafter') +
            p('A primary school child flourishes fastest when teachers and parents reinforce the same values. Guided by our five brochure Core Values&mdash;<strong>God Fearing, Quality Education, Academic Excellence, Transparency, and Self-Reliance</strong>&mdash;we treat parents as true partners in every child&rsquo;s spiritual, social, and academic growth.') +
            callout(
              '<h4>Verified Touchpoints Across Every Term</h4><ul><li><strong>Reporting Weekends:</strong> Boarding check-in (30&ndash;31 Jan 2027) and Day opening (1 Feb 2027) allow brief parent-teacher handovers.</li><li><strong>Visitation &amp; Careers Day (Saturday, 27 March 2027):</strong> Dedicated on-campus conversations reviewing exercise books and career goals.</li><li><strong>End of Term 1 (Friday, 30 April 2027):</strong> Holiday circular and termly progress update issued cleanly.</li><li><strong>Monitored Principal WhatsApp (' +
                WA_TEXT +
                '):</strong> Direct link whenever urgent family questions arise.</li></ul>',
              'mint'
            )
        )
      ),
      area(
        'gray-light',
        h(2, 'How Parents &amp; Teachers Collaborate', true) +
          p(tag('OQ-17') + ' ' + tag('OQ-19') + ' Sample partnership practices below await final review and approval by school administration:', true) +
          spacer(15) +
          threeCol([
            callout(
              '<h4>1. Academic &amp; Qur&rsquo;an Follow-Up</h4><p>' + tag('OQ-17') + '</p><p>Teachers share reading, numeracy, and Yasarnah/Qur&rsquo;an milestones so Day parents check daily homework quietly at home and Boarding parents reinforce holiday revision packages between terms.</p>',
              'mint'
            ),
            callout(
              '<h4>2. Consistent Adab &amp; Salah at Home</h4><p>' + tag('OQ-17') + '</p><p>What begins in 04:50 AM Aqeedah &amp; Adab lessons continues at home: greeting elders politely, keeping tidy uniforms and prayer clothes, and guarding daily prayer times during school holidays.</p>',
              'mint'
            ),
            callout(
              '<h4>3. Proactive Welfare &amp; Health Sharing</h4><p>' + tag('OQ-19') + '</p><p>Guardians inform teachers and matrons early about allergies, medical histories, travel changes, or family transitions so staff respond gently and accurately.</p>',
              'mint'
            ),
          ])
      ),
      area(
        'white',
        split(
          IMG.hands,
          'Hands writing neatly in a study notebook representing home and school learning partnership (stock visual)',
          h(3, 'Constructive Conversations &amp; Regular Check-Ins') +
            p(tag('OQ-17')) +
            p('Whether a learner is taking first phonics steps in Nursery, adjusting to English-medium subjects in P.4, preparing for P.6 IPLE and P.7 UNEB PLE, or dedicating themselves to Full-Time Tahfeedh, early honest feedback helps every child thrive.') +
            list([
              'Reviewing exercise books neatly together on Visitation &amp; Careers Day (27 March 2027).',
              'Raising learning or welfare questions early during office hours (Mon &ndash; Fri, 8:00 AM &ndash; 5:00 PM) rather than waiting until exam week.',
              'Celebrating steady effort, truthfulness, and self-reliance alongside academic marks.',
            ]),
          { imageFirst: false, bg: 'white' }
        ),
        'Small'
      ),
      area(
        'gray-dark',
        h(2, 'Shared Commitments &amp; Parent Conduct Standards', true) +
          p(tag('OQ-19') + ' Sample home&ndash;school expectations reflecting our verified circulars and safeguarding mission:', true) +
          spacer(15) +
          twoCol(
            h(4, 'What Families Can Expect From Jiddah') +
              list([
                'Calm, respectful &ldquo;Parent Teachers&rdquo; mentoring grounded in Islamic Adab and safeguarding.',
                'Transparent circulars, term calendars, and upfront fee/requirement checklists.',
                'Strict supervision across all daily transitions and clean campus nutrition.',
                'Prompt communication through official channels whenever a child needs support.',
              ], '_list-checkmark'),
            h(4, 'How Parents Strengthen the Partnership') +
              list([
                'Honour reporting dates (30&ndash;31 Jan / 1 Feb 2027) and timely fee clearance.',
                'Respect the verified zero-external-snacks policy on reporting and Visitation days.',
                'Model courtesy and constructive dialogue when communicating with teachers, matrons, and bursary staff (' + tag('OQ-19') + ').',
                'Attend Visitation &amp; Careers Day and monitor holiday study packages consistently.',
              ], '_list-checkmark')
          )
      ),
      area(
        'gray-light',
        h(3, 'Partnership &amp; Collaboration FAQs', true) +
          accordion([
            {
              title: 'How can I request a mid-term conversation with my child&rsquo;s teacher?',
              html: '<p>' + tag('OQ-17') + ' ' + tag('OQ-19') + ' Sample guidance: Send a brief message to the Principal&rsquo;s monitored WhatsApp (' + WA_TEXT + ') or visit the Nsaggu office Monday to Friday (8:00 AM &ndash; 5:00 PM) so administration can arrange a calm meeting outside class teaching hours.</p>',
            },
            {
              title: 'How do Day scholar parents stay aligned with the Theology programme?',
              html: '<p>' + tag('OQ-17') + ' Sample guidance: Encourage consistent evening listening to short Surahs and Yasarnah practice, keep a neat Qur&rsquo;an and prayer mat ready at home, and reinforce punctuality before morning classes begin.</p>',
            },
            {
              title: 'Can parents contribute as Careers Day mentors?',
              html: '<p>' + tag('OQ-17') + ' Yes! On Saturday, 27 March 2027 (Visitation &amp; Careers Day), guardians willing to share ethical professional guidance with Upper Primary learners are welcomed through the Headteacher&rsquo;s office.</p>',
            },
          ])
      ),
      area(
        'white',
        h(2, 'Partner With Us for Your Child&rsquo;s Growth', true) +
          p('Explore our school ethos, prepare for Visitation &amp; Careers Day, or reach our administration directly.', true) +
          buttons(
            [
              { label: 'Mission, Vision &amp; Values', href: '/mission-vision-values', style: 'btnYellow' },
              { label: 'Visitation Day Guide', href: '/visitation-day', style: 'btnDark', outline: true },
              { label: 'Contact Us', href: '/contact-us', style: 'btnYellow', outline: true },
            ],
            'Center'
          )
      ),
    ],
  }),
};
