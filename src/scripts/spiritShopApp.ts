import gsap from 'gsap';
import {
  DRESSING_SETS,
  HOUSE_OPTIONS,
  PLACEHOLDER_SIZES,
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

  // ── Mount Three.js Lit Stage (Code-Split Async After First Paint) ───────
  const stageEl = document.getElementById('ssStage');
  let stage3d: SpiritStageController | null = null;
  let pendingAccentHex = UNIFORM_PRODUCTS[0].stageAccent;
  if (stageEl) {
    import('./spiritStage3d')
      .then(({ mountSpiritStage3D }) => {
        stage3d = mountSpiritStage3D(stageEl);
        stage3d?.setAccentColor(pendingAccentHex);
      })
      .catch(() => {
        // Graceful fallback: CSS radial studio lighting & shadows already active
      });
  }

  // ── Showroom State ───────────────────────────────────────────────────────
  let filteredProducts: UniformProduct[] = [...UNIFORM_PRODUCTS];
  let activeProductId = UNIFORM_PRODUCTS[0].id;
  let activeVariantIdx = 0;
  let activeView: 'front' | 'back' = 'front';
  let activeSize = UNIFORM_PRODUCTS[0].sizesPlaceholder[1] || UNIFORM_PRODUCTS[0].sizesPlaceholder[0];
  let activeQty = 1;
  let activeSwapTl: gsap.core.Timeline | null = null;

  // ── Dressing Room State ──────────────────────────────────────────────────
  let drGender: 'girl' | 'boy' = 'girl';
  let drAge: 'young' | 'senior' = 'young';
  let drSet = 'daily';
  let drHouse = 'jidah';
  let drReserveSize = PLACEHOLDER_SIZES[1];
  let drSwapTl: gsap.core.Timeline | null = null;

  // ── Reserve List State ───────────────────────────────────────────────────
  let reserveItems: ReserveEntry[] = loadReserveItems();

  // ── DOM References ───────────────────────────────────────────────────────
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
  const railEl = document.getElementById('ssRail');

  const drModelImg = document.getElementById('ssDrModelImg') as HTMLImageElement | null;
  const drConceptPill = document.getElementById('ssDrConceptPill');
  const drHousePicker = document.getElementById('ssDrHousePicker');
  const drLookTitle = document.getElementById('ssDrLookTitle');
  const drLookSub = document.getElementById('ssDrLookSub');
  const drPiecesList = document.getElementById('ssDrPiecesList');
  const drReserveAllBtn = document.getElementById('ssDrReserveAllBtn') as HTMLButtonElement | null;
  const drConceptNotice = document.getElementById('ssDrConceptNotice');

  const reserveBadge = document.getElementById('ssReserveBadge');
  const reserveTrigger = document.getElementById('ssReserveTrigger');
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

  // ── Pointer 3D Depth Parallax (Desktop Fine Pointer Only) ────────────────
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

  // Subtle idle float on garment cutout (desktop fine-pointer only; zero continuous composite cost on mobile)
  let idleFloatTween: gsap.core.Tween | null = null;
  if (garmentImg && finePointer && !reducedMotion) {
    idleFloatTween = gsap.to(garmentImg, {
      y: -8,
      duration: 2.6,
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
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  function swapStageImage(nextSrc: string, nextAlt: string, accentHex: string, animate = true): void {
    if (!garmentImg) return;
    pendingAccentHex = accentHex;
    stage3d?.setAccentColor(accentHex);

    if (!animate || reducedMotion) {
      garmentImg.src = nextSrc;
      garmentImg.alt = nextAlt;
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

    tl.to(garmentImg, {
      opacity: 0,
      y: -14,
      scale: 0.95,
      duration: 0.14,
      ease: 'power2.in',
    });

    if (stageShadow) {
      tl.to(stageShadow, { scaleX: 0.74, opacity: 0.35, duration: 0.14, ease: 'power2.in' }, '<');
    }

    tl.add(() => {
      garmentImg.src = nextSrc;
      garmentImg.alt = nextAlt;
    });

    tl.fromTo(
      garmentImg,
      { opacity: 0, y: 18, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.26, ease: 'power3.out' }
    );

    if (stageShadow) {
      tl.to(stageShadow, { scaleX: 1, opacity: 1, duration: 0.26, ease: 'power3.out' }, '<');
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

    // Preload back image silently when available so flip is instantaneous
    if (variant.backImage) {
      const preload = new Image();
      preload.src = variant.backImage;
    }

    // Stage HUD chips & Front/Back toggle
    if (stageChip) {
      if (product.isConcept) {
        stageChip.textContent = 'Concept preview · Not reservable';
        stageChip.classList.add('ss-stage-chip--concept');
      } else {
        stageChip.textContent = `Real Garment Cutout · ${product.audience}`;
        stageChip.classList.remove('ss-stage-chip--concept');
      }
    }

    if (viewToggle) {
      viewToggle.hidden = !hasBack;
    }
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

    // Spec card metadata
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

    // Variants / House swatches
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

    // Placeholder size chips
    if (!product.sizesPlaceholder.includes(activeSize)) {
      activeSize = product.sizesPlaceholder[Math.min(1, product.sizesPlaceholder.length - 1)] || product.sizesPlaceholder[0];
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

    // Concept preview vs Reservable action state
    if (conceptNotice) {
      conceptNotice.hidden = !product.isConcept;
    }
    if (addReserveBtn) {
      if (!product.reservable || product.isConcept) {
        addReserveBtn.disabled = true;
        addReserveBtn.textContent = 'Concept Preview — Not Reservable';
      } else {
        addReserveBtn.disabled = false;
        addReserveBtn.textContent = 'Add to Campus Reserve List';
      }
    }

    renderRail();
  }

  function renderRail(): void {
    if (!railEl) return;
    railEl.innerHTML = filteredProducts
      .map((p) => {
        const isCurrent = p.id === activeProductId;
        const thumb = p.variants[0].frontImage;
        return `
          <button
            type="button"
            class="ss-rail-card ${isCurrent ? 'is-active' : ''}"
            data-product-id="${p.id}"
            aria-current="${isCurrent ? 'true' : 'false'}"
          >
            <div class="ss-rail-thumb">
              <img src="${thumb}" alt="${escapeHtml(p.name)}" decoding="async" />
            </div>
            <div class="ss-rail-name">${escapeHtml(p.name)}</div>
            <div class="ss-rail-aud">${escapeHtml(p.isConcept ? 'Concept Preview' : p.audience)}</div>
          </button>
        `;
      })
      .join('');
  }

  function selectProduct(id: string, variantIdx = 0, view: 'front' | 'back' = 'front'): void {
    const exists = UNIFORM_PRODUCTS.find((p) => p.id === id);
    if (!exists) return;
    activeProductId = id;
    activeVariantIdx = Math.min(variantIdx, exists.variants.length - 1);
    activeView = view;
    activeQty = 1;
    renderShowroom(true);
  }

  function stepProduct(delta: number): void {
    if (filteredProducts.length === 0) return;
    const idx = filteredProducts.findIndex((p) => p.id === activeProductId);
    const nextIdx = (idx + delta + filteredProducts.length) % filteredProducts.length;
    selectProduct(filteredProducts[nextIdx].id, 0, 'front');
  }

  // ── Virtual Dressing Room Render ─────────────────────────────────────────
  function renderDressingRoom(animate = true): void {
    const setMeta = DRESSING_SETS.find((s) => s.key === drSet) || DRESSING_SETS[0];
    const isSports = drSet === 'sports';
    const isConcept = Boolean(setMeta.isConcept);
    const fileSetSlug = isSports ? `sports-${drHouse}` : drSet;
    const imgSrc = `/images/spirit-shop/models/${drGender}-${drAge}-${fileSetSlug}.webp`;
    const genderLabel = drGender === 'girl' ? 'Girl' : 'Boy';
    const ageLabel = drAge === 'young' ? 'Nursery & Lower (Ages 4–8)' : 'Upper Primary (Ages 9–13)';
    const houseObj = HOUSE_OPTIONS.find((h) => h.key === drHouse) || HOUSE_OPTIONS[0];
    const imgAlt = `AI-generated illustration of a fictional ${genderLabel} scholar (${ageLabel}) wearing ${setMeta.label}${isSports ? ` — ${houseObj.label} House` : ''}`;

    // Update active buttons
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

    if (drHousePicker) drHousePicker.hidden = !isSports;
    if (drConceptPill) drConceptPill.hidden = !isConcept;

    if (drModelImg) {
      if (!animate || reducedMotion) {
        drModelImg.src = imgSrc;
        drModelImg.alt = imgAlt;
      } else {
        drSwapTl?.kill();
        const tl = gsap.timeline();
        drSwapTl = tl;
        tl.to(drModelImg, { opacity: 0.15, scale: 0.985, duration: 0.14, ease: 'power2.in' });
        tl.add(() => {
          drModelImg.src = imgSrc;
          drModelImg.alt = imgAlt;
        });
        tl.to(drModelImg, { opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out' });
      }
    }

    if (drLookTitle) {
      drLookTitle.textContent = isSports
        ? `${genderLabel}’s ${houseObj.label} House Kit`
        : `${genderLabel}’s ${setMeta.label}`;
    }

    if (drLookSub) {
      drLookSub.textContent = isSports
        ? `${ageLabel} · ${houseObj.label} House ${houseObj.slogan}. ${drGender === 'girl' ? 'Girls wear long sleeves, modest skirt-trousers & split B&W sports veil.' : 'Boys wear short sleeves & triple-striped track trousers.'}`
        : `${ageLabel} · ${setMeta.shortDesc}`;
    }

    const pieces = drGender === 'girl' ? setMeta.girlPieces : setMeta.boyPieces;
    if (drPiecesList) {
      drPiecesList.innerHTML = pieces
        .map((piece) => {
          const prod = UNIFORM_PRODUCTS.find((p) => p.id === piece.productId);
          let thumb = prod?.variants[0].frontImage || '/images/spirit-shop/cutouts/daily-girls-dress.webp';
          let vIdx = 0;
          if (isSports && prod && prod.variants.length > 1) {
            const matchIdx = prod.variants.findIndex((v) => v.id === drHouse);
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

    // Reserve Full Look button vs Tahfeedh Concept Preview lock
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
  }

  // ── Reserve List Drawer Logic ────────────────────────────────────────────
  function addToReserve(product: UniformProduct, variantIdx: number, size: string, qty: number): boolean {
    if (!product.reservable || product.isConcept) {
      showToast('Concept preview items cannot be reserved.');
      return false;
    }
    const variant = product.variants[variantIdx] || product.variants[0];
    const key = `${product.id}__${variant.id}__${size}`;
    const existing = reserveItems.find((item) => item.key === key);
    if (existing) {
      existing.qty += qty;
    } else {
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
      const cat = (btn.dataset.cat || 'all') as ShopCategory;
      root.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((b) => {
        const on = b.dataset.cat === cat;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      filteredProducts =
        cat === 'all' ? [...UNIFORM_PRODUCTS] : UNIFORM_PRODUCTS.filter((p) => p.category === cat);
      if (filteredProducts.length > 0 && !filteredProducts.some((p) => p.id === activeProductId)) {
        activeProductId = filteredProducts[0].id;
        activeVariantIdx = 0;
        activeView = 'front';
      }
      renderShowroom(true);
    });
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
      showToast(`Added ${product.name} to Nsaggu Fitting Reserve List`);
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
      if (activeVar && HOUSE_OPTIONS.some((h) => h.key === activeVar.id)) {
        drHouse = activeVar.id;
      }
    } else if (product.category === 'weekend') drSet = 'weekend';
    else if (product.category === 'tahfeedh') drSet = 'tahfeedh';
    else if (product.id === 'sports-girls-veil') drSet = 'sports';
    else if (product.id === 'weekend-girls-veil') drSet = 'weekend';
    else drSet = 'daily';

    renderDressingRoom(true);
    document.getElementById('dressing-room')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  });

  railEl?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-product-id]');
    if (!btn) return;
    const id = btn.dataset.productId;
    if (id && id !== activeProductId) {
      selectProduct(id, 0, 'front');
    }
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

  drPiecesList?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-inspect-product]');
    if (!btn) return;
    const prodId = btn.dataset.inspectProduct || '';
    const vIdx = Number(btn.dataset.inspectVariant || 0);
    // Reset category filter to 'all' so the piece is always visible on the rail
    filteredProducts = [...UNIFORM_PRODUCTS];
    root.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((b) => {
      const on = b.dataset.cat === 'all';
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    selectProduct(prodId, vIdx, 'front');
    document.getElementById('showroom')?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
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
        const match = prod.variants.findIndex((v) => v.id === drHouse);
        if (match >= 0) vIdx = match;
      }
      const size = prod.sizesPlaceholder.includes(drReserveSize)
        ? drReserveSize
        : prod.sizesPlaceholder[0];
      if (addToReserve(prod, vIdx, size, 1)) added++;
    }
    if (added > 0) {
      showToast(`Reserved ${added} pieces for Nsaggu Campus fitting`);
      openDrawer();
    }
  });

  // Drawer interactions
  reserveTrigger?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawerEl?.classList.contains('is-open')) {
      closeDrawer();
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
    } else {
      return;
    }
    saveReserveItems();
    renderReserveDrawer();
  });

  drawerForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (reserveItems.length === 0) {
      showToast('Add at least one uniform item before generating a Fitting Slip.');
      return;
    }
    const parentName = (document.getElementById('ssParentName') as HTMLInputElement | null)?.value.trim() || 'Parent / Guardian';
    const parentPhone = (document.getElementById('ssParentPhone') as HTMLInputElement | null)?.value.trim() || '';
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

  // Initial Hydrate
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
