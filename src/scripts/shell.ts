/**
 * Jiddah Islamic Schools — Progressive Vanilla Shell & Stage D Interactions (~4 KB gzipped)
 * Handles: sticky header state, directional MegaMenu glide, Current Families dropdown,
 * search drawer, mobile drawer, reading accessibility, venture cards, tab switchers,
 * interactive 2027 Fee Estimator, Daily Programme filter, and WhatsApp intake forms.
 */

function initHeaderScope(header: HTMLElement) {
  const scopeId = header.dataset.siteHeader || 'main';
  const isOverlay = header.classList.contains('site-header--overlay');

  if (isOverlay) {
    const syncScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
  }

  const famTrigger = header.querySelector<HTMLButtonElement>(`[data-families-trigger="${scopeId}"]`);
  const famPanel = header.querySelector<HTMLElement>(`[data-families-panel="${scopeId}"]`);
  const closeFamilies = () => {
    famTrigger?.setAttribute('aria-expanded', 'false');
    if (famPanel) famPanel.hidden = true;
  };
  famTrigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = famTrigger.getAttribute('aria-expanded') === 'true';
    closeMega();
    famTrigger.setAttribute('aria-expanded', String(!open));
    if (famPanel) famPanel.hidden = open;
  });

  const searchBtn = header.querySelector<HTMLButtonElement>(`[data-search-toggle="${scopeId}"]`);
  const searchClose = header.querySelector<HTMLButtonElement>(`[data-search-close="${scopeId}"]`);
  const searchDrawer = header.querySelector<HTMLElement>(`[data-search-drawer="${scopeId}"]`);
  const closeSearch = () => {
    searchBtn?.setAttribute('aria-expanded', 'false');
    if (searchDrawer) searchDrawer.hidden = true;
  };
  searchBtn?.addEventListener('click', () => {
    const open = searchBtn.getAttribute('aria-expanded') === 'true';
    closeMega();
    closeFamilies();
    searchBtn.setAttribute('aria-expanded', String(!open));
    if (searchDrawer) {
      searchDrawer.hidden = open;
      if (!open) searchDrawer.querySelector<HTMLInputElement>('input')?.focus();
    }
  });
  searchClose?.addEventListener('click', closeSearch);

  const drawer = header.querySelector<HTMLElement>(`[data-mega-drawer="${scopeId}"]`);
  const triggers = Array.from(header.querySelectorAll<HTMLButtonElement>('[data-mega-trigger]'));
  const panels = Array.from(header.querySelectorAll<HTMLElement>('[data-mega-panel]'));
  let activeId: string | null = null;
  let activeIdx = -1;
  let openedAt = 0;
  let closeTimer: number | null = null;

  const cancelClose = () => {
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
  };

  function closeMega() {
    cancelClose();
    activeId = null;
    activeIdx = -1;
    openedAt = 0;
    if (drawer) {
      drawer.hidden = true;
      drawer.removeAttribute('data-slide-dir');
    }
    triggers.forEach((btn) => btn.setAttribute('aria-expanded', 'false'));
    panels.forEach((p) => { p.hidden = true; });
  }

  function openMega(id: string, idx: number) {
    cancelClose();
    closeFamilies();
    closeSearch();
    if (!drawer) return;

    if (activeIdx >= 0 && activeIdx !== idx) {
      drawer.dataset.slideDir = idx > activeIdx ? 'ltr' : 'rtl';
    } else {
      drawer.removeAttribute('data-slide-dir');
    }

    if (activeId !== id) openedAt = performance.now();
    activeId = id;
    activeIdx = idx;
    drawer.hidden = false;

    triggers.forEach((btn) => {
      btn.setAttribute('aria-expanded', String(btn.dataset.megaTrigger === id));
    });
    panels.forEach((p) => {
      p.hidden = p.dataset.megaPanel !== id;
    });
  }

  const scheduleClose = () => {
    cancelClose();
    closeTimer = window.setTimeout(closeMega, 160);
  };

  triggers.forEach((btn) => {
    const id = btn.dataset.megaTrigger!;
    const idx = Number(btn.dataset.megaIndex || 0);
    btn.addEventListener('mouseenter', () => openMega(id, idx));
    btn.addEventListener('focus', () => openMega(id, idx));
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (activeId === id && performance.now() - openedAt > 350) closeMega();
      else openMega(id, idx);
    });
  });

  const navEl = header.querySelector(`[data-primary-nav="${scopeId}"]`);
  navEl?.addEventListener('mouseleave', scheduleClose);
  drawer?.addEventListener('mouseenter', cancelClose);
  drawer?.addEventListener('mouseleave', scheduleClose);

  const mobileOpen = header.querySelector<HTMLButtonElement>(`[data-mobile-open="${scopeId}"]`);
  const mobileDrawer = document.querySelector<HTMLElement>(`[data-mobile-drawer="${scopeId}"]`);
  const mobileClose = mobileDrawer?.querySelector<HTMLButtonElement>(`[data-mobile-close="${scopeId}"]`);

  const setMobileOpen = (open: boolean) => {
    mobileOpen?.setAttribute('aria-expanded', String(open));
    if (mobileDrawer) mobileDrawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) mobileClose?.focus();
    else mobileOpen?.focus();
  };

  mobileOpen?.addEventListener('click', () => setMobileOpen(true));
  mobileClose?.addEventListener('click', () => setMobileOpen(false));

  document.addEventListener('click', (e) => {
    if (!header.contains(e.target as Node)) {
      closeMega();
      closeFamilies();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMega();
      closeFamilies();
      closeSearch();
      if (mobileDrawer && !mobileDrawer.hidden) setMobileOpen(false);
    }
  });
}

