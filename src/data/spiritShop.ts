export type ShopCategory =
  | 'all'
  | 'daily'
  | 'sweater'
  | 'sports'
  | 'veils'
  | 'weekend'
  | 'tahfeedh';

export interface GarmentVariant {
  id: string;
  label: string;
  swatch?: string;
  frontImage: string;
  backImage?: string;
  sloganNote?: string;
}

export interface UniformProduct {
  id: string;
  name: string;
  category: Exclude<ShopCategory, 'all'>;
  audience: 'Girls' | 'Boys' | 'Girls & Boys';
  tag: string;
  pricePlaceholder: string; // Placeholder until Bursar locks individual piece prices
  sizesPlaceholder: string[];
  description: string;
  fabricNotes: string[];
  reservable: boolean;
  isConcept?: boolean;
  stageAccent: string; // Hex tint for Three.js stage rim spotlight
  variants: GarmentVariant[];
}

export const PLACEHOLDER_SIZES = [
  'Age 4–5 · XS (Placeholder)',
  'Age 6–7 · S (Placeholder)',
  'Age 8–10 · M (Placeholder)',
  'Age 11–13 · L (Placeholder)',
];

export const SHOP_CATEGORIES: Array<{ id: ShopCategory; label: string }> = [
  { id: 'all', label: 'All Pieces' },
  { id: 'daily', label: 'Daily Class' },
  { id: 'sweater', label: 'Sweater & Knit' },
  { id: 'sports', label: 'Four Houses Sports' },
  { id: 'veils', label: 'Veils, Caps & Socks' },
  { id: 'weekend', label: 'Weekend Boarding' },
  { id: 'tahfeedh', label: 'Tahfeedh Concept' },
];

