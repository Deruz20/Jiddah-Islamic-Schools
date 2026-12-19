import fs from 'node:fs';
import path from 'node:path';

const { chromium } = await import('/home/hassan-hatim/.npm-global/lib/node_modules/@playwright/cli/node_modules/playwright/index.mjs');

const outDir = path.resolve('public/docs');
fs.mkdirSync(outDir, { recursive: true });
const crestSvg = fs.readFileSync(path.resolve('public/brand/jiddah-crest.svg'), 'utf8');
const crestDataUri = 'data:image/svg+xml;base64,' + Buffer.from(crestSvg).toString('base64');

const css = `
  @page { size: A4; margin: 12mm 14mm 12mm 14mm; }
  * { box-sizing: border-box; }
  body { font-family: Georgia, "Times New Roman", serif; color: #15211B; margin: 0; font-size: 9.2pt; line-height: 1.42; }
  .hdr { display: flex; align-items: center; gap: 12px; border-bottom: 3px solid #0F2E20; padding-bottom: 8px; margin-bottom: 10px; }
  .hdr img { width: auto; height: 54px; object-fit: contain; flex-shrink: 0; }
  .hdr h1 { margin: 0; font-size: 14.5pt; color: #0F2E20; letter-spacing: 0.04em; text-transform: uppercase; }
  .hdr .sub { font-family: Arial, sans-serif; font-size: 8pt; color: #0B6E3B; font-weight: 700; letter-spacing: 0.09em; text-transform: uppercase; margin-top: 2px; }
  .badge { display: inline-block; background: #E57217; color: #fff; font-family: Arial, sans-serif; font-size: 7.5pt; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 3.5px 9px; border-radius: 3px; margin-bottom: 9px; }
  .dua { border: 1px solid #DFD7C2; border-left: 4px solid #E57217; background: #FAF8F2; border-radius: 5px; padding: 8px 13px; margin-bottom: 8px; page-break-inside: avoid; }
  .dua h3 { margin: 0 0 3px; font-family: Arial, sans-serif; font-size: 8.8pt; color: #0F2E20; text-transform: uppercase; letter-spacing: 0.06em; }
  .ar { font-family: "Amiri", "Traditional Arabic", serif; font-size: 14.5pt; direction: rtl; text-align: right; color: #0F2E20; line-height: 1.72; margin: 1px 0 4px; }
  .tr { font-family: Arial, sans-serif; font-size: 8.4pt; color: #0B6E3B; font-weight: 700; margin: 0 0 2px; }
  .en { font-family: Georgia, serif; font-style: italic; font-size: 8.8pt; color: #2B3932; margin: 0 0 2px; }
  .src { font-family: Arial, sans-serif; font-size: 7.3pt; color: #707D76; text-transform: uppercase; letter-spacing: 0.05em; }
  .ftr { margin-top: 10px; padding-top: 6px; border-top: 1px solid #C8D4CC; font-family: Arial, sans-serif; font-size: 7.6pt; color: #5B6761; display: flex; justify-content: space-between; }
`;

const duas = [
  ['1. Upon Waking Up (04:00 AM)', 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', 'Al-hamdu lillahil-ladhi ahyana ba‘da ma amatana wa ilayhin-nushur.', 'All praise is for Allah who gave us life after having taken it from us, and unto Him is the resurrection.', 'Sahih al-Bukhari (6312)'],
  ['2. Seeking Beneficial Knowledge (Before Class & Hifdh)', 'رَبِّ زِدْنِي عِلْمًا ۝ اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا', 'Rabbi zidni ‘ilma. Allahumma inni as’aluka ‘ilman nafi‘an, wa rizqan tayyiban, wa ‘amalan mutaqabbala.', 'My Lord, increase me in knowledge. O Allah, I ask You for beneficial knowledge, goodly provision, and deeds that are accepted.', 'Surah Ta-Ha (20:114) & Sunan Ibn Majah (925)'],
  ['3. Entering the Campus Masjid', 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ', 'Allahummaftah li abwaba rahmatik.', 'O Allah, open the gates of Your mercy for me.', 'Sahih Muslim (713)'],
  ['4. Before & After Campus Halal Meals', 'بِسْمِ اللَّهِ ۝ الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ', 'Bismillah. Al-hamdu lillahil-ladhi at‘amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.', 'In the Name of Allah. All praise is due to Allah who fed me this and provided it for me without any might or power from myself.', 'Sunan Abi Dawud (4023)'],
  ['5. Comprehensive Du‘a for This Life and the Hereafter (School Motto)', 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina ‘adhaban-nar.', 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.', 'Surah Al-Baqarah (2:201)'],
  ['6. Before Sleeping (10:00 PM Lights-Out)', 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', 'Bismika Allahumma amutu wa ahya.', 'In Your Name, O Allah, I die and I live.', 'Sahih al-Bukhari (6324)'],
];

const html = `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap" /><style>${css}</style></head><body>
  <div class="hdr">
    <img src="${crestDataUri}" alt="Jiddah Crest" />
    <div>
      <h1>Daily Adhkar &amp; Du&rsquo;as Pocket Booklet</h1>
      <div class="sub">Jiddah Islamic Nursery &amp; Primary School &middot; Nsaggu, Wakiso District</div>
    </div>
  </div>
  <span class="badge">Authentic Daily Supplications for Scholars &amp; Families</span>
  ${duas.map(([h, ar, tr, en, src]) => `<div class="dua"><h3>${h}</h3><div class="ar">${ar}</div><p class="tr">${tr}</p><p class="en">&ldquo;${en}&rdquo;</p><div class="src">${src}</div></div>`).join('')}
  <div class="ftr">
    <span>Jiddah Islamic Schools &middot; Daily Adhkar &amp; Du&rsquo;as Guide (2027)</span>
    <span>info@jiddahislamicschools.ac.ug &middot; Nsaggu, Wakiso District</span>
  </div>
</body></html>`;

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const target = path.join(outDir, 'Jiddah_Daily_Adhkar_and_Duas_Booklet_2027.pdf');
await page.pdf({ path: target, format: 'A4', printBackground: true });
console.log('Generated Jiddah_Daily_Adhkar_and_Duas_Booklet_2027.pdf (' + Math.round(fs.statSync(target).size / 1024) + ' KB)');
await browser.close();
