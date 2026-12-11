// Block builders that emit the SAME markup vocabulary as the reference template's CMS pages,
// so every interior page inherits the template's CSS/JS (sidebar, accordions, scroll-cards, carousels...).
// All functions return HTML strings. Text args are treated as trusted HTML (use &amp; for ampersands).

const esc = (s = '') => String(s).replace(/"/g, '&quot;');

/** Visible sample / pending flag. id = an OQ-xx from src/lib/tbc.ts (REQUIRED: the build guard and /preview-notes read it).
 *  variant: 'sample' | 'bursar' | 'tbc' | 'stock'. Optional custom label text. */
const TAG_LABELS = {
  sample: 'Sample — school to confirm',
  bursar: 'Pending Bursar confirmation',
  tbc: 'To be confirmed',
  stock: 'Stock — replace with school photo',
};
export const tag = (id, variant = 'sample', text) =>
  `<span class="jbTag jbTag--${variant}" data-sample-id="${id}"><span class="jbTagDot" aria-hidden="true"></span>${text || TAG_LABELS[variant]}</span>`;

export const banner = (title, desc = '', img = '/images/banners/banner-campus.webp') => `
<div class="pageBanner pageBannerSimple" style="background: url('${img}') center center no-repeat; background-size:cover !important;">
  <div class="pageBannerWrap"><div class="pageBannerContent"><div class="container"><div class="pageBannerInner">
    <h1 class="pageBannerTitle">${title}</h1>${desc ? `\n    <p>${desc}</p>` : ''}
  </div></div></div></div>
</div>`;

/** A Content block: raw html (h2/h3/p/ul...) */
export const content = (html) => `<div class="mwPageBlock Content"><div class="blockContents">${html}</div></div>`;
export const h = (level, text, center = false) => content(`<h${level}${center ? ' style="text-align:center;"' : ''}>${text}</h${level}>`);
export const p = (text, center = false) => content(`<p${center ? ' style="text-align:center;"' : ''}>${text}</p>`);
export const list = (items, cls = '') => content(`<ul${cls ? ` class="${cls}"` : ''}>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`);
export const spacer = (px = 40) => `<div class="mwPageBlock Spacer"><div class="blockContents"><div class="mwSpacer hor" style="height:${px}px;"></div></div></div>`;
export const divider = () => `<div class="mwPageBlock Include"><div class="blockContents"><div class="decoration"><div class="decoLine _mx-auto _mb-30 lightgrey" style="width:100%;height:1px;"></div></div></div></div>`;
export const image = (src, alt = '', maxW = '100%') =>
  `<div class="mwPageBlock File"><div class="blockContents"><div class="mwFileEmbed Image" style="overflow:hidden"><img src="${src}" class="mwFile Image full imgEd" style="display:block;border:none;width:100%;max-width:${maxW};margin:0 auto;" alt="${esc(alt)}" loading="lazy"></div></div></div>`;
export const button = (label, href, { style = 'btnYellow', outline = false, align = 'Center', target = '_self' } = {}) =>
  `<div class="mwPageBlock Button"><div class="blockContents"><div class="mwBtn${align}"><div class="btn ${style} ${outline ? 'btnOutline ' : ''}btnRounded"><a href="${href}" template="default" class="medium" target="${target}"${target === '_blank' ? ' rel="noopener noreferrer"' : ''}>${label}</a></div></div></div></div>`;
export const buttons = (arr, align = 'Center') =>
  `<div class="mwPageBlock Include"><div class="blockContents"><div class="mwBtn${align} jbBtnRow">${arr
    .map((b) => `<div class="btn ${b.style || 'btnYellow'} ${b.outline ? 'btnOutline ' : ''}btnRounded"><a href="${b.href}" class="medium"${b.target === '_blank' ? ' target="_blank" rel="noopener noreferrer"' : ''}>${b.label}</a></div>`)
    .join(' ')}</div></div></div>`;

/** Full-width coloured section. bg: white | gray-light | gray | gray-dark | black | primary | transparent */
export const area = (bg, inner, size = 'Large') =>
  `<div class="mwPageBlock Include"><div class="blockContents"><div class="contentArea contentArea${size} _bg-${bg} content-style"><div class="contentAreaWrap"><div class="container"><div class="mwPageArea">${inner}<div class="Clear"></div></div></div></div></div></div></div>`;

const wrapInclude = (inner) => `<div class="mwPageBlock Include"><div class="blockContents">${inner}</div></div>`;
const areaIn = (inner) => `<div class="mwPageArea">${inner}<div class="Clear"></div></div>`;

/** Left sidebar (the 25% title/intro column) + main column. */
export const sidebar = (sideHtml, mainHtml) =>
  wrapInclude(`<div class="sidebar sidebarLeft"><div class="sidebarWrap"><div class="row">
<div class="sidebarSide col-lg-3"><div class="sidebarSideWrap"><button class="sidebarOpen" aria-disabled="false">Open Sidebar <i class="fas fa-bars"></i></button><div class="sidebarInner"><button class="sidebarClose" aria-disabled="true"><i class="fas fa-times"></i></button>${areaIn(sideHtml)}</div></div></div>
<div class="sidebarMain col-lg-9"><div class="sidebarMainWrap"><div class="sidebarInner">${areaIn(mainHtml)}</div></div></div>
</div></div></div>`);

export const threeCol = (cols) =>
  wrapInclude(`<div class="threeCol row">${cols.map((c, i) => `<div class="threeColItem col-lg-4${i < 2 ? ' col-md-6' : ''}">${areaIn(c)}</div>`).join('')}</div>`);
export const fourCol = (cols) =>
  wrapInclude(`<div class="fourCol row">${cols.map((c) => `<div class="fourColItem col-lg-3 col-sm-6">${areaIn(c)}</div>`).join('')}</div>`);
export const twoCol = (left, right, { fullwidth = false } = {}) =>
  wrapInclude(`<div class="twoCol row _align-items-center${fullwidth ? ' twoColFullwidth content-style' : ''}"><div class="twoColLeft col-lg-6">${areaIn(left)}</div><div class="twoColRight col-lg-6">${areaIn(right)}</div></div>`);
/** Image/text split that bleeds to the edges (template "twoColFullwidth"). imageFirst toggles side. */
export const split = (img, alt, contentHtml, { imageFirst = true, bg = 'white' } = {}) => {
  const im = `<div class="twoColImg"><div class="mwPageBlock File"><div class="blockContents"><div class="stretchImg _bg-stretch" role="img" aria-label="${esc(alt)}" style="background-image:url('${img}');"></div></div></div></div>`;
  const tx = `<div class="twoColContent">${areaIn(contentHtml)}</div>`;
  return wrapInclude(`<div class="twoCol twoColFullwidth row content-style">${
    imageFirst
      ? `<div class="twoColLeft twoColFirst col-lg-6">${im}</div><div class="twoColRight col-lg-6 _bg-${bg}">${tx}</div>`
      : `<div class="twoColLeft col-lg-6 _bg-${bg}">${tx}</div><div class="twoColRight col-lg-6">${im}</div>`
  }</div>`);
};

/** Accordion list. items: [{title, html}]. */
export const accordion = (items, variant = 'accordionTwo') =>
  wrapInclude(`<div class="accordion ${variant} ">${items
    .map((i) => `<div class="accordionWrap"><div class="accordionBtn"><div class="accordionIcon"><i class="fas fa-plus"></i></div><h6>${i.title}</h6></div><div class="accordionContent _bg-white">${areaIn(content(i.html))}</div></div>`)
    .join('')}</div>`);

/** The scroll-animated stacked image cards (template "imgCardGallery"). items: [{title, html, img}] */
export const scrollCards = (items) =>
  `<div class="mwPageBlock Gallery"><div class="blockContents"><div class="imgCardGallery imgCardGalleryOne"><div class="imgCardGalleryWrap" style="margin:0 auto;max-width:680px;">${items
    .map((i) => `<div class="imgCardGalleryItem"><div class="imgCardGalleryItemWrap _bg-light"><div class="imgCardGalleryContent"><h2 class="imgCardGalleryTitle">${i.title}</h2><div class="imgCardGalleryDes"><p>${i.html}</p></div></div><div class="imgCardGalleryImg _bg-top" role="img" aria-label="${esc(i.title)}" style="background-image:url('${i.img}')"></div></div></div>`)
    .join('')}</div></div></div></div>`;

/** Slick carousel of photo cards (template "carouselFour"). items: [{title, img, href, desc?}] */
export const carousel = (items, label = 'Learn More') =>
  `<div class="mwPageBlock Gallery"><div class="blockContents"><div class="carousel carouselFour content-style dots-style-3"><div class="carouselWrap">${items
    .map((i) => `<div class="carouselItem"><div class="carouselHeader"><div class="carouselImg" role="img" aria-label="${esc(i.title)}" style="background-image:url('${i.img}')"></div><div class="carouselOverlay"></div><h5 class="carouselTitle">${i.title}</h5></div><div class="carouselContent"><div class="carouselDescription">${i.desc || ''}</div><div class="carouselBtn btn btnWhite btnOutline"><a class="small" href="${i.href}" target="_self">${label}</a></div></div></div>`)
    .join('')}</div></div></div></div>`;

/** Staff / role cards. items: [{name, role, img?, extra?}] */
export const team = (items, img = '/images/people/silhouette.svg') =>
  `<div class="mwPageBlock Gallery"><div class="blockContents"><div class="teamGallery teamGalleryOne"><div class="teamGalleryWrap"><div class="row">${items
    .map((i) => `<div class="teamItem col-lg-3 col-md-4 col-sm-6"><div class="teamItemImgHolder"><div class="teamItemImg _ratio-34 _bg-center" role="img" aria-label="${esc(i.name)}" style="background-image:url('${i.img || img}')"></div></div><h6 class="teamItemName">${i.name}</h6><div style="text-align:center"><p><em>${i.role}${i.extra ? `<br>${i.extra}` : ''}</em></p></div></div>`)
    .join('')}</div></div></div></div></div>`;

/** Photo gallery with lightbox. items: [{src, alt}] */
export const gallery = (items) =>
  `<div class="mwPageBlock Gallery"><div class="blockContents"><div class="gallery galleryOne"><div class="galleryWrap"><div class="row">${items
    .map((i) => `<div class="galleryItem col-md-3 col-6"><a class="galleryItemWrap img-popup" href="${i.src}" title="${esc(i.alt)}" data-lightbox-img="${i.src}"><div class="galleryImg _ratio-43 _bg-center" role="img" aria-label="${esc(i.alt)}" style="background-image:url('${i.src}')"></div><div class="galleryOverlay"></div><div class="galleryContent"><i class="galleryIcon fas fa-search-plus"></i></div></a></div>`)
    .join('')}</div></div></div></div></div>`;

/** Quick-menu link list (template "quickMenuHolder"). links: [[label, href]] */
export const quickMenu = (links, title = 'Quick Menu') =>
  wrapInclude(`<div class="quickMenuHolder"><h5>${title}</h5><div class="qmHolder"><div class="mwPageBlock Menu"><div class="blockContents"><ul>${links
    .map(([l, hr]) => `<li class="no-children"><a href="${hr}"><span class="Title">${l}</span></a></li>`)
    .join('')}</ul></div></div></div></div>`);

/** Download / document cards. items: [{title, note, href}] */
export const downloads = (items) =>
  content(items.map((i) => `<div class="fileDownload"><p>${i.title}${i.note ? ` — <em>${i.note}</em>` : ''}</p><p><a href="${i.href}">${i.label || 'Download'}</a></p></div>`).join(''));

/** Styled data table (uses template content-style table rules + jbTable helper). */
export const table = (head, rows, caption = '') =>
  content(`<div class="jbTableWrap"><table class="jbTable">${caption ? `<caption>${caption}</caption>` : ''}<thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`)
    .join('')}</tbody></table></div>`);

/** Stat tiles (big number + caption), values are sample slots unless verified. items: [{n, label, tag?}] */
export const stats = (items) =>
  wrapInclude(`<div class="jbStats row">${items
    .map((i) => `<div class="jbStat col-lg-3 col-sm-6"><div class="jbStatN">${i.n}</div><div class="jbStatL">${i.label}</div>${i.tag ? `<div>${i.tag}</div>` : ''}</div>`)
    .join('')}</div>`);

/** Callout box (verified info or sample explanatory note). tone: mint | gold | forest */
export const callout = (html, tone = 'mint') => content(`<div class="jbCallout jbCallout--${tone}">${html}</div>`);

/** Embedded map card (static address card with pin placeholder; no third-party tracking). */
export const mapCard = () =>
  wrapInclude(`<div class="jbMapCard"><div class="jbMapPin" aria-hidden="true"><i class="fas fa-map-marker-alt"></i></div><div class="jbMapBody"><h4>Nsaggu Campus</h4><p>Nsaggu, Nakawuka Road, Wakiso District<br>P.O. Box 34008, Kampala (U)</p><p>Landmarks: Natete → Munkabira along Nakawuka Road.</p><p>${tag('OQ-03', 'tbc', 'Map pin — school to confirm GPS')}</p></div></div>`);

/** Assemble a page. `parts` are HTML strings for sections after the banner. */
export const page = ({ title, banner: b, parts, subfooter = true }) => ({
  mode: 'rich-html',
  title,
  banner: null,
  sections: [
    `<div class="mwPageBlock File"><div class="blockContents">${banner(b.title || title, b.desc || '', b.img)}</div></div>`,
    ...parts,
  ],
  hasSubfooter: subfooter,
});
