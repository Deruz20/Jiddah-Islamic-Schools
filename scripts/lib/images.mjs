// Image registry. Every page refers to images by KEY so the files can be swapped for real school photos later.
// real:  consent-safe wide school photographs (no close-ups of children).
// stock: licensed Unsplash editorial images (people-free) — auto-tagged "Stock — replace with school photo".
const S = '/images/site';
export const IMG = {
  courtyard: `${S}/school-courtyard-wide.webp`, // REAL 2026 campus photo (wide)
  facade: `${S}/school-facade-wide.webp`, //       REAL 2026 campus photo (wide)
  quran: `${S}/stock-quran.webp`,
  classroom: `${S}/stock-classroom.webp`,
  notebooks: `${S}/stock-notebooks.webp`,
  building: `${S}/stock-building.webp`,
  pitch: `${S}/stock-pitch.webp`,
  meal: `${S}/stock-meal.webp`,
  prayerMat: `${S}/stock-prayer-mat.webp`,
  calligraphy: `${S}/stock-calligraphy.webp`,
  garden: `${S}/stock-garden.webp`,
  library: `${S}/stock-library.webp`,
  blocks: `${S}/stock-blocks.webp`,
  globe: `${S}/stock-globe.webp`,
  lanterns: `${S}/stock-lanterns.webp`,
  gate: `${S}/stock-road.webp`,
  hands: `${S}/stock-hands-writing.webp`,
  books: `${S}/stock-books.webp`,
};
export const BANNER = {
  default: `${S}/banner-campus.webp`,
  about: `${S}/banner-about.webp`,
  admissions: `${S}/banner-admissions.webp`,
  academics: `${S}/banner-academics.webp`,
  tahfeedh: `${S}/banner-tahfeedh.webp`,
  campus: `${S}/banner-campus-life.webp`,
  faith: `${S}/banner-faith.webp`,
  parents: `${S}/banner-parents.webp`,
};
export const SILHOUETTE = '/images/people/silhouette.svg';