export const UNIFORM_PRODUCTS: UniformProduct[] = [
  {
    id: 'daily-girls-dress',
    name: 'Girls’ Daily Class Dress',
    category: 'daily',
    audience: 'Girls',
    tag: 'Daily Class · Mon–Fri',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: PLACEHOLDER_SIZES,
    description:
      'Official Jiddah Monday–Friday girls’ dress featuring a vivid orange long-sleeved bodice with centered school crest transitioning into a modest dark forest-green box-pleated skirt.',
    fabricNotes: [
      'Full-length modest long sleeves',
      'Centered embroidered Jiddah shield crest',
      'Deep forest-green structured box-pleat skirt',
    ],
    reservable: true,
    stageAccent: '#E57217',
    variants: [
      { id: 'default', label: 'Orange & Forest Green', swatch: '#F95E1B', frontImage: '/images/spirit-shop/cutouts/daily-girls-dress.webp' },
    ],
  },
  {
    id: 'daily-girls-veil',
    name: 'Girls’ Daily Ruffled Veil',
    category: 'veils',
    audience: 'Girls',
    tag: 'Daily Class · Wearer-Removed Cutout',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: ['Nursery / Lower (Placeholder)', 'Upper Primary (Placeholder)'],
    description:
      'Signature two-tone Jiddah daily khimar: vivid orange hood crown flowing into a deep forest-green shoulder cape finished with a pleated orange bottom ruffle and crisp white embroidered crest.',
    fabricNotes: [
      'Two-tone vivid orange crown & forest-green cape',
      'Pleated orange lower ruffle trim',
      'Crisp white embroidered left-chest Jiddah crest',
    ],
    reservable: true,
    stageAccent: '#E57217',
    variants: [
      { id: 'default', label: 'Orange & Forest Green', swatch: '#086043', frontImage: '/images/spirit-shop/cutouts/daily-girls-veil.webp' },
    ],
  },
  {
    id: 'daily-boys-shirt',
    name: 'Boys’ Daily Class Shirt',
    category: 'daily',
    audience: 'Boys',
    tag: 'Daily Class · Mon–Fri',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: PLACEHOLDER_SIZES,
    description:
      'Breathable vivid-orange short-sleeve collared button-up school shirt tailored with a chest pocket carrying Jiddah’s green-and-gold school crest.',
    fabricNotes: [
      'Crisp structured school collar & button placket',
      'Left chest pocket with stitched Jiddah crest',
      'Easy-care cotton-blend weave for Wakiso warmth',
    ],
    reservable: true,
    stageAccent: '#F95E1B',
    variants: [
      { id: 'default', label: 'Vivid Orange', swatch: '#F95E1B', frontImage: '/images/spirit-shop/cutouts/daily-boys-shirt.webp' },
    ],
  },
  {
    id: 'daily-boys-trouser',
    name: 'Boys’ Daily Tailored Trousers',
    category: 'daily',
    audience: 'Boys',
    tag: 'Daily Class · Mon–Fri',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: PLACEHOLDER_SIZES,
    description:
      'Standard straight-cut tailored school trousers in Jiddah’s signature forest-teal green, built for active primary school days and neat morning assembly presentation.',
    fabricNotes: [
      'Normal boys’ tailored trouser cut (no skirt overlay)',
      'Reinforced waistband & side pockets',
      'Matches the Boys’ Daily Orange Shirt & V-Neck Sweater',
    ],
    reservable: true,
    stageAccent: '#0B6E3B',
    variants: [
      { id: 'default', label: 'Forest Green', swatch: '#0B6D4B', frontImage: '/images/spirit-shop/cutouts/daily-boys-trouser.webp' },
    ],
  },
  {
    id: 'boys-kufi',
    name: 'Boys’ Official School Cap (Kufi)',
    category: 'veils',
    audience: 'Boys',
    tag: 'Headwear · White or Black Kufi',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: ['Nursery / Lower · S (Placeholder)', 'Upper Primary · M/L (Placeholder)'],
    description:
      'Breathable hand-crocheted cotton Islamic prayer and school kufi skullcap offered in Pure White or Jet Black, finished with Jiddah’s subtle hairline forest-green and burnt-orange rim accent.',
    fabricNotes: [
      'Breathable perforated diamond-eyelet knitted cotton in White or Black',
      'Signature hairline forest-green & burnt-orange woven rim band',
      'Worn with Daily Class, Weekend Boarding & Tahfeedh attire',
    ],
    reservable: true,
    stageAccent: '#0B6E3B',
    variants: [
      { id: 'white', label: 'Pure White Kufi', swatch: '#F4F1EA', frontImage: '/images/spirit-shop/cutouts/boys-kufi-white.webp' },
      { id: 'black', label: 'Jet Black Kufi', swatch: '#1C201E', frontImage: '/images/spirit-shop/cutouts/boys-kufi-black.webp' },
    ],
  },
  {
    id: 'sweater-unisex',
    name: 'Official Forest-Green V-Neck Sweater',
    category: 'sweater',
    audience: 'Girls & Boys',
    tag: 'Cold Weather · Unisex Knit',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: PLACEHOLDER_SIZES,
    description:
      'Warm deep forest-green V-neck knit school sweater accented with signature twin burnt-orange and cream striping along the V-neck, sleeve cuffs, and waistband, finished with a white embroidered Jiddah crest.',
    fabricNotes: [
      'Double orange & cream stripes at V-neck, cuffs & waist',
      'Crisp white embroidered Jiddah shield crest',
      'Worn over both Boys’ and Girls’ Daily Class uniforms',
    ],
    reservable: true,
    stageAccent: '#F2B830',
    variants: [
      { id: 'default', label: 'Forest Green & Orange Trim', swatch: '#0D4B2B', frontImage: '/images/spirit-shop/cutouts/sweater-unisex.webp' },
    ],
  },
  {
    id: 'sports-house-girls',
    name: 'Four Houses Girls’ Sports Shirt (Long Sleeve)',
    category: 'sports',
    audience: 'Girls',
    tag: 'CAPE Sports · Long Sleeves + Real Prints',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: PLACEHOLDER_SIZES,
    description:
      'Official Girls’ long-sleeved athletic house jersey with crisp white ribbed cuffs, left-chest school crest, and authentic printed house name & motto across the upper back. Switch houses or flip to Back View to inspect each real print.',
    fabricNotes: [
      'Modest full-length athletic sleeves with white cuffs',
      'Authentic back prints preserved exactly as issued',
      'Four Houses: JIDAH · MADIINAH · MAKKAH · RIYADH',
    ],
    reservable: true,
    stageAccent: '#19C952',
    variants: [
      {
        id: 'jidah',
        label: 'JIDAH (Green)',
        swatch: '#19C952',
        frontImage: '/images/spirit-shop/cutouts/sports-jidah-girls-front.webp',
        backImage: '/images/spirit-shop/cutouts/sports-jidah-girls-back.webp',
        sloganNote: 'Printed back: JIDAH — “Every second counts”',
      },
      {
        id: 'madiinah',
        label: 'MADIINAH (Red)',
        swatch: '#F02644',
        frontImage: '/images/spirit-shop/cutouts/sports-madiinah-girls-front.webp',
        backImage: '/images/spirit-shop/cutouts/sports-madiinah-girls-back.webp',
        sloganNote: 'Printed back: MADIINAH — “We either win or they loose”',
      },
      {
        id: 'makkah',
        label: 'MAKKAH (Orange)',
        swatch: '#FA5A19',
        frontImage: '/images/spirit-shop/cutouts/sports-makkah-girls-front.webp',
        backImage: '/images/spirit-shop/cutouts/sports-makkah-girls-back.webp',
        sloganNote: 'Printed back: MAKKAH — “House of Giants”',
      },
      {
        id: 'riyadh',
        label: 'RIYADH (Blue)',
        swatch: '#1C6CFF',
        frontImage: '/images/spirit-shop/cutouts/sports-riyadh-girls-front.webp',
        backImage: '/images/spirit-shop/cutouts/sports-riyadh-girls-back.webp',
        sloganNote: 'Printed back: RIYADH — “Together we can do more”',
      },
    ],
  },
  {
    id: 'sports-house-boys',
    name: 'Four Houses Boys’ Sports Shirt (Short Sleeve)',
    category: 'sports',
    audience: 'Boys',
    tag: 'CAPE Sports · Short Sleeves + Real Prints',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: PLACEHOLDER_SIZES,
    description:
      'Official Boys’ short-sleeved athletic house jersey derived directly from our real house shirts with neat short sleeves, white ribbed cuffs, left-chest crest, and untouched authentic house back prints.',
    fabricNotes: [
      'Short athletic sleeves finished with white cuff trim',
      'Identical real fabric colour & printed house mottos',
      'Four Houses: JIDAH · MADIINAH · MAKKAH · RIYADH',
    ],
    reservable: true,
    stageAccent: '#FA5A19',
    variants: [
      {
        id: 'jidah',
        label: 'JIDAH (Green)',
        swatch: '#19C952',
        frontImage: '/images/spirit-shop/cutouts/sports-jidah-boys-front.webp',
        backImage: '/images/spirit-shop/cutouts/sports-jidah-boys-back.webp',
        sloganNote: 'Printed back: JIDAH — “Every second counts”',
      },
      {
        id: 'madiinah',
        label: 'MADIINAH (Red)',
        swatch: '#F02644',
        frontImage: '/images/spirit-shop/cutouts/sports-madiinah-boys-front.webp',
        backImage: '/images/spirit-shop/cutouts/sports-madiinah-boys-back.webp',
        sloganNote: 'Printed back: MADIINAH — “We either win or they loose”',
      },
      {
        id: 'makkah',
        label: 'MAKKAH (Orange)',
        swatch: '#FA5A19',
        frontImage: '/images/spirit-shop/cutouts/sports-makkah-boys-front.webp',
        backImage: '/images/spirit-shop/cutouts/sports-makkah-boys-back.webp',
        sloganNote: 'Printed back: MAKKAH — “House of Giants”',
      },
      {
        id: 'riyadh',
        label: 'RIYADH (Blue)',
        swatch: '#1C6CFF',
        frontImage: '/images/spirit-shop/cutouts/sports-riyadh-boys-front.webp',
        backImage: '/images/spirit-shop/cutouts/sports-riyadh-boys-back.webp',
        sloganNote: 'Printed back: RIYADH — “Together we can do more”',
      },
    ],
  },
  {
    id: 'sports-girls-skirt-trouser',
    name: 'Girls’ Sports Skirt-Trouser',
    category: 'sports',
    audience: 'Girls',
    tag: 'CAPE Sports · Modest Skirt-Over-Track',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: PLACEHOLDER_SIZES,
    description:
      'Purpose-built modest athletic skirt-trouser in glossy charcoal-black athletic tricot: features an elasticated gathered waistband, soft flowing A-line skirt with crisp curved white dolphin-hem piping, triple white vertical athletic stripes down both outer legs, and elasticated jogger ankle cuffs.',
    fabricNotes: [
      'Elasticated gathered waistband & elasticated jogger ankle cuffs',
      'Flowing athletic skirt with curved white side-slit hem piping',
      'Triple white vertical Adidas-style stripes down both outer legs',
    ],
    reservable: true,
    stageAccent: '#E2EAE5',
    variants: [
      { id: 'default', label: 'Charcoal Black & White Trim', swatch: '#222725', frontImage: '/images/spirit-shop/cutouts/sports-girls-skirt-trouser.webp' },
    ],
  },
  {
    id: 'sports-boys-trouser',
    name: 'Boys’ Sports Track Trousers',
    category: 'sports',
    audience: 'Boys',
    tag: 'CAPE Sports · Triple White Stripe',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: PLACEHOLDER_SIZES,
    description:
      'Sporty charcoal-black athletic tricot track trousers (Adidas-style jogger fit) featuring an elasticated gathered waistband, relaxed athletic leg drape, triple white vertical side stripes, and elasticated jogger ankle cuffs.',
    fabricNotes: [
      'Elasticated gathered waistband & elasticated jogger ankle cuffs',
      'Triple white athletic stripes down both outer legs',
      'Breathable quick-dry athletic tricot fabric',
    ],
    reservable: true,
    stageAccent: '#D2DDD6',
    variants: [
      { id: 'default', label: 'Charcoal Black & White Stripes', swatch: '#222725', frontImage: '/images/spirit-shop/cutouts/sports-boys-trouser.webp' },
    ],
  },
  {
    id: 'sports-girls-veil',
    name: 'Girls’ Two-Tone Sports Veil (Black & White)',
    category: 'veils',
    audience: 'Girls',
    tag: 'CAPE Sports · Split Hijab',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: ['Nursery / Lower (Placeholder)', 'Upper Primary (Placeholder)'],
    description:
      'Distinctive split black-and-white athletic hijab worn with all four girls’ house kits, featuring a green embroidered Jiddah crest on the crisp white side.',
    fabricNotes: [
      'Half-black / half-white split silhouette',
      'Green embroidered Jiddah shield crest on white panel',
      'Secure pull-on stretch cut for active sports play',
    ],
    reservable: true,
    stageAccent: '#F2F5F3',
    variants: [
      { id: 'default', label: 'Black & White Split', swatch: '#1B201E', frontImage: '/images/spirit-shop/cutouts/sports-girls-veil.webp' },
    ],
  },
  {
    id: 'weekend-girls-dress',
    name: 'Girls’ Boarding Weekend Dress',
    category: 'weekend',
    audience: 'Girls',
    tag: 'Boarding Weekend · Sat–Sun',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: PLACEHOLDER_SIZES,
    description:
      'Calm all-green modest long-sleeve pleated dress worn by residential boarding girls on weekends, Qur’an revision circles, and Sunday campus fellowship.',
    fabricNotes: [
      'Vibrant emerald-green full-length modest cut',
      'Front button placket & soft waist pleating',
      'Paired with matching Solid Emerald Weekend Veil',
    ],
    reservable: true,
    stageAccent: '#12A654',
    variants: [
      { id: 'default', label: 'All-Green Boarding', swatch: '#12A654', frontImage: '/images/spirit-shop/cutouts/weekend-girls-dress.webp' },
    ],
  },
  {
    id: 'weekend-girls-veil',
    name: 'Girls’ Boarding Weekend Veil',
    category: 'veils',
    audience: 'Girls',
    tag: 'Boarding Weekend · Solid Emerald',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: ['Nursery / Lower (Placeholder)', 'Upper Primary (Placeholder)'],
    description:
      'Solid vibrant emerald-green pull-on weekend hijab accented with a crisp white embroidered Jiddah crest on the left chest.',
    fabricNotes: [
      'Matches the Girls’ Boarding Weekend Dress exactly',
      'Crisp white embroidered left-chest school crest',
      'Lightweight, easy-wash daily boarding fabric',
    ],
    reservable: true,
    stageAccent: '#12A654',
    variants: [
      { id: 'default', label: 'Solid Emerald Green', swatch: '#12A654', frontImage: '/images/spirit-shop/cutouts/weekend-girls-veil.webp' },
    ],
  },
  {
    id: 'weekend-boys-set',
    name: 'Boys’ Boarding Weekend Shirt & Trousers',
    category: 'weekend',
    audience: 'Boys',
    tag: 'Boarding Weekend · All-Green Kit',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: PLACEHOLDER_SIZES,
    description:
      'All-green residential weekend attire for boarding boys: untucked collarless emerald-green tunic with single-button placket, hip patch pocket, white embroidered Jiddah crest, and matching tailored emerald trousers worn with open leather sandals.',
    fabricNotes: [
      'Untucked collarless emerald tunic with hip patch pocket & white crest',
      'Switch between Weekend Tunic & Trousers using the variant selector',
      'Paired with White/Black Kufi and open leather sandals for calm weekends',
    ],
    reservable: true,
    stageAccent: '#12A654',
    variants: [
      { id: 'shirt', label: 'Weekend Shirt', swatch: '#12A654', frontImage: '/images/spirit-shop/cutouts/weekend-boys-shirt.webp' },
      { id: 'trouser', label: 'Weekend Trousers', swatch: '#0D8E46', frontImage: '/images/spirit-shop/cutouts/weekend-boys-trouser.webp' },
    ],
  },
  {
    id: 'socks-official',
    name: 'Official School & Sports Socks',
    category: 'veils',
    audience: 'Girls & Boys',
    tag: 'Footwear Accessory · Daily & Sports',
    pricePlaceholder: 'UGX — Placeholder Price',
    sizesPlaceholder: ['Small · Nursery/P.1–P.2 (Placeholder)', 'Medium · P.3–P.5 (Placeholder)', 'Large · P.6–P.7 (Placeholder)'],
    description:
      'Official ribbed knee-length socks in two dress-code colourways: Forest-Green with twin burnt-orange stripes for Monday–Friday daily wear, and crisp White with twin jet-black stripes for Four Houses sportswear.',
    fabricNotes: [
      'Daily Wear: Forest-green knit with twin vivid orange bands',
      'Sportswear: Crisp white athletic knit with twin black bands',
      'Soft cushioned sole available in multi-packs at Nsaggu Store',
    ],
    reservable: true,
    stageAccent: '#E57217',
    variants: [
      { id: 'green-orange', label: 'Daily · Green w/ Orange Stripes', swatch: '#0B4F30', frontImage: '/images/spirit-shop/cutouts/socks-green-orange.webp' },
      { id: 'white-black', label: 'Sports · White w/ Black Stripes', swatch: '#EAECEB', frontImage: '/images/spirit-shop/cutouts/socks-sports-white-black.webp' },
    ],
  },
  {
    id: 'tahfeedh-boys-kanzu',
    name: 'Tahfeedh Boys’ Branded Kanzu (Concept Preview)',
    category: 'tahfeedh',
    audience: 'Boys',
    tag: 'Concept Preview · 3 Kanzu Designs · Not Reservable',
    pricePlaceholder: 'Concept Only · Not Yet Priced',
    sizesPlaceholder: ['Concept Preview — Fitting Not Yet Open'],
    description:
      'No official Full-Time Tahfeedh uniform exists yet. Explore three proposed branded Jiddah Boys’ Kanzu designs — Warm Ivory Signature, Heritage Emerald & Orange, and Pure White Sanctuary — each carrying the Jiddah shield crest and signature burnt-orange & forest-green placket piping, styled with White or Black Kufi caps.',
    fabricNotes: [
      'Concept preview only — not currently produced or reservable',
      'Three tailored kanzu designs with Jiddah crest & burnt-orange piping',
      'Pairs with official Pure White or Jet Black Boys’ Kufi caps',
    ],
    reservable: false,
    isConcept: true,
    stageAccent: '#E57217',
    variants: [
      { id: 'ivory', label: 'Warm Ivory Signature', swatch: '#EAE3D2', frontImage: '/images/spirit-shop/cutouts/tahfeedh-boys-ivory.webp' },
      { id: 'emerald', label: 'Heritage Emerald & Orange', swatch: '#0D5230', frontImage: '/images/spirit-shop/cutouts/tahfeedh-boys-emerald.webp' },
      { id: 'white', label: 'Pure White Sanctuary', swatch: '#F7F8F9', frontImage: '/images/spirit-shop/cutouts/tahfeedh-boys-white.webp' },
    ],
  },
  {
    id: 'tahfeedh-girls-sharia',
    name: 'Tahfeedh Girls’ Branded Sharia & Jilbab (Concept Preview)',
    category: 'tahfeedh',
    audience: 'Girls',
    tag: 'Concept Preview · 2 Sharia Designs · Not Reservable',
    pricePlaceholder: 'Concept Only · Not Yet Priced',
    sizesPlaceholder: ['Concept Preview — Fitting Not Yet Open'],
    description:
      'No official Full-Time Tahfeedh uniform exists yet. Inspired by East African Tahfeedh elegance, explore two proposed modest Girls’ Sharia & Jilbab ensembles tailored with Jiddah’s embroidered chest crest and refined burnt-orange cuff & hem piping — offered in Emerald Sharia with Pure White Jilbab and Obsidian Sharia with Forest-Emerald Jilbab.',
    fabricNotes: [
      'Concept preview only — not currently produced or reservable',
      'Full-length modest Sharia with burnt-orange cuff & hem piping',
      'Long flowing hip-to-knee-length crest Jilbab in Pure White or Emerald',
    ],
    reservable: false,
    isConcept: true,
    stageAccent: '#0B6E3B',
    variants: [
      { id: 'emerald-ivory', label: 'Emerald Sharia & White Jilbab', swatch: '#0E482A', frontImage: '/images/spirit-shop/cutouts/tahfeedh-girls-emerald-ivory.webp' },
      { id: 'obsidian', label: 'Obsidian Sharia & Emerald Jilbab', swatch: '#1E2220', frontImage: '/images/spirit-shop/cutouts/tahfeedh-girls-obsidian-emerald.webp' },
    ],
  },
];

