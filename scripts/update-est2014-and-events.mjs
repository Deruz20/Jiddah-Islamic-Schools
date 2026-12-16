import fs from 'node:fs';
import path from 'node:path';

const dataPath = path.resolve('src/data/subpages.json');
const subpages = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// 1. Update verified founding year 2014 inside /about-jiddah
if (subpages['about-jiddah'] && Array.isArray(subpages['about-jiddah'].sections)) {
  subpages['about-jiddah'].sections = subpages['about-jiddah'].sections.map((sec) =>
    typeof sec === 'string'
      ? sec.replace(
          'Founded to unite strong Ugandan primary academics with authentic Islamic tarbiyah',
          'Founded in 2014 to unite strong Ugandan primary academics with authentic Islamic tarbiyah'
        )
      : sec
  );
}

// 2. Upgrade /community-events to the dramatic 5-card photo showcase + Everyday Giving & Volunteering pattern
subpages['community-events'] = {
  mode: 'rich-html',
  title: 'Community Events & Fundraising | Jiddah Islamic Schools',
  hasSubfooter: false,
  banner: {
    title: 'Community Events & Gatherings',
    description: 'Join parents, teachers, alumni, and well-wishers at Nsaggu Campus for our Est. 2014 Founders’ Anniversary, Visitation & Careers Day, Ramadhan Iftars, and Graduation celebrations.',
    background: '/images/alumni/parent-teacher-visit.webp',
  },
  sections: [
    `<div class="contentArea contentAreaLarge _bg-white content-style" style="padding: 62px 0 46px;">
      <div class="container">
        <div class="twoCol row">
          <div class="twoColLeft col-lg-3 _mb-20">
            <h2 style="font-size:clamp(24px,2.6vw,32px);margin-bottom:10px;">Our Events</h2>
            <p style="font-size:14.5px;color:#3D4B44;">Signature gatherings that unite our Nsaggu family across every term and sustain our mission since 2014.</p>
          </div>
          <div class="twoColRight col-lg-9">
            <div class="jbEventTileGrid">
              <a href="/renewal-fund#anniversary" class="jbEventTile">
                <img src="/images/about/about-banner.webp" alt="Est. 2014 Founders Anniversary and Heritage Day at Nsaggu Campus" />
                <div class="jbEventTileBody">
                  <span class="jbEventTileDate">Flagship 2027 Milestone</span>
                  <h4>Est. 2014 Founders’ Anniversary &amp; Heritage Day</h4>
                  <span class="jbEventTilePill">Explore &rarr;</span>
                </div>
              </a>
              <a href="/visitation-day" class="jbEventTile">
                <img src="/images/alumni/parent-teacher-visit.webp" alt="Termly Visitation Day and Careers Mentorship Summit" />
                <div class="jbEventTileBody">
                  <span class="jbEventTileDate">Saturday, 27 March 2027</span>
                  <h4>Visitation &amp; Careers Mentorship Day</h4>
                  <span class="jbEventTilePill">Explore &rarr;</span>
                </div>
              </a>
              <a href="/ramadhan-and-eid" class="jbEventTile">
                <img src="/images/student-life/halal-dining.webp" alt="Blessed Ramadhan Campus Iftar and Tarawih Nights" />
                <div class="jbEventTileBody">
                  <span class="jbEventTileDate">8 Feb – 10 Mar 2027</span>
                  <h4>Ramadhan Campus Iftar &amp; Eid Celebration</h4>
                  <span class="jbEventTilePill">Explore &rarr;</span>
                </div>
              </a>
              <a href="/cape-and-sports" class="jbEventTile">
                <img src="/images/about/card-sports.webp" alt="Four Houses Inter-House CAPE Sports Gala" />
                <div class="jbEventTileBody">
                  <span class="jbEventTileDate">Term 2 Highlight</span>
                  <h4>Four Houses Inter-House CAPE Sports Gala</h4>
                  <span class="jbEventTilePill">Explore &rarr;</span>
                </div>
              </a>
              <a href="/alumni" class="jbEventTile">
                <img src="/images/alumni/graduation-scholars.webp" alt="P.7 Graduation, Tahfeedh Khatm and Alumni Homecoming" />
                <div class="jbEventTileBody">
                  <span class="jbEventTileDate">Term 3 Celebration</span>
                  <h4>Graduation, Tahfeedh Khatm &amp; Homecoming</h4>
                  <span class="jbEventTilePill">Explore &rarr;</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>`,

    `<div class="contentArea contentAreaLarge _bg-white content-style" style="padding: 12px 0 36px;">
      <div class="container">
        <div class="twoCol row">
          <div class="twoColLeft col-lg-3 _mb-20">
            <h2 style="font-size:clamp(23px,2.4vw,30px);margin-bottom:8px;">Additional Ways to Support</h2>
          </div>
          <div class="twoColRight col-lg-9">
            <p style="margin-bottom:20px;">Beyond attending campus gatherings, there are meaningful everyday ways families, alumni, and businesses can partner in Jiddah&rsquo;s mission:</p>
            <div style="background:#FAF8F2;border:1px solid #E5DEC8;border-radius:6px;padding:30px 32px;">
              <h4 style="margin-bottom:8px;">Circle of 2014 Monthly Fellowship</h4>
              <p style="margin-bottom:20px;">Honour Jiddah&rsquo;s 2014 founding year with a steady monthly Sadaqah Jariyah gift of <strong>UGX 20,140/month</strong> (or <strong>$20.14/month</strong> for diaspora families). Every monthly commitment directly strengthens orphan bursaries, classroom upgrades, and young Huffadh. <a href="/donate?freq=monthly&amount=20140"><strong>Join Circle of 2014 &rarr;</strong></a></p>

              <h4 style="margin-bottom:8px;">Mushaf, Mutuun &amp; Scholastic In-Kind Waqf</h4>
              <p style="margin-bottom:20px;">Families, mosques, and alumni groups frequently donate cartons of standardized Madiinah Qur&rsquo;ans (UGX 10,000 each), 6-book classical Mutuun sets (UGX 50,000), library storybooks, or Ramadhan dates &amp; fruit directly to Nsaggu Campus — each formally receipted by our Main Office. <a href="/masjid-endowment"><strong>Explore Masjid &amp; Waqf Allocations &rarr;</strong></a></p>

              <h4 style="margin-bottom:8px;">Volunteering &amp; Careers Mentorship</h4>
              <p style="margin-bottom:14px;">Parents and alumni donate their most precious asset — their time and lived wisdom — by speaking on Careers Day, serving on Class Parent Committees, or helping coordinate our Est. 2014 Founders&rsquo; Anniversary Celebration. <a href="/parent-teacher-partnership"><strong>Sign Up to Volunteer &rarr;</strong></a></p>

              <p style="font-size:14px;color:#4D5C55;margin-bottom:0;">For event sponsorship or Waqf coordination, contact our Nsaggu Office on <strong>+256 705 399 893</strong> or <strong>+256 745 527 821</strong>.</p>
            </div>
          </div>
        </div>
      </div>
    </div>`,

    `<div class="contentArea contentAreaSmall _bg-white content-style jbQuickMenuBand">
      <div class="contentAreaWrap">
        <div class="container">
          <h2 class="jbNextHeading" style="text-align: center;">Where will you explore next?</h2>
          <div class="quickMenuHolder jbQuickMenuBar">
            <h5>Quick Menu</h5>
            <div class="qmHolder">
              <div class="mwPageBlock Menu"><div class="blockContents">
                <ul>
                  <li class="no-children"><a href="/renewal-fund"><span class="Title">Est. 2014 Renewal Fund</span></a></li>
                  <li class="no-children"><a href="/donate"><span class="Title">Donate / Ways to Give</span></a></li>
                  <li class="no-children"><a href="/orphans-bursary"><span class="Title">Orphans Bursary</span></a></li>
                  <li class="no-children"><a href="/masjid-endowment"><span class="Title">Masjid &amp; Waqf</span></a></li>
                  <li class="no-children"><a href="/visitation-day"><span class="Title">Visitation &amp; Careers Day</span></a></li>
                  <li class="no-children"><a href="/support"><span class="Title">Support Launchpad</span></a></li>
                </ul>
              </div></div>
            </div>
          </div>
        </div>
      </div>
    </div>`,
  ],
};

fs.writeFileSync(dataPath, JSON.stringify(subpages, null, 2));
console.log('Updated /about-jiddah (Founded in 2014) and rebuilt /community-events cleanly!');
