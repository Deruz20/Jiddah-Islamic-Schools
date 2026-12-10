/**
 * Jiddah Islamic Schools — Progressive Vanilla Shell Controller (~3 KB gzipped)
 * Handles: sticky header state, directional MegaMenu hover glide, Current Families dropdown,
 * search drawer, mobile drawer, reading accessibility controls, venture cards, and WhatsApp intake.
 */

function initHeaderScope(header: HTMLElement) {
  const scopeId = header.dataset.siteHeader || 'main';
  const isOverlay = header.classList.contains('site-header--overlay');

  // 1. Sticky scrolled transition for overlay headers
  if (isOverlay) {
    const syncScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 36);
    };
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
  }

  // 2. Current Families Dropdown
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

  // 3. Search Drawer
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

  // 4. Directional 2-Panel MegaMenu (hover L->R / R->L glide + click/keyboard support)
  const drawer = header.querySelector<HTMLElement>(`[data-mega-drawer="${scopeId}"]`);
  const triggers = Array.from(header.querySelectorAll<HTMLButtonElement>('[data-mega-trigger]'));
  const panels = Array.from(header.querySelectorAll<HTMLElement>('[data-mega-panel]'));
  let activeId: string | null = null;
  let activeIdx = -1;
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
      if (activeId === id) closeMega();
      else openMega(id, idx);
    });
  });

  const navEl = header.querySelector(`[data-primary-nav="${scopeId}"]`);
  navEl?.addEventListener('mouseleave', scheduleClose);
  drawer?.addEventListener('mouseenter', cancelClose);
  drawer?.addEventListener('mouseleave', scheduleClose);

  // 5. Mobile Drawer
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

  // Global outside click & Escape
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
    { threshold: 0.12 }
  );
  els.forEach((el) => obs.observe(el));
}

document.querySelectorAll<HTMLElement>('[data-site-header]').forEach(initHeaderScope);
initAccessibilityControls();
initVentureCards();
initWhatsAppForms();
initRevealMotion();