export interface DressingSetMeta {
  key: string;
  label: string;
  shortDesc: string;
  isConcept?: boolean;
  girlPieces: Array<{ name: string; productId: string }>;
  boyPieces: Array<{ name: string; productId: string }>;
}

export const DRESSING_SETS: DressingSetMeta[] = [
  {
    key: 'daily',
    label: 'Daily Class Uniform',
    shortDesc: 'Monday–Friday formal campus wear in Jiddah’s signature burnt-orange & forest-green.',
    girlPieces: [
      { name: 'Girls’ Daily Long-Sleeve Dress', productId: 'daily-girls-dress' },
      { name: 'Girls’ Daily Orange & Green Ruffled Veil', productId: 'daily-girls-veil' },
      { name: 'Green & Orange Striped School Socks', productId: 'socks-official' },
    ],
    boyPieces: [
      { name: 'Boys’ Daily Short-Sleeve Orange Shirt', productId: 'daily-boys-shirt' },
      { name: 'Boys’ Daily Forest-Green Tailored Trousers', productId: 'daily-boys-trouser' },
      { name: 'Boys’ Official School Cap (White / Black Kufi)', productId: 'boys-kufi' },
      { name: 'Green & Orange Striped School Socks', productId: 'socks-official' },
    ],
  },
  {
    key: 'sweater',
    label: 'Cold-Weather Sweater Kit',
    shortDesc: 'Forest-green V-neck knit sweater with twin orange & cream stripes layered over daily wear.',
    girlPieces: [
      { name: 'Official Forest-Green V-Neck Sweater', productId: 'sweater-unisex' },
      { name: 'Girls’ Daily Class Dress', productId: 'daily-girls-dress' },
      { name: 'Girls’ Daily Orange & Green Ruffled Veil', productId: 'daily-girls-veil' },
    ],
    boyPieces: [
      { name: 'Official Forest-Green V-Neck Sweater', productId: 'sweater-unisex' },
      { name: 'Boys’ Daily Short-Sleeve Orange Shirt', productId: 'daily-boys-shirt' },
      { name: 'Boys’ Daily Forest-Green Tailored Trousers', productId: 'daily-boys-trouser' },
      { name: 'Boys’ Official School Cap (White / Black Kufi)', productId: 'boys-kufi' },
    ],
  },
  {
    key: 'sports',
    label: 'Four Houses Sportswear',
    shortDesc: 'Girls wear long-sleeved house shirts, elasticated skirt-trousers, split B&W veil & white black-striped sports socks; boys wear short sleeves, elasticated jogger track trousers & white black-striped sports socks.',
    girlPieces: [
      { name: 'Girls’ Long-Sleeve House Sports Shirt', productId: 'sports-house-girls' },
      { name: 'Girls’ Black Skirt-Trouser (White Hem & Stripes)', productId: 'sports-girls-skirt-trouser' },
      { name: 'Girls’ Two-Tone Black & White Sports Veil', productId: 'sports-girls-veil' },
      { name: 'White & Black Striped Sports Socks', productId: 'socks-official' },
    ],
    boyPieces: [
      { name: 'Boys’ Short-Sleeve House Sports Shirt', productId: 'sports-house-boys' },
      { name: 'Boys’ Black Triple-Striped Jogger Track Trousers', productId: 'sports-boys-trouser' },
      { name: 'White & Black Striped Sports Socks', productId: 'socks-official' },
    ],
  },
  {
    key: 'weekend',
    label: 'Boarding Weekend Wear',
    shortDesc: 'Serene all-emerald green residential wear for Saturday–Sunday revision & campus fellowship.',
    girlPieces: [
      { name: 'Girls’ All-Green Boarding Weekend Dress', productId: 'weekend-girls-dress' },
      { name: 'Girls’ Solid Emerald Weekend Veil', productId: 'weekend-girls-veil' },
    ],
    boyPieces: [
      { name: 'Boys’ All-Green Weekend Shirt & Trousers', productId: 'weekend-boys-set' },
      { name: 'Boys’ Official School Cap (White / Black Kufi)', productId: 'boys-kufi' },
    ],
  },
  {
    key: 'tahfeedh',
    label: 'Tahfeedh (Concept Preview)',
    shortDesc: 'Proposed branded sanctuary attire — 3 Boys’ Kanzu designs & 2 Girls’ Sharia & Jilbab designs (concept preview only, not reservable).',
    isConcept: true,
    girlPieces: [
      { name: 'Tahfeedh Girls’ Branded Sharia & Jilbab (Not Reservable)', productId: 'tahfeedh-girls-sharia' },
    ],
    boyPieces: [
      { name: 'Tahfeedh Boys’ Branded Kanzu (Not Reservable)', productId: 'tahfeedh-boys-kanzu' },
      { name: 'Boys’ Official School Cap (White / Black Kufi)', productId: 'boys-kufi' },
    ],
  },
];

