import gsap from 'gsap';
import {
  DRESSING_SETS,
  HOUSE_OPTIONS,
  PLACEHOLDER_SIZES,
  TAHFEEDH_BOY_OPTIONS,
  TAHFEEDH_GIRL_OPTIONS,
  UNIFORM_PRODUCTS,
  type ShopCategory,
  type UniformProduct,
} from '../data/spiritShop';
import type { SpiritStageController } from './spiritStage3d';

interface ReserveEntry {
  key: string;
  productId: string;
  name: string;
  variantLabel: string;
  size: string;
  qty: number;
  image: string;
}

const STORAGE_KEY = 'jiddah_spirit_reserve_v1';

export function initSpiritShop(): void {
  const rootNode = document.getElementById('spiritShopRoot');
  if (!rootNode) return;
  const root: HTMLElement = rootNode;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ── Mount Bright Luxury 3D Studio Stage (Desktop Only — 0% WebGL overhead on Mobile!) ──
  const stageEl = document.getElementById('ssStage');
  let stage3d: SpiritStageController | null = null;
  let pendingAccentHex = UNIFORM_PRODUCTS[0].stageAccent;
  const shouldMountWebGL =
    window.innerWidth >= 900 && !window.matchMedia('(pointer: coarse)').matches;
  if (stageEl && shouldMountWebGL) {
    import('./spiritStage3d')
      .then(({ mountSpiritStage3D }) => {
        stage3d = mountSpiritStage3D(stageEl);
        stage3d?.setAccentColor(pendingAccentHex);
      })
      .catch(() => {});
  }

  // ── Store & Showroom State ───────────────────────────────────────────────
  let activeCategory: ShopCategory = 'all';
  let activeAudience: 'all' | 'Girls' | 'Boys' = 'all';
  let filteredProducts: UniformProduct[] = [...UNIFORM_PRODUCTS];
  let activeProductId = UNIFORM_PRODUCTS[0].id;
  let activeVariantIdx = 0;
  let activeView: 'front' | 'back' = 'front';
  let activeSize = UNIFORM_PRODUCTS[0].sizesPlaceholder[1] || UNIFORM_PRODUCTS[0].sizesPlaceholder[0];
  let activeQty = 1;
  let activeSwapTl: gsap.core.Timeline | null = null;
  const cardVariantSelection = new Map<string, number>();

  // ── Dressing Room State ──────────────────────────────────────────────────
  let drGender: 'girl' | 'boy' = 'girl';
  let drAge: 'young' | 'senior' = 'young';
  let drSet = 'daily';
  let drHouse = 'jidah';
  let drCap: 'white' | 'black' = 'white';
  let drTahBoy = 'ivory';
  let drTahGirl = 'emerald-ivory';
  let drReserveSize = PLACEHOLDER_SIZES[1];
  let drSwapTl: gsap.core.Timeline | null = null;

  // ── Reserve Bag State ────────────────────────────────────────────────────
  let reserveItems: ReserveEntry[] = loadReserveItems();

  // ── DOM References ───────────────────────────────────────────────────────
  const productGridEl = document.getElementById('ssProductGrid');
  const catalogCountEl = document.getElementById('ssCatalogCount');
  const garmentWrap = document.getElementById('ssGarmentWrap');
  const garmentImg = document.getElementById('ssGarmentImg') as HTMLImageElement | null;
  const stageShadow = document.getElementById('ssStageShadow');
  const stageChip = document.getElementById('ssStageChip');
  const viewToggle = document.getElementById('ssViewToggle');
  const viewFrontBtn = document.getElementById('ssViewFront');
  const viewBackBtn = document.getElementById('ssViewBack');
  const sloganBar = document.getElementById('ssSloganBar');
  const stageCounter = document.getElementById('ssStageCounter');

  const specAudience = document.getElementById('ssSpecAudience');
  const specTag = document.getElementById('ssSpecTag');
  const specTitle = document.getElementById('ssSpecTitle');
  const specPrice = document.getElementById('ssSpecPrice');
  const specPriceNote = document.getElementById('ssSpecPriceNote');
  const specDesc = document.getElementById('ssSpecDesc');
  const specFabric = document.getElementById('ssSpecFabric');
  const variantsWrap = document.getElementById('ssVariantsWrap');
  const swatchRow = document.getElementById('ssSwatchRow');
  const sizeGrid = document.getElementById('ssSizeGrid');
  const qtyVal = document.getElementById('ssQtyVal');
  const qtyMinus = document.getElementById('ssQtyMinus') as HTMLButtonElement | null;
  const qtyPlus = document.getElementById('ssQtyPlus') as HTMLButtonElement | null;
  const conceptNotice = document.getElementById('ssConceptNotice');
  const addReserveBtn = document.getElementById('ssAddReserveBtn') as HTMLButtonElement | null;
  const tryOnBtn = document.getElementById('ssTryOnBtn');

  const drModelImg = document.getElementById('ssDrModelImg') as HTMLImageElement | null;
  const drConceptPill = document.getElementById('ssDrConceptPill');
  const drHousePicker = document.getElementById('ssDrHousePicker');
  const drCapPicker = document.getElementById('ssDrCapPicker');
  const drTahBoyPicker = document.getElementById('ssDrTahBoyPicker');
  const drTahGirlPicker = document.getElementById('ssDrTahGirlPicker');
  const drLookTitle = document.getElementById('ssDrLookTitle');
  const drLookSub = document.getElementById('ssDrLookSub');
  const drMobileTitle = document.getElementById('ssDrMobileTitle');
  const drMobileMeta = document.getElementById('ssDrMobileMeta');
  const drMoreBtn = document.getElementById('ssDrMoreBtn');
  const drMoreMenu = document.getElementById('ssDrMoreMenu');
  const drMoreBagCount = document.getElementById('ssDrMoreBagCount');
  const drPiecesList = document.getElementById('ssDrPiecesList');
  const drReserveAllBtn = document.getElementById('ssDrReserveAllBtn') as HTMLButtonElement | null;
  const drInlineReserveBtn = document.getElementById('ssDrInlineReserveBtn') as HTMLButtonElement | null;
  const drConceptNotice = document.getElementById('ssDrConceptNotice');

  const reserveBadge = document.getElementById('ssReserveBadge');
  const reserveTrigger = document.getElementById('ssReserveTrigger');
  const fabBagBtn = document.getElementById('jbFabBagBtn');
  const fabBagCount = document.getElementById('jbFabBagCount');
  const fabBadge = document.getElementById('jbFabBadge');
  const drawerBackdrop = document.getElementById('ssDrawerBackdrop');
  const drawerEl = document.getElementById('ssDrawer');
  const drawerClose = document.getElementById('ssDrawerClose');
  const reserveListEl = document.getElementById('ssReserveList');
  const reserveEmptyEl = document.getElementById('ssReserveEmpty');
  const drawerForm = document.getElementById('ssDrawerForm') as HTMLFormElement | null;
  const slipBox = document.getElementById('ssSlipBox');
  const slipCodeEl = document.getElementById('ssSlipCode');
  const slipSummaryEl = document.getElementById('ssSlipSummary');
  const toastEl = document.getElementById('ssToast');

  let toastTimer = 0;

  // ── 3D Pointer Depth Parallax (Desktop Fine Pointer Only) ────────────────
  if (stageEl && garmentWrap && finePointer && !reducedMotion) {
    const qRotY = gsap.quickTo(garmentWrap, 'rotationY', { duration: 0.45, ease: 'power3.out' });
    const qRotX = gsap.quickTo(garmentWrap, 'rotationX', { duration: 0.45, ease: 'power3.out' });
    const qMoveX = gsap.quickTo(garmentWrap, 'x', { duration: 0.45, ease: 'power3.out' });
    const qMoveY = gsap.quickTo(garmentWrap, 'y', { duration: 0.45, ease: 'power3.out' });

    stageEl.addEventListener('pointermove', (e) => {
      const rect = stageEl.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      qRotY(nx * 10);
      qRotX(-ny * 6);
      qMoveX(nx * 10);
      qMoveY(ny * 6);
      stage3d?.setPointer(nx, ny);
    });

    stageEl.addEventListener('pointerleave', () => {
      qRotY(0);
      qRotX(0);
      qMoveX(0);
      qMoveY(0);
      stage3d?.setPointer(0, 0);
    });
  }

  // Subtle 3D editorial depth hover on the Virtual Dressing Room portrait (desktop fine pointer only, zero GPU layer-drop)
  const drFrame = document.querySelector<HTMLElement>('.ss-model-frame');
  if (drFrame && drModelImg && finePointer && !reducedMotion) {
    const qDrX = gsap.quickTo(drModelImg, 'x', { duration: 0.45, ease: 'power3.out' });
    const qDrY = gsap.quickTo(drModelImg, 'y', { duration: 0.45, ease: 'power3.out' });
    const qDrScale = gsap.quickTo(drModelImg, 'scale', { duration: 0.45, ease: 'power3.out' });

    drFrame.addEventListener('pointermove', (e) => {
      const rect = drFrame.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      qDrX(nx * -7);
      qDrY(ny * -7);
      qDrScale(1.032);
    });

    drFrame.addEventListener('pointerleave', () => {
      qDrX(0);
      qDrY(0);
      qDrScale(1);
    });
  }

  let idleFloatTween: gsap.core.Tween | null = null;
  if (garmentImg && finePointer && !reducedMotion) {
    idleFloatTween = gsap.to(garmentImg, {
      y: -7,
      duration: 2.8,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  }

  // ── Helpers ──────────────────────────────────────────────────────────────
  function getActiveProduct(): UniformProduct {
    return UNIFORM_PRODUCTS.find((p) => p.id === activeProductId) || UNIFORM_PRODUCTS[0];
  }

  function showToast(msg: string): void {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2600);
  }

  function loadReserveItems(): ReserveEntry[] {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveReserveItems(): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reserveItems));
    } catch {}
  }

  function applyFilters(): void {
    filteredProducts = UNIFORM_PRODUCTS.filter((p) => {
      const catOk = activeCategory === 'all' || p.category === activeCategory;
      const audOk =
        activeAudience === 'all' ||
        p.audience === activeAudience ||
        p.audience === 'Girls & Boys';
      return catOk && audOk;
    });
    if (filteredProducts.length > 0 && !filteredProducts.some((p) => p.id === activeProductId)) {
      activeProductId = filteredProducts[0].id;
      activeVariantIdx = cardVariantSelection.get(activeProductId) || 0;
      activeView = 'front';
    }
    renderCatalogGrid();
    renderShowroom(true);
  }

  function renderCatalogGrid(): void {
    if (!productGridEl) return;
    if (catalogCountEl) {
      catalogCountEl.textContent = `${filteredProducts.length} ${filteredProducts.length === 1 ? 'Piece' : 'Pieces'}`;
    }

    productGridEl.innerHTML = filteredProducts
      .map((p) => {
        const vIdx = cardVariantSelection.get(p.id) || 0;
        const v = p.variants[vIdx] || p.variants[0];
        const isSelected = p.id === activeProductId;
        const badgeText = p.isConcept
          ? 'Concept preview'
          : p.category === 'sports'
          ? 'Four Houses'
          : p.audience;

        const swatchesHtml =
          p.variants.length > 1
            ? `<div class="ss-card-swatches" aria-label="Variants for ${escapeHtml(p.name)}">
                ${p.variants
                  .map(
                    (variant, idx) => `
                      <button
                        type="button"
                        class="ss-mini-swatch ${idx === vIdx ? 'is-active' : ''}"
                        style="background:${variant.swatch || '#0d2618'}"
                        title="${escapeHtml(variant.label)}"
                        aria-label="${escapeHtml(variant.label)}"
                        data-card-swatch-product="${p.id}"
                        data-card-swatch-idx="${idx}"
                      ></button>
                    `
                  )
                  .join('')}
              </div>`
            : '';

        return `
          <article class="ss-card ${isSelected ? 'is-selected' : ''}" data-card-id="${p.id}">
            <div class="ss-card-media" data-select-product="${p.id}">
              <span class="ss-card-badge ${p.isConcept ? 'ss-card-badge--concept' : ''}">${escapeHtml(badgeText)}</span>
              <img class="ss-card-img" src="${v.frontImage}" alt="${escapeHtml(p.name)}" decoding="async" />
              <div class="ss-card-quickbar">
                <button type="button" class="ss-card-qbtn" data-inspect-card="${p.id}">Inspect 3D</button>
                <button
                  type="button"
                  class="ss-card-qbtn ss-card-qbtn--primary"
                  data-quick-reserve="${p.id}"
                  ${!p.reservable || p.isConcept ? 'disabled' : ''}
                >${p.isConcept ? 'Not Reservable' : 'Reserve'}</button>
              </div>
            </div>
            <div class="ss-card-body">
              <div class="ss-card-topmeta">
                <span class="ss-card-aud">${escapeHtml(p.audience)} · ${escapeHtml(p.tag.split('·')[0].trim())}</span>
                ${swatchesHtml}
              </div>
              <h2 class="ss-card-title" data-select-product="${p.id}">${escapeHtml(p.name)}</h2>
              <div class="ss-card-price">${escapeHtml(p.pricePlaceholder)}</div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function swapStageImage(nextSrc: string, nextAlt: string, accentHex: string, animate = true): void {
    if (!garmentImg) return;
    pendingAccentHex = accentHex;
    stage3d?.setAccentColor(accentHex);

    // Always commit src & alt synchronously so rapid clicks or throttled devices never show a stale garment
    const changed = !garmentImg.src.endsWith(nextSrc);
    garmentImg.src = nextSrc;
    garmentImg.alt = nextAlt;

    if (!animate || reducedMotion || !changed) {
      gsap.set(garmentImg, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    stage3d?.pulseTransition();
    activeSwapTl?.kill();
    idleFloatTween?.pause();

    const tl = gsap.timeline({
      onComplete: () => {
        idleFloatTween?.resume();
      },
    });
    activeSwapTl = tl;

    tl.fromTo(
      garmentImg,
      { opacity: 0.2, y: 16, scale: 0.955 },
      { opacity: 1, y: 0, scale: 1, duration: 0.32, ease: 'power3.out', overwrite: 'auto' }
    );
    if (stageShadow) {
      tl.fromTo(
        stageShadow,
        { scaleX: 0.76, opacity: 0.45 },
        { scaleX: 1, opacity: 1, duration: 0.32, ease: 'power3.out', overwrite: 'auto' },
        '<'
      );
    }
  }

  function renderShowroom(animateStage = true): void {
    const product = getActiveProduct();
    const variant = product.variants[activeVariantIdx] || product.variants[0];
    const hasBack = Boolean(variant.backImage);
    if (!hasBack) activeView = 'front';

    const imgSrc = activeView === 'back' && variant.backImage ? variant.backImage : variant.frontImage;
    const imgAlt = `${product.name} — ${variant.label} (${activeView === 'back' ? 'Back Print View' : 'Front View'})`;
    const accent = variant.swatch || product.stageAccent;

    swapStageImage(imgSrc, imgAlt, accent, animateStage);

    if (variant.backImage) {
      const preload = new Image();
      preload.src = variant.backImage;
    }

    if (stageChip) {
      if (product.isConcept) {
        stageChip.textContent = 'Concept preview · Not reservable';
        stageChip.classList.add('ss-stage-chip--concept');
      } else {
        stageChip.textContent = `Studio Packshot · ${product.audience}`;
        stageChip.classList.remove('ss-stage-chip--concept');
      }
    }

    if (viewToggle) viewToggle.hidden = !hasBack;
    viewFrontBtn?.classList.toggle('is-active', activeView === 'front');
    viewBackBtn?.classList.toggle('is-active', activeView === 'back');
    viewFrontBtn?.setAttribute('aria-pressed', String(activeView === 'front'));
    viewBackBtn?.setAttribute('aria-pressed', String(activeView === 'back'));

    if (sloganBar) {
      if (variant.sloganNote) {
        sloganBar.hidden = false;
        sloganBar.textContent = variant.sloganNote;
      } else {
        sloganBar.hidden = true;
      }
    }

    const posIdx = filteredProducts.findIndex((p) => p.id === product.id);
    if (stageCounter) {
      stageCounter.textContent = `${String(Math.max(0, posIdx) + 1).padStart(2, '0')} / ${String(filteredProducts.length).padStart(2, '0')}`;
    }

    if (specAudience) specAudience.textContent = product.audience;
    if (specTag) {
      specTag.textContent = product.tag;
      specTag.classList.toggle('ss-pill-tag--concept', Boolean(product.isConcept));
    }
    if (specTitle) specTitle.textContent = product.name;
    if (specPrice) specPrice.textContent = product.pricePlaceholder;
    if (specPriceNote) {
      specPriceNote.textContent = product.isConcept
        ? 'Concept preview only — school leadership review'
        : 'Placeholder — confirmed at Nsaggu Campus Store fitting';
    }
    if (specDesc) specDesc.textContent = product.description;

    if (specFabric) {
      specFabric.innerHTML = product.fabricNotes.map((n) => `<li>${escapeHtml(n)}</li>`).join('');
    }

    if (variantsWrap && swatchRow) {
      if (product.variants.length > 1) {
        variantsWrap.hidden = false;
        swatchRow.innerHTML = product.variants
          .map(
            (v, idx) => `
              <button
                type="button"
                class="ss-swatch-btn ${idx === activeVariantIdx ? 'is-active' : ''}"
                data-variant-idx="${idx}"
                aria-pressed="${idx === activeVariantIdx}"
              >
                ${v.swatch ? `<span class="ss-swatch-dot" style="background:${v.swatch}"></span>` : ''}
                <span>${escapeHtml(v.label)}</span>
              </button>
            `
          )
          .join('');
      } else {
        variantsWrap.hidden = true;
        swatchRow.innerHTML = '';
      }
    }

    if (!product.sizesPlaceholder.includes(activeSize)) {
      activeSize =
        product.sizesPlaceholder[Math.min(1, product.sizesPlaceholder.length - 1)] ||
        product.sizesPlaceholder[0];
    }
    if (sizeGrid) {
      sizeGrid.innerHTML = product.sizesPlaceholder
        .map(
          (sz) => `
            <button
              type="button"
              class="ss-size-chip ${sz === activeSize ? 'is-active' : ''}"
              data-size="${escapeHtml(sz)}"
              aria-pressed="${sz === activeSize}"
              ${!product.reservable ? 'disabled' : ''}
            >${escapeHtml(sz)}</button>
          `
        )
        .join('');
    }

    if (qtyVal) qtyVal.textContent = String(activeQty);
    if (qtyMinus) qtyMinus.disabled = !product.reservable;
    if (qtyPlus) qtyPlus.disabled = !product.reservable;

    if (conceptNotice) conceptNotice.hidden = !product.isConcept;
    if (addReserveBtn) {
      if (!product.reservable || product.isConcept) {
        addReserveBtn.disabled = true;
        addReserveBtn.textContent = 'Concept Preview — Not Reservable';
      } else {
        addReserveBtn.disabled = false;
        addReserveBtn.textContent = 'Add to Fitting Bag';
      }
    }

    // Highlight active card in grid
    productGridEl?.querySelectorAll<HTMLElement>('[data-card-id]').forEach((card) => {
      card.classList.toggle('is-selected', card.dataset.cardId === product.id);
    });
  }

  function selectProduct(id: string, variantIdx = 0, view: 'front' | 'back' = 'front', scrollToStage = false): void {
    const exists = UNIFORM_PRODUCTS.find((p) => p.id === id);
    if (!exists) return;
    activeProductId = id;
    activeVariantIdx = Math.min(variantIdx, exists.variants.length - 1);
    cardVariantSelection.set(id, activeVariantIdx);
    activeView = view;
    activeQty = 1;
    renderShowroom(true);
    if (scrollToStage) {
      document.getElementById('showroom')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  }

  function stepProduct(delta: number): void {
    if (filteredProducts.length === 0) return;
    const idx = filteredProducts.findIndex((p) => p.id === activeProductId);
    const nextIdx = (idx + delta + filteredProducts.length) % filteredProducts.length;
    const nextProd = filteredProducts[nextIdx];
    selectProduct(nextProd.id, cardVariantSelection.get(nextProd.id) || 0, 'front');
  }

  // ── Virtual Dressing Room Render ─────────────────────────────────────────
  function renderDressingRoom(animate = true): void {
    const setMeta = DRESSING_SETS.find((s) => s.key === drSet) || DRESSING_SETS[0];
    const isSports = drSet === 'sports';
    const isTahfeedh = drSet === 'tahfeedh';
    const isConcept = Boolean(setMeta.isConcept);
    const showCapPicker = drGender === 'boy' && (drSet === 'daily' || drSet === 'sweater' || drSet === 'weekend');

    let fileSetSlug = drSet;
    if (isSports) {
      fileSetSlug = `sports-${drHouse}`;
    } else if (isTahfeedh) {
      fileSetSlug = drGender === 'boy' ? `tahfeedh-${drTahBoy}` : `tahfeedh-${drTahGirl}`;
    } else if (showCapPicker && drCap === 'black') {
      fileSetSlug = `${drSet}-blackcap`;
    }

    const imgSrc = `/images/spirit-shop/models/${drGender}-${drAge}-${fileSetSlug}.webp`;
    const genderLabel = drGender === 'girl' ? 'Girl' : 'Boy';
    const ageLabel = drAge === 'young' ? 'Nursery & Lower (Ages 4–8)' : 'Upper Primary (Ages 9–13)';
    const houseObj = HOUSE_OPTIONS.find((h) => h.key === drHouse) || HOUSE_OPTIONS[0];
    const tahBoyObj = TAHFEEDH_BOY_OPTIONS.find((t) => t.key === drTahBoy) || TAHFEEDH_BOY_OPTIONS[0];
    const tahGirlObj = TAHFEEDH_GIRL_OPTIONS.find((t) => t.key === drTahGirl) || TAHFEEDH_GIRL_OPTIONS[0];
    const imgAlt = `AI-generated illustration of ${genderLabel}'s ${setMeta.label}${isSports ? ` — ${houseObj.label} House` : isTahfeedh ? ` — ${drGender === 'boy' ? tahBoyObj.label : tahGirlObj.label}` : ''} (${ageLabel})`;

    root.querySelectorAll<HTMLButtonElement>('[data-dr-gender]').forEach((btn) => {
      const on = btn.dataset.drGender === drGender;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-dr-age]').forEach((btn) => {
      const on = btn.dataset.drAge === drAge;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-dr-set]').forEach((btn) => {
      const on = btn.dataset.drSet === drSet;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-dr-house]').forEach((btn) => {
      const on = btn.dataset.drHouse === drHouse;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-dr-cap]').forEach((btn) => {
      const on = btn.dataset.drCap === drCap;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-dr-tah-boy]').forEach((btn) => {
      const on = btn.dataset.drTahBoy === drTahBoy;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-dr-tah-girl]').forEach((btn) => {
      const on = btn.dataset.drTahGirl === drTahGirl;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    if (drHousePicker) drHousePicker.hidden = !isSports;
    if (drCapPicker) drCapPicker.hidden = !showCapPicker;
    if (drTahBoyPicker) drTahBoyPicker.hidden = !(isTahfeedh && drGender === 'boy');
    if (drTahGirlPicker) drTahGirlPicker.hidden = !(isTahfeedh && drGender === 'girl');
    if (drConceptPill) drConceptPill.hidden = !isConcept;

    if (drModelImg) {
      const changed = !drModelImg.src.endsWith(imgSrc);
      drModelImg.decoding = 'sync';
      drModelImg.src = imgSrc;
      drModelImg.alt = imgAlt;
      if (!animate || reducedMotion || !changed) {
        gsap.set(drModelImg, { opacity: 1, scale: 1 });
      } else {
        drSwapTl?.kill();
        const tl = gsap.timeline();
        drSwapTl = tl;
        tl.fromTo(
          drModelImg,
          { opacity: 0.55, scale: 0.985 },
          { opacity: 1, scale: 1, duration: 0.26, ease: 'power2.out', overwrite: 'auto' }
        );
      }
    }

    if (drLookTitle) {
      if (isSports) {
        drLookTitle.textContent = `${genderLabel}’s ${houseObj.label} House Kit`;
      } else if (isTahfeedh) {
        drLookTitle.textContent =
          drGender === 'boy'
            ? `Boy’s ${tahBoyObj.label} Kanzu`
            : `Girl’s ${tahGirlObj.label}`;
      } else {
        drLookTitle.textContent = `${genderLabel}’s ${setMeta.label}`;
      }
    }
    if (drMobileTitle && drLookTitle) {
      drMobileTitle.textContent = drLookTitle.textContent;
    }
    if (drMobileMeta) {
      const shortAge = drAge === 'young' ? 'Ages 4–8' : 'Ages 9–13';
      const pCount = (drGender === 'girl' ? setMeta.girlPieces : setMeta.boyPieces).length;
      drMobileMeta.textContent = isConcept
        ? `${shortAge} · Concept preview`
        : `${shortAge} · ${pCount} ${pCount === 1 ? 'piece' : 'pieces'}`;
    }

    if (drLookSub) {
      if (isSports) {
        drLookSub.textContent = `${ageLabel} · ${houseObj.label} House ${houseObj.slogan}. ${drGender === 'girl' ? 'Girls wear long sleeves, modest skirt-trousers, split B&W sports veil & white black-striped socks.' : 'Boys wear short sleeves, triple-striped jogger track trousers & white black-striped socks.'}`;
      } else if (isTahfeedh) {
        drLookSub.textContent = `${ageLabel} · ${drGender === 'boy' ? tahBoyObj.desc : tahGirlObj.desc} (Concept preview only — not reservable).`;
      } else if (showCapPicker) {
        drLookSub.textContent = `${ageLabel} · ${setMeta.shortDesc} Styled with ${drCap === 'black' ? 'Jet Black' : 'Pure White'} Kufi cap.`;
      } else {
        drLookSub.textContent = `${ageLabel} · ${setMeta.shortDesc}`;
      }
    }

    const pieces = drGender === 'girl' ? setMeta.girlPieces : setMeta.boyPieces;
    if (drPiecesList) {
      drPiecesList.innerHTML = pieces
        .map((piece) => {
          const prod = UNIFORM_PRODUCTS.find((p) => p.id === piece.productId);
          let thumb = prod?.variants[0].frontImage || '/images/spirit-shop/cutouts/daily-girls-dress.webp';
          let vIdx = 0;
          if (prod && prod.variants.length > 1) {
            let matchIdx = -1;
            if (isSports) {
              matchIdx =
                prod.id === 'socks-official'
                  ? prod.variants.findIndex((v) => v.id === 'white-black')
                  : prod.variants.findIndex((v) => v.id === drHouse);
            } else if (prod.id === 'boys-kufi') {
              const effectiveCap = isTahfeedh ? (drTahBoy === 'emerald' ? 'black' : 'white') : drCap;
              matchIdx = prod.variants.findIndex((v) => v.id === effectiveCap);
            } else if (prod.id === 'tahfeedh-boys-kanzu') {
              matchIdx = prod.variants.findIndex((v) => v.id === drTahBoy);
            } else if (prod.id === 'tahfeedh-girls-sharia') {
              matchIdx = prod.variants.findIndex((v) => v.id === drTahGirl);
            }
            if (matchIdx >= 0) {
              vIdx = matchIdx;
              thumb = prod.variants[matchIdx].frontImage;
            }
          }
          return `
            <li class="ss-look-piece">
              <img src="${thumb}" alt="${escapeHtml(piece.name)}" decoding="async" />
              <div class="ss-look-piece-info">
                <div class="ss-look-piece-name">${escapeHtml(piece.name)}</div>
                <button
                  type="button"
                  class="ss-inspect-btn"
                  data-inspect-product="${piece.productId}"
                  data-inspect-variant="${vIdx}"
                >Inspect on 3D Stage ↑</button>
              </div>
            </li>
          `;
        })
        .join('');
    }

    if (drConceptNotice) drConceptNotice.hidden = !isConcept;
    if (drReserveAllBtn) {
      if (isConcept) {
        drReserveAllBtn.disabled = true;
        drReserveAllBtn.textContent = 'Concept Preview — Not Reservable';
      } else {
        drReserveAllBtn.disabled = false;
        drReserveAllBtn.textContent = `Reserve Complete Look (${pieces.length} ${pieces.length === 1 ? 'Piece' : 'Pieces'})`;
      }
    }
    if (drInlineReserveBtn) {
      if (isConcept) {
        drInlineReserveBtn.disabled = true;
        drInlineReserveBtn.textContent = 'Concept Preview — Not Reservable';
      } else {
        drInlineReserveBtn.disabled = false;
        drInlineReserveBtn.textContent = `Reserve Complete Look (${pieces.length} ${pieces.length === 1 ? 'Piece' : 'Pieces'})`;
      }
    }
  }

  // ── Reserve Bag Drawer Logic ─────────────────────────────────────────────
  function addToReserve(product: UniformProduct, variantIdx: number, size: string, qty: number): boolean {
    if (!product.reservable || product.isConcept) {
      showToast('Concept preview items cannot be reserved.');
      return false;
    }
    const variant = product.variants[variantIdx] || product.variants[0];
    const key = `${product.id}__${variant.id}__${size}`;
    const existing = reserveItems.find((item) => item.key === key);
    if (existing) existing.qty += qty;
    else {
      reserveItems.push({
        key,
        productId: product.id,
        name: product.name,
        variantLabel: variant.label,
        size,
        qty,
        image: variant.frontImage,
      });
    }
    saveReserveItems();
    renderReserveDrawer();
    return true;
  }

  function renderReserveDrawer(): void {
    const totalCount = reserveItems.reduce((sum, item) => sum + item.qty, 0);
    if (reserveBadge) reserveBadge.textContent = String(totalCount);
    if (fabBagCount) fabBagCount.textContent = String(totalCount);
    if (drMoreBagCount) drMoreBagCount.textContent = String(totalCount);
    if (fabBadge) {
      fabBadge.textContent = String(totalCount);
      fabBadge.hidden = totalCount === 0;
    }

    if (!reserveListEl || !reserveEmptyEl) return;
    if (reserveItems.length === 0) {
      reserveEmptyEl.hidden = false;
      reserveListEl.innerHTML = '';
      return;
    }

    reserveEmptyEl.hidden = true;
    reserveListEl.innerHTML = reserveItems
      .map(
        (item) => `
          <li class="ss-reserve-item">
            <img src="${item.image}" alt="${escapeHtml(item.name)}" />
            <div class="ss-reserve-item-meta">
              <div class="ss-reserve-item-name">${escapeHtml(item.name)}</div>
              <div class="ss-reserve-item-sub">${escapeHtml(item.variantLabel)} · ${escapeHtml(item.size)}</div>
              <div class="ss-reserve-item-ctrl">
                <button type="button" class="ss-mini-btn" data-res-dec="${escapeHtml(item.key)}" aria-label="Decrease quantity">−</button>
                <span style="font-size:13px;font-weight:800;min-width:20px;text-align:center;">${item.qty}</span>
                <button type="button" class="ss-mini-btn" data-res-inc="${escapeHtml(item.key)}" aria-label="Increase quantity">+</button>
                <button type="button" class="ss-remove-btn" data-res-del="${escapeHtml(item.key)}">Remove</button>
              </div>
            </div>
          </li>
        `
      )
      .join('');
  }

  function openDrawer(): void {
    drawerBackdrop?.classList.add('is-open');
    drawerEl?.classList.add('is-open');
    drawerEl?.setAttribute('aria-hidden', 'false');
    drawerClose?.focus();
  }

  function closeDrawer(): void {
    drawerBackdrop?.classList.remove('is-open');
    drawerEl?.classList.remove('is-open');
    drawerEl?.setAttribute('aria-hidden', 'true');
  }

  // ── Event Bindings ───────────────────────────────────────────────────────
  root.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = (btn.dataset.cat || 'all') as ShopCategory;
      root.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((b) => {
        const on = b.dataset.cat === activeCategory;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applyFilters();
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-aud]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAudience = (btn.dataset.aud || 'all') as 'all' | 'Girls' | 'Boys';
      root.querySelectorAll<HTMLButtonElement>('[data-aud]').forEach((b) => {
        const on = b.dataset.aud === activeAudience;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      applyFilters();
    });
  });

  // Luxury Product Grid delegation (Swatch Switch / Inspect 3D / Quick Reserve / Card Click)
  productGridEl?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;

    const swatchBtn = target.closest<HTMLButtonElement>('[data-card-swatch-product]');
    if (swatchBtn) {
      e.stopPropagation();
      const pid = swatchBtn.dataset.cardSwatchProduct || '';
      const vIdx = Number(swatchBtn.dataset.cardSwatchIdx || 0);
      cardVariantSelection.set(pid, vIdx);
      renderCatalogGrid();
      if (pid === activeProductId) {
        activeVariantIdx = vIdx;
        renderShowroom(true);
      }
      return;
    }

    const reserveBtn = target.closest<HTMLButtonElement>('[data-quick-reserve]');
    if (reserveBtn) {
      e.stopPropagation();
      const pid = reserveBtn.dataset.quickReserve || '';
      const prod = UNIFORM_PRODUCTS.find((p) => p.id === pid);
      if (!prod) return;
      const vIdx = cardVariantSelection.get(pid) || 0;
      const defaultSize = prod.sizesPlaceholder[Math.min(1, prod.sizesPlaceholder.length - 1)] || prod.sizesPlaceholder[0];
      if (addToReserve(prod, vIdx, defaultSize, 1)) {
        showToast(`Added ${prod.name} to Nsaggu Fitting Bag`);
      }
      return;
    }

    const inspectBtn = target.closest<HTMLElement>('[data-inspect-card], [data-select-product]');
    if (inspectBtn) {
      const pid = inspectBtn.dataset.inspectCard || inspectBtn.dataset.selectProduct || '';
      if (pid) {
        selectProduct(pid, cardVariantSelection.get(pid) || 0, 'front', true);
      }
    }
  });

  document.getElementById('ssPrevBtn')?.addEventListener('click', () => stepProduct(-1));
  document.getElementById('ssNextBtn')?.addEventListener('click', () => stepProduct(1));

  viewFrontBtn?.addEventListener('click', () => {
    if (activeView === 'front') return;
    activeView = 'front';
    renderShowroom(true);
  });

  viewBackBtn?.addEventListener('click', () => {
    if (activeView === 'back') return;
    activeView = 'back';
    renderShowroom(true);
  });

  swatchRow?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-variant-idx]');
    if (!btn) return;
    const idx = Number(btn.dataset.variantIdx || 0);
    if (idx === activeVariantIdx) return;
    activeVariantIdx = idx;
    cardVariantSelection.set(activeProductId, idx);
    renderCatalogGrid();
    renderShowroom(true);
  });

  sizeGrid?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-size]');
    if (!btn || btn.disabled) return;
    activeSize = btn.dataset.size || activeSize;
    sizeGrid.querySelectorAll<HTMLButtonElement>('[data-size]').forEach((b) => {
      const on = b.dataset.size === activeSize;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  });

  qtyMinus?.addEventListener('click', () => {
    activeQty = Math.max(1, activeQty - 1);
    if (qtyVal) qtyVal.textContent = String(activeQty);
  });

  qtyPlus?.addEventListener('click', () => {
    activeQty = Math.min(10, activeQty + 1);
    if (qtyVal) qtyVal.textContent = String(activeQty);
  });

  addReserveBtn?.addEventListener('click', () => {
    const product = getActiveProduct();
    if (addToReserve(product, activeVariantIdx, activeSize, activeQty)) {
      showToast(`Added ${product.name} to Nsaggu Fitting Bag`);
    }
  });

  tryOnBtn?.addEventListener('click', () => {
    const product = getActiveProduct();
    if (product.audience === 'Boys') drGender = 'boy';
    else if (product.audience === 'Girls') drGender = 'girl';

    if (product.category === 'daily') drSet = 'daily';
    else if (product.category === 'sweater') drSet = 'sweater';
    else if (product.category === 'sports') {
      drSet = 'sports';
      const activeVar = product.variants[activeVariantIdx];
      if (activeVar && HOUSE_OPTIONS.some((h) => h.key === activeVar.id)) drHouse = activeVar.id;
    } else if (product.category === 'weekend') drSet = 'weekend';
    else if (product.category === 'tahfeedh') {
      drSet = 'tahfeedh';
      const activeVar = product.variants[activeVariantIdx];
      if (product.id === 'tahfeedh-boys-kanzu' && activeVar) drTahBoy = activeVar.id;
      if (product.id === 'tahfeedh-girls-sharia' && activeVar) drTahGirl = activeVar.id;
    } else if (product.id === 'boys-kufi') {
      drSet = 'daily';
      const activeVar = product.variants[activeVariantIdx];
      if (activeVar && (activeVar.id === 'white' || activeVar.id === 'black')) drCap = activeVar.id;
    } else if (product.id === 'sports-girls-veil') drSet = 'sports';
    else if (product.id === 'weekend-girls-veil') drSet = 'weekend';
    else drSet = 'daily';

    renderDressingRoom(true);
    document.getElementById('dressing-room')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  });

  // Dressing Room controls
  root.querySelectorAll<HTMLButtonElement>('[data-dr-gender]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drGender = btn.dataset.drGender === 'boy' ? 'boy' : 'girl';
      renderDressingRoom(true);
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-dr-age]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drAge = btn.dataset.drAge === 'senior' ? 'senior' : 'young';
      drReserveSize = drAge === 'young' ? PLACEHOLDER_SIZES[1] : PLACEHOLDER_SIZES[2];
      renderDressingRoom(true);
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-dr-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drSet = btn.dataset.drSet || 'daily';
      renderDressingRoom(true);
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-dr-house]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drHouse = btn.dataset.drHouse || 'jidah';
      renderDressingRoom(true);
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-dr-cap]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drCap = btn.dataset.drCap === 'black' ? 'black' : 'white';
      renderDressingRoom(true);
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-dr-tah-boy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drTahBoy = btn.dataset.drTahBoy || 'ivory';
      renderDressingRoom(true);
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-dr-tah-girl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      drTahGirl = btn.dataset.drTahGirl || 'emerald-ivory';
      renderDressingRoom(true);
    });
  });

  drPiecesList?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-inspect-product]');
    if (!btn) return;
    const prodId = btn.dataset.inspectProduct || '';
    const vIdx = Number(btn.dataset.inspectVariant || 0);
    activeCategory = 'all';
    activeAudience = 'all';
    root.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((b) => {
      const on = b.dataset.cat === 'all';
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    root.querySelectorAll<HTMLButtonElement>('[data-aud]').forEach((b) => {
      const on = b.dataset.aud === 'all';
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    filteredProducts = [...UNIFORM_PRODUCTS];
    renderCatalogGrid();
    selectProduct(prodId, vIdx, 'front', true);
  });

  drReserveAllBtn?.addEventListener('click', () => {
    const setMeta = DRESSING_SETS.find((s) => s.key === drSet);
    if (!setMeta || setMeta.isConcept) return;
    const pieces = drGender === 'girl' ? setMeta.girlPieces : setMeta.boyPieces;
    let added = 0;
    for (const piece of pieces) {
      const prod = UNIFORM_PRODUCTS.find((p) => p.id === piece.productId);
      if (!prod || !prod.reservable || prod.isConcept) continue;
      let vIdx = 0;
      if (drSet === 'sports' && prod.variants.length > 1) {
        const match =
          prod.id === 'socks-official'
            ? prod.variants.findIndex((v) => v.id === 'white-black')
            : prod.variants.findIndex((v) => v.id === drHouse);
        if (match >= 0) vIdx = match;
      } else if (prod.id === 'boys-kufi') {
        const match = prod.variants.findIndex((v) => v.id === drCap);
        if (match >= 0) vIdx = match;
      }
      const size = prod.sizesPlaceholder.includes(drReserveSize)
        ? drReserveSize
        : prod.sizesPlaceholder[0];
      if (addToReserve(prod, vIdx, size, 1)) added++;
    }
    if (added > 0) {
      showToast(`Added ${added} pieces to Nsaggu Fitting Bag`);
      openDrawer();
    }
  });

  // Drawer & Three-Dots Overflow Menu interactions
  const setDrMoreOpen = (open: boolean) => {
    if (!drMoreBtn || !drMoreMenu) return;
    drMoreBtn.setAttribute('aria-expanded', String(open));
    drMoreMenu.classList.toggle('is-open', open);
    drMoreMenu.setAttribute('aria-hidden', String(!open));
  };
  drMoreBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = drMoreMenu?.classList.contains('is-open');
    setDrMoreOpen(!isOpen);
  });
  document.addEventListener('click', (e) => {
    if (
      drMoreMenu?.classList.contains('is-open') &&
      !drMoreMenu.contains(e.target as Node) &&
      e.target !== drMoreBtn
    ) {
      setDrMoreOpen(false);
    }
  });
  drMoreMenu?.addEventListener('click', (e) => {
    const item = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-dr-more]');
    if (!item) return;
    const action = item.dataset.drMore;
    setDrMoreOpen(false);
    if (action === 'bag') {
      openDrawer();
    } else if (action === 'pieces') {
      document.querySelector('.ss-dr-breakdown')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    } else if (action === 'spotlight') {
      document.getElementById('showroom')?.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    } else if (action === 'disclaimer') {
      showToast('AI-generated studio lookbook — never based on real pupils.');
    }
  });

  reserveTrigger?.addEventListener('click', openDrawer);
  fabBagBtn?.addEventListener('click', openDrawer);
  drInlineReserveBtn?.addEventListener('click', () => {
    drReserveAllBtn?.click();
  });
  drawerClose?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawerEl?.classList.contains('is-open')) closeDrawer();
      if (drMoreMenu?.classList.contains('is-open')) setDrMoreOpen(false);
    }
  });

  reserveListEl?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const dec = target.closest<HTMLButtonElement>('[data-res-dec]')?.dataset.resDec;
    const inc = target.closest<HTMLButtonElement>('[data-res-inc]')?.dataset.resInc;
    const del = target.closest<HTMLButtonElement>('[data-res-del]')?.dataset.resDel;

    if (dec) {
      const item = reserveItems.find((i) => i.key === dec);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) reserveItems = reserveItems.filter((i) => i.key !== dec);
      }
    } else if (inc) {
      const item = reserveItems.find((i) => i.key === inc);
      if (item) item.qty = Math.min(10, item.qty + 1);
    } else if (del) {
      reserveItems = reserveItems.filter((i) => i.key !== del);
    } else return;

    saveReserveItems();
    renderReserveDrawer();
  });

  drawerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('ssParentName') as HTMLInputElement | null;
    const phoneInput = document.getElementById('ssParentPhone') as HTMLInputElement | null;
    const nameErr = document.getElementById('ssParentNameErr');
    const phoneErr = document.getElementById('ssParentPhoneErr');

    const parentName = nameInput?.value.trim() || '';
    const parentPhone = phoneInput?.value.trim() || '';
    let hasErr = false;

    if (!parentName) {
      if (nameErr) nameErr.hidden = false;
      nameInput?.classList.add('is-invalid');
      hasErr = true;
    } else {
      if (nameErr) nameErr.hidden = true;
      nameInput?.classList.remove('is-invalid');
    }

    if (!parentPhone || parentPhone.replace(/\D/g, '').length < 9) {
      if (phoneErr) phoneErr.hidden = false;
      phoneInput?.classList.add('is-invalid');
      hasErr = true;
    } else {
      if (phoneErr) phoneErr.hidden = true;
      phoneInput?.classList.remove('is-invalid');
    }

    if (hasErr) {
      (!parentName ? nameInput : phoneInput)?.focus();
      return;
    }

    if (reserveItems.length === 0) {
      showToast('Add at least one uniform item before generating a Fitting Slip.');
      return;
    }
    const visitDay = (document.getElementById('ssVisitDay') as HTMLInputElement | null)?.value.trim() || 'Next Campus Visit';
    const code = `JIS-FIT-2027-${Math.floor(1000 + Math.random() * 9000)}`;
    const totalPieces = reserveItems.reduce((s, i) => s + i.qty, 0);

    if (slipCodeEl) slipCodeEl.textContent = code;
    if (slipSummaryEl) {
      slipSummaryEl.textContent = `Prepared for ${parentName}${parentPhone ? ` (${parentPhone})` : ''} · ${totalPieces} garment${totalPieces === 1 ? '' : 's'} reserved for live fitting & collection at Nsaggu Campus Store (${visitDay}). No online payment taken.`;
    }
    if (slipBox) {
      slipBox.hidden = false;
      slipBox.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    }
    showToast(`Fitting Slip ${code} ready for Nsaggu Campus Store`);
  });

  renderCatalogGrid();
  renderShowroom(false);
  renderDressingRoom(false);
  renderReserveDrawer();

  window.addEventListener('beforeunload', () => {
    stage3d?.destroy();
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
