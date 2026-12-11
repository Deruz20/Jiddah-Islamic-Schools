// One-shot palette migration: Bishop Foley template colours -> Jiddah (forest green / orange / gold / teal).
import fs from 'node:fs';
const files = ['base', 'theme', 'support', 'calendar'].map((n) => `src/styles/${n}.css`);
const map = [
  [/#d59f0f/gi, 'var(--color-yellow)'],
  [/rgba\(\s*213\s*,\s*159\s*,\s*15\s*,/gi, 'rgba(196, 86, 27,'],
  [/#e3ba12/gi, '#E8803A'], [/#ffd568/gi, '#F4B07A'], [/#b8860b/gi, '#A8470F'], [/#fd7e14/gi, '#E8803A'],
  [/#653331/gi, '#14452B'], [/#7d4838/gi, '#1F5A3A'], [/#3e241c/gi, '#0A2418'], [/#bb6c54/gi, '#6FA886'],
  [/#f5eeed/gi, '#EDF4EF'], [/#fa9171/gi, '#8FC4A3'],
  [/#034c8c/gi, '#0F5F63'], [/#edf5fc/gi, '#E6F2F0'],
  [/#000000(?![0-9a-f])/gi, '#0A2418'], [/#000(?![0-9a-f])/gi, '#0A2418'],
  [/#181818/gi, '#0F2E20'], [/#343a40/gi, '#16402B'],
  [/rgba\(\s*0\s*,\s*0\s*,\s*0\s*,/gi, 'rgba(10, 36, 24,'],
  [/rgb\(\s*0 0 0 \//gi, 'rgb(10 36 24 /'],
  [/#43cfd6/gi, '#3DB8AD'], [/#00e5bf/gi, '#3DB8AD'],
  [/rgba\(\s*57\s*,\s*255\s*,\s*20\s*,/gi, 'rgba(47, 163, 154,'],
];
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8'); let n = 0;
  for (const [re, to] of map) s = s.replace(re, () => { n++; return to; });
  fs.writeFileSync(f, s); console.log(f, n, 'replacements');
}