function initAccessibilityControls() {
  const root = document.documentElement;
  const levels = ['a11y-font-sm', '', 'a11y-font-lg', 'a11y-font-xl'];
  let idx = 1;

  const applyLevel = () => {
    levels.forEach((cls) => cls && root.classList.remove(cls));
    if (levels[idx]) root.classList.add(levels[idx]);
  };

  document.querySelectorAll<HTMLButtonElement>('[data-a11y-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.a11yAction;
      if (action === 'font-up') { idx = Math.min(levels.length - 1, idx + 1); applyLevel(); }
      if (action === 'font-down') { idx = Math.max(0, idx - 1); applyLevel(); }
      if (action === 'highlight-links') { root.classList.toggle('a11y-highlight-links'); }
      if (action === 'reset') {
        idx = 1;
        applyLevel();
        root.classList.remove('a11y-highlight-links');
      }
    });
  });
}

function initVentureCards() {
  document.querySelectorAll<HTMLElement>('[data-venture-card]').forEach((card) => {
    const toggle = card.querySelector<HTMLButtonElement>('[data-venture-toggle]');
    toggle?.addEventListener('click', () => {
      const open = card.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  });
}

function initTabGroups() {
  document.querySelectorAll<HTMLElement>('[data-tab-group]').forEach((group) => {
    const section = group.closest('section') || group;
    const triggers = Array.from(group.querySelectorAll<HTMLButtonElement>('[data-tab-trigger]'));
    const panels = Array.from(section.querySelectorAll<HTMLElement>('[data-tab-panel]'));

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tabTrigger;
        triggers.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
        panels.forEach((p) => { p.hidden = p.dataset.tabPanel !== target; });
      });
    });
  });
}