export const CAP_OPTIONS = [
  { key: 'white', label: 'White Kufi', color: '#F4F1EA' },
  { key: 'black', label: 'Black Kufi', color: '#1C201E' },
];

export const TAHFEEDH_BOY_OPTIONS = [
  { key: 'ivory', label: 'Warm Ivory Signature', color: '#EAE3D2', desc: 'Warm ivory kanzu with emerald placket, burnt-orange piping, Jiddah crest & White Kufi.' },
  { key: 'emerald', label: 'Heritage Emerald & Orange', color: '#0D5230', desc: 'Deep forest-emerald kanzu with burnt-orange collar/placket, light Jiddah crest & Black Kufi.' },
  { key: 'white', label: 'Pure White Sanctuary', color: '#F7F8F9', desc: 'Crisp Friday pure-white kanzu with emerald & orange trim, Jiddah crest & White Kufi.' },
];

export const TAHFEEDH_GIRL_OPTIONS = [
  { key: 'emerald-ivory', label: 'Emerald Sharia & White Jilbab', color: '#0E482A', desc: 'Full-length forest-emerald Sharia with burnt-orange cuff/hem trim & long flowing pure-white crest Jilbab.' },
  { key: 'obsidian', label: 'Obsidian Sharia & Emerald Jilbab', color: '#1E2220', desc: 'Modest obsidian Sharia with burnt-orange trim & long flowing forest-emerald crest Jilbab.' },
];

export const HOUSE_OPTIONS = [
  { key: 'jidah', label: 'JIDAH', color: '#19C952', slogan: '“Every second counts”' },
  { key: 'madiinah', label: 'MADIINAH', color: '#F02644', slogan: '“We either win or they loose”' },
  { key: 'makkah', label: 'MAKKAH', color: '#FA5A19', slogan: '“House of Giants”' },
  { key: 'riyadh', label: 'RIYADH', color: '#1C6CFF', slogan: '“Together we can do more”' },
];
