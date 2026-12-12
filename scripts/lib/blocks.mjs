// Block builders that emit the SAME markup vocabulary as the Bishop Foley master template's CMS pages,
// so every interior page inherits the template's CSS/JS (sidebar, accordions, scroll-cards, carousels, lightbox...).
// All functions return HTML strings. Text args are treated as trusted HTML (use &amp; for ampersands).

const esc = (s = '') => String(s).replace(/"/g, '&quot;');

/** No-op in production enterprise build: suppresses any legacy preview placeholder stickers. */
export const tag = () => '';

export const banner = (title, desc = '', img = '/images/real/campus-sky.webp') => `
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
  `<div class="mwPageBlock File"><div class="blockContents"><div class="mwFileEmbed Image" style="overflow:hidden"><img src="${src}" class="mwFile Image full imgEd" style="display:block;border:none;width:100%;max-width:${maxW};margin:0 auto;" alt="${esc(alt)}"></div></div></div>`;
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

/** Staff / role cards. items: [{name, role, img?, extra?, email?}] */
export const team = (items, img = '/images/people/silhouette.svg') =>
  `<div class="mwPageBlock Gallery"><div class="blockContents"><div class="teamGallery teamGalleryOne"><div class="teamGalleryWrap"><div class="row">${items
    .map((i) => `<div class="teamItem col-lg-3 col-md-4 col-sm-6"><div class="teamItemImgHolder"><div class="teamItemImg _ratio-34 _bg-center" role="img" aria-label="${esc(i.name)}" style="background-image:url('${i.img || img}')"></div></div><h6 class="teamItemName">${i.name}</h6><div style="text-align:center"><p><em>${i.role}</em>${i.extra ? `<br><span style="font-size:13px;color:#46564c;">${i.extra}</span>` : ''}${i.email ? `<br><a href="mailto:${i.email}" style="font-size:13px;font-weight:700;color:var(--color-yellow);">${i.email}</a>` : ''}</p></div></div>`)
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

/** Download / document cards. items: [{title, note, href, label?}] */
export const downloads = (items) =>
  content(items.map((i) => `<div class="fileDownload" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:16px 20px;margin-bottom:12px;background:#F7FAF8;border:1px solid #D8E4DC;border-left:4px solid var(--color-yellow);border-radius:4px;"><p style="margin:0;"><strong>${i.title}</strong>${i.note ? `<br><span style="font-size:14px;color:#46564c;">${i.note}</span>` : ''}</p><p style="margin:0;"><a href="${i.href}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:8px 18px;border-radius:24px;background:var(--color-yellow);color:#fff;font-weight:700;font-size:13px;text-transform:uppercase;text-decoration:none;"><i class="fas fa-file-pdf" aria-hidden="true"></i> ${i.label || 'Download PDF'}</a></p></div>`).join(''));

/** Styled data table (uses template content-style table rules + jbTable helper). */
export const table = (head, rows, caption = '') =>
  content(`<div class="jbTableWrap"><table class="jbTable">${caption ? `<caption>${caption}</caption>` : ''}<thead><tr>${head.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${c}</th>` : `<td>${c}</td>`)).join('')}</tr>`)
    .join('')}</tbody></table></div>`);

/** Stat tiles (big number + caption). items: [{n, label}] */
export const stats = (items) =>
  wrapInclude(`<div class="jbStats row">${items
    .map((i) => `<div class="jbStat col-lg-3 col-sm-6"><div class="jbStatN">${i.n}</div><div class="jbStatL">${i.label}</div></div>`)
    .join('')}</div>`);

/** Callout box. tone: mint | gold | forest */
export const callout = (html, tone = 'mint') => content(`<div class="jbCallout jbCallout--${tone}">${html}</div>`);

/** Embedded campus map & directions card with live Google Maps iframe. */
export const mapCard = () =>
  wrapInclude(`<div style="background:#F7FAF8;border:1px solid #D8E4DC;border-top:4px solid var(--color-yellow);border-radius:6px;padding:24px;"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:16px;"><div><h4 style="margin:0 0 6px;">Nsaggu Campus — Wakiso District</h4><p style="margin:0;">Nsaggu, Nakawuka Road · P.O. Box 34008, Kampala (U)<br><strong>Corridor:</strong> Kampala / Natete &amp; Busega / Kyengera → Nsangi → Kisozi → Munkabira → Nsaggu<br><strong>Phones:</strong> +256 705 399 893 / +256 745 527 821 · <strong>Email:</strong> info@jiddahislamicschools.ac.ug</p></div><div class="btn btnYellow btnRounded"><a href="/visit-jiddah" class="small">Book a Campus Tour</a></div></div><div style="border-radius:6px;overflow:hidden;border:1px solid #CFDCD3;"><iframe title="Jiddah Islamic Schools Nsaggu Nakawuka Road Map" src="https://www.google.com/maps?q=Nsaggu,+Nakawuka+Road,+Wakiso,+Uganda&output=embed" width="100%" height="260" style="border:0;display:block;" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div>`);

/** Orthodox interactive web form block wired to initJiddah() confirmation modal. */
export const orthodoxForm = ({ id, title, intro = '', submitLabel = 'Submit Request', fields }) =>
  wrapInclude(`<div class="lightGreyContent" style="padding:32px 36px;border-radius:6px;">` +
    (title ? `<h3 style="margin:0 0 8px;">${title}</h3>` : '') +
    (intro ? `<p style="margin-bottom:18px;">${intro}</p>` : '') +
    `<form id="${id}" class="jbForm" data-orthodox-form="${id}" method="post" novalidate>` +
    `<div class="mwFormStatus" aria-live="polite"></div><div class="row">` +
    fields.map((f) => {
      const col = f.col || 'col-md-6';
      const req = f.required ? ' <span class="req">*</span>' : '';
      const reqAttr = f.required ? ' required' : '';
      if (f.type === 'select') {
        return `<div class="${col}"><label for="${f.id}">${f.label}${req}</label><select id="${f.id}" name="${f.name || f.id}"${reqAttr}><option value="">Select…</option>${f.options.map((o) => `<option value="${esc(o)}">${o}</option>`).join('')}</select></div>`;
      }
      if (f.type === 'textarea') {
        return `<div class="${col}"><label for="${f.id}">${f.label}${req}</label><textarea id="${f.id}" name="${f.name || f.id}" rows="${f.rows || 3}" placeholder="${esc(f.placeholder || '')}"${reqAttr}></textarea></div>`;
      }
      return `<div class="${col}"><label for="${f.id}">${f.label}${req}</label><input id="${f.id}" type="${f.type || 'text'}" name="${f.name || f.id}" placeholder="${esc(f.placeholder || '')}"${reqAttr} /></div>`;
    }).join('') +
    `</div><div class="btn btnYellow btnRounded"><button type="submit" class="medium" style="background:var(--color-yellow);color:#fff;padding:13px 30px;border-radius:30px;font-weight:700;text-transform:uppercase;border:none;cursor:pointer;">${submitLabel}</button></div></form></div>`);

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