function initFeeCalculators() {
  const fmt = (n: number) => `UGX ${n.toLocaleString('en-US')}`;

  document.querySelectorAll<HTMLElement>('[data-fee-calc]').forEach((calc) => {
    const tierEl = calc.querySelector<HTMLSelectElement>('[data-calc-tier]');
    const resEl = calc.querySelector<HTMLSelectElement>('[data-calc-residency]');
    const newEl = calc.querySelector<HTMLInputElement>('[data-calc-new]');
    const ramEl = calc.querySelector<HTMLInputElement>('[data-calc-ramadhan]');
    const ipleEl = calc.querySelector<HTMLInputElement>('[data-calc-iple]');
    const pleEl = calc.querySelector<HTMLInputElement>('[data-calc-ple]');
    const totalEl = calc.querySelector<HTMLElement>('[data-calc-total]');
    const breakEl = calc.querySelector<HTMLElement>('[data-calc-breakdown]');
    const waEl = calc.querySelector<HTMLAnchorElement>('[data-calc-wa-link]');
    const waNum = calc.dataset.wa || '256745527821';

    if (!tierEl || !resEl || !newEl || !ramEl || !totalEl || !breakEl) return;

    const update = () => {
      const tier = tierEl.value;
      const boardingOnly = tier === 'tahfeedh';
      if (boardingOnly && resEl.value === 'day') resEl.value = 'boarding';
      const dayOption = resEl.querySelector<HTMLOptionElement>('option[value="day"]');
      if (dayOption) dayOption.disabled = boardingOnly;

      const isBoarding = boardingOnly || resEl.value === 'boarding';
      const isNew = newEl.checked;
      const isRam = ramEl.checked;

      const items: string[] = [];
      let total = 0;

      if (tier === 'tahfeedh' && isNew) {
        total = 1476600;
        items.push('Tahfeedh New Comer Package (Tuition, Admission, Development, Uniforms & Items) UGX 1,476,600');
      } else {
        // Strictly brochure tier mapping: Nursery / P.1–P.4 / P.5–P.7 + Tahfeedh
        const tuitionMap: Record<string, { day: number; boarding: number }> = {
          nursery: { day: 250000, boarding: 550000 },
          p1p4: { day: 300000, boarding: 650000 },
          p5p7: { day: 350000, boarding: 750000 },
          tahfeedh: { day: 750000, boarding: 750000 },
        };
        const t = isBoarding ? tuitionMap[tier].boarding : tuitionMap[tier].day;
        total += t;
        items.push(`Tuition ${fmt(t)}`);

        if (isNew) {
          total += 20000 + 30000;
          items.push('Interview UGX 20,000', 'Admission Form UGX 30,000');
          const uni = isBoarding ? 240000 : 190000;
          total += uni;
          items.push(`${isBoarding ? 'Boarding' : 'Day'} Uniform ${fmt(uni)}`);
        }
      }

      if (ipleEl?.checked) {
        total += 125000;
        items.push('P.6 IPLE + Question Banks UGX 125,000');
      }
      if (pleEl?.checked) {
        total += 150000;
        items.push('P.7 UNEB PLE & Mock UGX 150,000');
      }
      if (isRam && !(tier === 'tahfeedh' && isNew)) {
        total += 50000;
        items.push('Term 1 Ramadhan UGX 50,000');
      }

      totalEl.textContent = fmt(total);
      breakEl.textContent = items.join(' · ');

      if (waEl) {
        const tierText = tierEl.options[tierEl.selectedIndex]?.text || tier;
        const msg = `Assalamu Alaikum Principal, I used the Jiddah 2027 Fee Estimator for ${tierText} (${isBoarding ? 'Boarding' : 'Day'}, ${isNew ? 'New Applicant' : 'Continuing'}): estimated ${fmt(total)} (pending Bursar confirmation). Could you please confirm the exact 2027 fee slip?`;
        waEl.href = `https://wa.me/${waNum}?text=${encodeURIComponent(msg)}`;
      }
    };

    [tierEl, resEl, newEl, ramEl, ipleEl, pleEl].filter(Boolean).forEach((el) => el!.addEventListener('change', update));
    update();
  });
}

function initDailyFilter() {
  document.querySelectorAll<HTMLElement>('[data-daily-prog]').forEach((wrap) => {
    const btns = Array.from(wrap.querySelectorAll<HTMLButtonElement>('[data-daily-filter]'));
    const rows = Array.from(wrap.querySelectorAll<HTMLTableRowElement>('tr[data-daily-cat]'));

    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.dailyFilter || 'all';
        btns.forEach((b) => b.classList.toggle('is-active', b === btn));
        rows.forEach((row) => {
          row.hidden = cat !== 'all' && row.dataset.dailyCat !== cat;
        });
      });
    });
  });
}

function initWhatsAppForms() {
  document.querySelectorAll<HTMLFormElement>('[data-wa-inquiry-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      const waNumber = form.dataset.waNumber || '256745527821';
      const lines = [
        'Assalamu Alaikum Principal, Jiddah Islamic Schools — 2027 Admissions Inquiry:',
        `• Learner: ${fd.get('learnerName') || ''} (${fd.get('gender') || ''})`,
        `• Programme: ${fd.get('track') || ''}`,
        `• Residency: ${fd.get('residency') || ''}`,
        `• Guardian: ${fd.get('guardianName') || ''} — ${fd.get('guardianPhone') || ''}`,
        fd.get('notes') ? `• Notes / Interview Date: ${fd.get('notes')}` : '',
      ].filter(Boolean);

      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
      const feedback = form.querySelector<HTMLElement>('[data-form-feedback]');
      if (feedback) {
        feedback.hidden = false;
        feedback.innerHTML = `Your 2027 pre-registration summary is ready for the Principal’s WhatsApp (+256 745 527 821). <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp to send now &rarr;</a>`;
      }
    });
  });

  document.querySelectorAll<HTMLFormElement>('[data-wa-contact-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      const waNumber = form.dataset.waNumber || '256745527821';
      const lines = [
        `Assalamu Alaikum Principal, Jiddah Islamic Schools — ${fd.get('topic') || 'Inquiry'}:`,
        `• From: ${fd.get('senderName') || ''} (${fd.get('senderPhone') || ''})`,
        `• Message: ${fd.get('message') || ''}`,
      ];
      const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
      const feedback = form.querySelector<HTMLElement>('[data-form-feedback]');
      if (feedback) {
        feedback.hidden = false;
        feedback.innerHTML = `Your message is ready for the Principal’s WhatsApp (+256 745 527 821). <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp to send now &rarr;</a>`;
      }
    });
  });
}

function initSiteSearch() {
  const wrap = document.querySelector<HTMLElement>('[data-site-search]');
  if (!wrap) return;
  const input = wrap.querySelector<HTMLInputElement>('[data-search-input]');
  const items = Array.from(wrap.querySelectorAll<HTMLElement>('[data-search-item]'));
  const countEl = wrap.querySelector<HTMLElement>('[data-search-count]');
  if (!input) return;

  const filter = (q: string) => {
    const term = q.trim().toLowerCase();
    let visible = 0;
    items.forEach((item) => {
      const text = (item.dataset.searchText || '').toLowerCase();
      const match = !term || text.includes(term);
      item.hidden = !match;
      if (match) visible++;
    });
    if (countEl) countEl.textContent = `${visible} matching page${visible === 1 ? '' : 's'}`;
  };

  const initialQ = new URLSearchParams(window.location.search).get('q') || '';
  if (initialQ) input.value = initialQ;
  filter(initialQ);
  input.addEventListener('input', () => filter(input.value));
}

function initRevealMotion() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!els.length) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  els.forEach((el) => obs.observe(el));
}

function initVideoModals() {
  document.querySelectorAll<HTMLButtonElement>('[data-video-open]').forEach((btn) => {
    const id = btn.dataset.videoOpen;
    const dialog = id ? document.getElementById(id) as HTMLDialogElement | null : null;
    if (!dialog) return;
    btn.addEventListener('click', () => {
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
    const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-video-close]');
    closeBtn?.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  });
}

document.querySelectorAll<HTMLElement>('[data-site-header]').forEach(initHeaderScope);
initAccessibilityControls();
initVentureCards();
initTabGroups();
initFeeCalculators();
initDailyFilter();
initWhatsAppForms();
initSiteSearch();
initVideoModals();
initRevealMotion();
