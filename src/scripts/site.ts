export function initSiteInteractions(): void {
  const header = document.querySelector('.headerTwo');
  const animatedBars = document.querySelectorAll('.animated-bars');

  // 1. Sticky Header (>= 45px) & Animated Bars (>= 300px)
  const handleScroll = () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
    if (header) {
      if (scrollY >= 45) header.classList.add('stuck');
      else header.classList.remove('stuck');
    }
    animatedBars.forEach((bar) => {
      if (scrollY >= 300) bar.classList.add('start_animation');
      else bar.classList.remove('start_animation');
    });
  };
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  // 2. MegaMenu hover/keyboard behavior with authentic live slideUp/slideDown + directional sweep
  const menuOrder = ['mmaa', 'mmbb', 'mmcc', 'mmdd', 'mmee', 'mmff', 'mmhh'];
  const menuMap: Record<string, string> = {
    mmaa: 'mma',
    mmbb: 'mmb',
    mmcc: 'mmc',
    mmdd: 'mmd',
    mmee: 'mme',
    mmff: 'mmf',
    mmhh: 'mmh',
  };
  const allDropdownsSel = '.mma, .mmb, .mmc, .mmd, .mme, .mmf, .mmg, .mmh';
  const megaMenuEl = document.querySelector('.megaMenu') as HTMLElement | null;
  const jqGlobal = (window as unknown as {
    jQuery?: (sel: unknown) => {
      not: (s: unknown) => { stop: (a?: boolean, b?: boolean) => { removeClass: (c: string) => { slideUp: (d: number) => void } } };
      stop: (a?: boolean, b?: boolean) => {
        removeClass: (c: string) => { slideUp: (d: number) => void };
        addClass: (c: string) => { slideDown: (d: number) => void };
      };
    };
  }).jQuery;
  let closeTimer: number | null = null;
  let activeMenuIdx = -1;

  const hideMegaMenus = () => {
    if (!megaMenuEl) return;
    activeMenuIdx = -1;
    if (jqGlobal) {
      jqGlobal(allDropdownsSel).stop(true, true).removeClass('active mm-dir-ltr mm-dir-rtl').slideUp(320);
    } else {
      Object.values(menuMap).forEach((panelCls) => {
        const p = megaMenuEl.querySelector(`.${panelCls}`) as HTMLElement | null;
        if (p) {
          p.classList.remove('active', 'mm-dir-ltr', 'mm-dir-rtl');
          p.style.display = 'none';
        }
      });
    }
    document.querySelectorAll('.headerMenu .Menu a').forEach((a) => {
      a.classList.remove('mm-open');
      a.setAttribute('aria-expanded', 'false');
    });
  };

  const openMegaMenu = (triggerCls: string, triggerLink?: Element) => {
    if (!megaMenuEl || window.innerWidth < 1024) return;
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    const targetCls = menuMap[triggerCls];
    const targetSel = `.${targetCls}`;
    const target = megaMenuEl.querySelector(targetSel) as HTMLElement | null;
    const nextIdx = menuOrder.indexOf(triggerCls);
    const dirCls = activeMenuIdx !== -1 && nextIdx !== activeMenuIdx ? (nextIdx > activeMenuIdx ? 'mm-dir-ltr' : 'mm-dir-rtl') : '';
    activeMenuIdx = nextIdx;

    megaMenuEl.style.display = 'block';
    if (target) {
      target.classList.remove('mm-dir-ltr', 'mm-dir-rtl');
      if (dirCls) {
        void target.offsetWidth;
        target.classList.add(dirCls);
      }
    }

    if (jqGlobal) {
      jqGlobal(allDropdownsSel).not(targetSel).stop(true, true).removeClass('active mm-dir-ltr mm-dir-rtl').slideUp(360);
      jqGlobal(targetSel).stop(true, true).addClass('active').slideDown(360);
    } else {
      Object.values(menuMap).forEach((panelCls) => {
        const p = megaMenuEl.querySelector(`.${panelCls}`) as HTMLElement | null;
        if (p && panelCls !== targetCls) {
          p.classList.remove('active', 'mm-dir-ltr', 'mm-dir-rtl');
          p.style.display = 'none';
        }
      });
      if (target) {
        target.classList.add('active');
        target.style.display = 'block';
      }
    }
    document.querySelectorAll('.headerMenu .Menu a').forEach((a) => {
      a.classList.remove('mm-open');
      a.setAttribute('aria-expanded', 'false');
    });
    if (triggerLink) {
      triggerLink.classList.add('mm-open');
      triggerLink.setAttribute('aria-expanded', 'true');
    }
  };

  const scheduleHideMegaMenu = () => {
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(hideMegaMenus, 180);
  };

  Object.keys(menuMap).forEach((triggerCls) => {
    const el = document.querySelector(`.headerMenu .${triggerCls}`);
    if (!el) return;
    el.addEventListener('mouseenter', () => openMegaMenu(triggerCls, el));
    el.addEventListener('focus', () => openMegaMenu(triggerCls, el));
    el.addEventListener('click', (e) => {
      // Top-level category links act purely as MegaMenu triggers (href="#")
      if (el.getAttribute('href') === '#') e.preventDefault();
      const targetPanel = megaMenuEl?.querySelector(`.${menuMap[triggerCls]}`) as HTMLElement | null;
      const isOpen = targetPanel?.classList.contains('active');
      if (!isOpen) {
        openMegaMenu(triggerCls, el);
      } else if (window.matchMedia('(hover: none)').matches) {
        hideMegaMenus();
      }
    });
    el.addEventListener('mouseleave', scheduleHideMegaMenu);
  });

  if (megaMenuEl) {
    megaMenuEl.addEventListener('mouseenter', () => {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
    });
    megaMenuEl.addEventListener('mouseleave', scheduleHideMegaMenu);
  }

  document
    .querySelectorAll(
      '.contentArea, .headerLogo, .subfooter, .footerWrap, .videoBannerWrap, .homeBannerWrap, .headerUtilityBar, .utilityBarSearch, .pageBannerSimple, .tabs'
    )
    .forEach((zone) => {
      zone.addEventListener('mouseenter', () => {
        if (activeMenuIdx !== -1) hideMegaMenus();
      });
    });

  // 3. Current Families dropdown accessibility (CSS :hover already works, click/focus enhances)
  const cfDropdown = document.querySelector('.utilityBarDropDown > ul > li');
  const cfTrigger = cfDropdown?.querySelector(':scope > a');
  if (cfDropdown && cfTrigger) {
    cfTrigger.addEventListener('click', (e) => {
      e.preventDefault();
      cfDropdown.classList.toggle('dd-open');
    });
    document.addEventListener('click', (e) => {
      if (!cfDropdown.contains(e.target as Node)) cfDropdown.classList.remove('dd-open');
    });
  }

  // 4. Search Bar toggle
  const searchBtns = document.querySelectorAll('.headerTwo .searchBtn');
  const searchBar = document.querySelector('.headerTwo .searchBar') as HTMLElement | null;
  const searchInput = document.querySelector('.headerTwo .searchBar input[name="q"]') as HTMLInputElement | null;
  searchBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      header?.classList.toggle('searchBar-active');
      if (searchBar?.classList.contains('active')) {
        btn.classList.remove('active');
        searchBar.classList.remove('active');
        searchInput?.blur();
      } else {
        searchBtns.forEach((b) => b.classList.add('active'));
        searchBar?.classList.add('active');
        searchInput?.focus();
      }
    });
  });

  // 5. Mobile Menu, Custom Morphing Burger & Compact Expanding FAB
  const burgerOpen = document.querySelector<HTMLButtonElement>('.headerMobileMenu .burgerOne');
  const mobileMenu = document.querySelector<HTMLElement>('.mobileMenuOne');
  const mobileClosers = document.querySelectorAll('.mobileMenuOne .mobileMenuClose, .mobileMenuOne .mobileMenuBackdrop');
  const openMobileMenu = () => {
    if (!mobileMenu) return;
    document.body.classList.add('_overflow-hidden');
    mobileMenu.classList.add('active');
    mobileMenu.setAttribute('aria-hidden', 'false');
    burgerOpen?.classList.add('is-open');
    burgerOpen?.setAttribute('aria-expanded', 'true');
    burgerOpen?.setAttribute('aria-label', 'Close mobile menu');
  };
  const closeMobileMenu = () => {
    if (!mobileMenu) return;
    document.body.classList.remove('_overflow-hidden');
    mobileMenu.classList.remove('active');
    mobileMenu.setAttribute('aria-hidden', 'true');
    burgerOpen?.classList.remove('is-open');
    burgerOpen?.setAttribute('aria-expanded', 'false');
    burgerOpen?.setAttribute('aria-label', 'Open mobile menu');
  };
  burgerOpen?.addEventListener('click', () => {
    if (mobileMenu?.classList.contains('active')) closeMobileMenu();
    else openMobileMenu();
  });
  mobileClosers.forEach((el) => el.addEventListener('click', closeMobileMenu));

  // Compact Floating Action Button (FAB) — expands directly from trigger button
  const fabRoot = document.getElementById('jbFabRoot');
  const fabTrigger = document.getElementById('jbFabTrigger');
  const fabMenu = document.getElementById('jbFabMenu');
  const fabBackdrop = document.getElementById('jbFabBackdrop');
  const setFabOpen = (open: boolean) => {
    if (!fabRoot || !fabTrigger || !fabMenu) return;
    fabRoot.classList.toggle('is-open', open);
    fabTrigger.setAttribute('aria-expanded', String(open));
    fabTrigger.setAttribute('aria-label', open ? 'Close quick actions' : 'Open quick actions');
    fabMenu.setAttribute('aria-hidden', String(!open));
  };
  fabTrigger?.addEventListener('click', () => {
    const isOpen = fabRoot?.classList.contains('is-open');
    setFabOpen(!isOpen);
  });
  fabBackdrop?.addEventListener('click', () => setFabOpen(false));
  fabMenu?.querySelectorAll('a, button').forEach((item) => {
    item.addEventListener('click', () => setFabOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileMenu?.classList.contains('active')) {
        closeMobileMenu();
        burgerOpen?.focus();
      }
      if (fabRoot?.classList.contains('is-open')) {
        setFabOpen(false);
        fabTrigger?.focus();
      }
    }
  });

  // 5. Bulletproof Accordions (per-wrap state, normalized +/× icon, keyboard accessible)
  document.querySelectorAll<HTMLElement>('.accordionWrap').forEach((wrap) => {
    const btn = wrap.querySelector<HTMLElement>(':scope > .accordionBtn');
    const content = wrap.querySelector<HTMLElement>(':scope > .accordionContent');
    if (!btn || !content) return;

    const parentAcc = wrap.closest<HTMLElement>('.accordion');
    const isSingleAcc = parentAcc && parentAcc.querySelectorAll('.accordionWrap').length === 1;
    const startOpen =
      wrap.classList.contains('active') ||
      (Boolean(isSingleAcc) && Boolean(parentAcc?.classList.contains('active'))) ||
      content.style.display === 'block';

    // Normalize any hardcoded fa-minus inside accordionTwo so CSS rotates + -> × cleanly
    const iconI = btn.querySelector<HTMLElement>('.accordionIcon i');
    if (iconI && parentAcc?.classList.contains('accordionTwo') && iconI.classList.contains('fa-minus')) {
      iconI.classList.remove('fa-minus');
      iconI.classList.add('fa-plus');
    }

    if (parentAcc && !isSingleAcc) {
      parentAcc.classList.remove('active');
    }

    wrap.classList.toggle('active', startOpen);
    content.style.display = startOpen ? 'block' : 'none';
    if (!btn.hasAttribute('role')) btn.setAttribute('role', 'button');
    if (!btn.hasAttribute('tabindex')) btn.setAttribute('tabindex', '0');
    btn.setAttribute('aria-expanded', startOpen ? 'true' : 'false');

    const toggleWrap = () => {
      const isOpen = wrap.classList.contains('active');
      const groupContainer = btn.closest('.mobileMenuNav, .accordionGroup');
      if (groupContainer && !isOpen) {
        groupContainer.querySelectorAll<HTMLElement>('.accordionWrap').forEach((sib) => {
          if (sib !== wrap) {
            sib.classList.remove('active');
            const sibBtn = sib.querySelector<HTMLElement>(':scope > .accordionBtn');
            const sibContent = sib.querySelector<HTMLElement>(':scope > .accordionContent');
            if (sibBtn) sibBtn.setAttribute('aria-expanded', 'false');
            if (sibContent) sibContent.style.display = 'none';
          }
        });
      }
      const nextOpen = !isOpen;
      wrap.classList.toggle('active', nextOpen);
      if (isSingleAcc && parentAcc) parentAcc.classList.toggle('active', nextOpen);
      btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      content.style.display = nextOpen ? 'block' : 'none';

      const jq = (window as unknown as { jQuery?: (s: string) => { slick?: (cmd: string) => void } }).jQuery;
      if (jq) {
        const sl = jq('.slick-initialized');
        if (sl && typeof sl.slick === 'function') sl.slick('setPosition');
      }
    };

    btn.addEventListener('click', toggleWrap);
    btn.addEventListener('keydown', (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleWrap();
      }
    });
  });

  // 6. Accessibility Toolbar
  const accBox = document.getElementById('accessibility');
  const accBtn = document.getElementById('accessibilityBtn');
  accBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    accBox?.classList.toggle('open');
  });

  let fontScale = 1;
  const scalableEls = () => Array.from(document.querySelectorAll('main p, main li, main h1, main h2, main h3, main h4, main h5, main h6')) as HTMLElement[];
  const applyScale = (factor: number) => {
    fontScale = Math.min(1.35, Math.max(0.8, factor));
    document.documentElement.style.setProperty('--a11y-font-scale', String(fontScale));
    scalableEls().forEach((el) => {
      if (!el.dataset.baseSize) {
        el.dataset.baseSize = window.getComputedStyle(el).fontSize;
      }
      const base = parseFloat(el.dataset.baseSize);
      if (!Number.isNaN(base)) {
        el.style.fontSize = `${(base * fontScale).toFixed(1)}px`;
      }
    });
  };
  document.querySelector('#accessibility .increase')?.addEventListener('click', (e) => {
    e.preventDefault();
    applyScale(fontScale * 1.08);
  });
  document.querySelector('#accessibility .decrease')?.addEventListener('click', (e) => {
    e.preventDefault();
    applyScale(fontScale / 1.08);
  });
  document.getElementById('allLinks')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.toggle('accessibility-highlight');
  });
  document.querySelector('#accessibility .reset')?.addEventListener('click', (e) => {
    e.preventDefault();
    document.body.classList.toggle('accessibility-regularFont');
  });
  document.getElementById('accessibilityResetAll')?.addEventListener('click', (e) => {
    e.preventDefault();
    fontScale = 1;
    scalableEls().forEach((el) => {
      el.style.fontSize = '';
    });
    document.body.classList.remove('accessibility-highlight', 'accessibility-regularFont');
    accBox?.classList.remove('open');
  });

  // 7. Stats Tabs & Smooth Ease-Out CountUp Animation (Homepage + Interior .jbStatN)
  const countRafs = new WeakMap<Element, number>();
  const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -9 * t));

  const isMotionPaused = () => document.body.classList.contains('accessibility-reduce-motion');

  const animateNumericEl = (el: HTMLElement, target: number, prefix = '', suffix = '', duration = 1650) => {
    const prev = countRafs.get(el);
    if (prev) cancelAnimationFrame(prev);
    if (isMotionPaused()) {
      el.textContent = `${prefix}${target.toLocaleString('en-US')}${suffix}`;
      return;
    }
    const startTime = performance.now();
    el.textContent = `${prefix}0${suffix}`;
    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const val = Math.round(easeOutExpo(progress) * target);
      el.textContent = `${prefix}${val.toLocaleString('en-US')}${suffix}`;
      if (progress < 1) {
        countRafs.set(el, requestAnimationFrame(step));
      } else {
        el.textContent = `${prefix}${target.toLocaleString('en-US')}${suffix}`;
        countRafs.delete(el);
      }
    };
    countRafs.set(el, requestAnimationFrame(step));
  };

  const resetCountUp = (container: Element) => {
    if (isMotionPaused()) return;
    container.querySelectorAll<HTMLElement>('.countUpNum').forEach((el) => {
      const prev = countRafs.get(el);
      if (prev) cancelAnimationFrame(prev);
      el.textContent = '0';
    });
  };

  const runCountUp = (container: Element) => {
    container.querySelectorAll<HTMLElement>('.countUpNum').forEach((el) => {
      const targetStr = el.getAttribute('data-target') || el.textContent || '0';
      const target = parseInt(targetStr.replace(/,/g, ''), 10);
      if (Number.isNaN(target)) return;
      animateNumericEl(el, target, '', '', 2000);
    });
  };

  const tabBtns = document.querySelectorAll('.tabsRightMenu > div[data-tab]');
  const tabPanels = document.querySelectorAll('.tabcontentWrap > div[data-tab]');
  const tabsLeft = document.querySelector('.tabsLeft');
  const statsSection = document.querySelector<HTMLElement>('.homeTabsWrap .tabcontentWrap') || document.querySelector<HTMLElement>('.homeTabsWrap');
  let activeStatsKey = 'Academics';
  let statsInView = false;

  const getActiveStatsPanel = () =>
    document.querySelector(`.tabcontentWrap > div[data-tab="${activeStatsKey}"]`) ||
    document.querySelector('.tabcontentWrap > div[data-tab="Academics"]');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-tab');
      if (!key) return;
      activeStatsKey = key;
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      tabPanels.forEach((p) => {
        const el = p as HTMLElement;
        if (el.getAttribute('data-tab') === key) {
          el.style.display = 'block';
          el.classList.add('active');
          const rect = statsSection?.getBoundingClientRect();
          if (isMotionPaused() || !rect || rect.top <= window.innerHeight * 0.80) {
            statsInView = true;
            runCountUp(el);
          } else {
            statsInView = false;
            resetCountUp(el);
          }
        } else {
          el.style.display = 'none';
          el.classList.remove('active');
        }
      });
      if (tabsLeft) {
        tabsLeft.classList.remove('Academics', 'Athletics', 'Extracurricular');
        tabsLeft.classList.add(key);
      }
    });
  });

  // Exact reference ScrollMagic triggerHook: 0.8 behavior — stays at 0 until scrolled past 80% viewport height, counts smoothly over 2s, and resets to 0 when scrolled back above
  if (statsSection) {
    const updateStatsOnScroll = () => {
      const panel = getActiveStatsPanel();
      if (!panel) return;
      if (isMotionPaused()) {
        if (!statsInView) {
          statsInView = true;
          runCountUp(panel);
        }
        return;
      }
      const top = statsSection.getBoundingClientRect().top;
      if (top <= window.innerHeight * 0.80) {
        if (!statsInView) {
          statsInView = true;
          runCountUp(panel);
        }
      } else if (top > window.innerHeight * 0.86) {
        if (statsInView) {
          statsInView = false;
          resetCountUp(panel);
        }
      }
    };
    let statsRaf = 0;
    const scheduleStatsCheck = () => {
      if (statsRaf) return;
      statsRaf = requestAnimationFrame(() => {
        statsRaf = 0;
        updateStatsOnScroll();
      });
    };
    updateStatsOnScroll();
    window.addEventListener('scroll', scheduleStatsCheck, { passive: true });
    window.addEventListener('resize', scheduleStatsCheck, { passive: true });
  }

  // 8. Generic Morweb .tabs (both [data-tab-target] and standard index-based .tabsNav / .tabsContent)
  document.querySelectorAll('.tabs, .jb-tabs-root').forEach((tabsRoot) => {
    const triggers = tabsRoot.querySelectorAll('[data-tab-target]');
    const panels = tabsRoot.querySelectorAll('[data-tab-panel]');
    if (triggers.length > 0 && panels.length > 0) {
      triggers.forEach((t) => {
        t.addEventListener('click', (e) => {
          e.preventDefault();
          const target = t.getAttribute('data-tab-target');
          triggers.forEach((x) => x.classList.remove('active'));
          t.classList.add('active');
          panels.forEach((p) => {
            const el = p as HTMLElement;
            el.style.display = el.getAttribute('data-tab-panel') === target ? 'block' : 'none';
          });
        });
      });
      return;
    }

    const navs = Array.from(tabsRoot.querySelectorAll('.tabsNavs > .tabsNav'));
    const contents = Array.from(tabsRoot.querySelectorAll('.tabsContents > .tabsContent')) as HTMLElement[];
    if (!navs.length || !contents.length) return;
    const activateTab = (idx: number) => {
      navs.forEach((n, i) => n.classList.toggle('active', i === idx));
      contents.forEach((c, i) => {
        c.style.display = i === idx ? 'block' : 'none';
      });
      const jq = (window as unknown as { jQuery?: (el: unknown) => { find: (s: string) => { slick?: (cmd: string) => void } } }).jQuery;
      if (jq) {
        const sl = jq(tabsRoot).find('.slick-initialized');
        if (sl && typeof sl.slick === 'function') sl.slick('setPosition');
      }
    };
    activateTab(0);
    navs.forEach((nav, idx) => {
      nav.addEventListener('click', (e) => {
        e.preventDefault();
        activateTab(idx);
      });
    });
  });

  // 8b. Donation Amount Presets & Morweb styleDialog Form Enhancer (/donate, /update-information-form, /staff-directory)
  document.querySelectorAll('.Dialog').forEach((dialogRoot) => {
    dialogRoot
      .querySelectorAll('input[type="text"], input[type="email"], input[type="tel"], input[type="number"], textarea, select')
      .forEach((field) => {
        if (field.closest('.mwInput')) return;
        const wrap = document.createElement('div');
        if (field.tagName === 'TEXTAREA') {
          wrap.className = 'mwInput textarea';
        } else if (field.tagName === 'SELECT') {
          wrap.className = 'mwInput select';
        } else {
          wrap.className = 'mwInput text';
        }
        field.parentNode?.insertBefore(wrap, field);
        wrap.appendChild(field);
      });

    dialogRoot.querySelectorAll('input[type="checkbox"]').forEach((chk) => {
      const box = chk as HTMLInputElement;
      if (box.closest('.mwInput')) return;
      const cap = box.getAttribute('cap') || box.getAttribute('title') || '';
      const label = document.createElement('label');
      label.className = `mwInput checkbox${box.checked ? ' checked' : ''}`;
      label.style.cursor = 'pointer';
      box.style.position = 'absolute';
      box.style.opacity = '0';
      box.style.pointerEvents = 'none';
      const icon = document.createElement('span');
      icon.className = 'icon';
      const txt = document.createElement('span');
      txt.textContent = cap;
      icon.appendChild(txt);
      box.parentNode?.insertBefore(label, box);
      label.appendChild(box);
      label.appendChild(icon);
      box.addEventListener('change', () => {
        label.classList.toggle('checked', box.checked);
      });
    });
  });

  document.querySelectorAll('.donationForm').forEach((formRoot) => {
    const amountBtns = Array.from(formRoot.querySelectorAll('.mwPayment-button[data-value]'));
    const customInput = formRoot.querySelector('#customAmount, input[name="amount"]') as HTMLInputElement | null;
    const recurringChk = formRoot.querySelector('#recurring, input[name="rr_recurring"]') as HTMLInputElement | null;
    const coverChk = formRoot.querySelector('#coverprocessing, input[name="coverprocessing"]') as HTMLInputElement | null;
    const updateDonationSummary = () => {
      const base = parseFloat(customInput?.value || '0') || 0;
      const feeFactor = coverChk?.checked ? 1.03 : 1;
      const total = (base * feeFactor).toFixed(2);
      const hintOff = formRoot.querySelector('.mwPayment-hint.recurring.off') as HTMLElement | null;
      const hintOn = formRoot.querySelector('.mwPayment-hint.recurring.on') as HTMLElement | null;
      formRoot.querySelectorAll('.mwPayment-value.total, .mwPayment-value.amount').forEach((el) => {
        el.textContent = total;
      });
      if (base > 0) {
        if (recurringChk?.checked) {
          if (hintOff) hintOff.style.display = 'none';
          if (hintOn) hintOn.style.display = 'block';
        } else {
          if (hintOff) hintOff.style.display = 'block';
          if (hintOn) hintOn.style.display = 'none';
        }
      }
    };
    amountBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        amountBtns.forEach((b) => b.classList.remove('active', 'selected'));
        btn.classList.add('active', 'selected');
        const val = btn.getAttribute('data-value') || '';
        if (customInput) {
          if (val === 'other') {
            customInput.value = '';
            customInput.focus();
          } else {
            customInput.value = val;
          }
        }
        updateDonationSummary();
      });
    });
    customInput?.addEventListener('input', updateDonationSummary);
    recurringChk?.addEventListener('change', updateDonationSummary);
    coverChk?.addEventListener('change', updateDonationSummary);
  });

  // 9. Testimonial & Photo Carousels
  // 9. Native Slick Carousels (.carouselFour, .carouselTwo, .carouselOne, .logoCarouselOne)
  const w = window as unknown as {
    jQuery?: ((sel: unknown) => { slick: (opts: unknown) => void; length: number });
  };
  const $ = w.jQuery;
  if ($ && typeof ($ as unknown as { fn?: { slick?: unknown } }).fn?.slick === 'function') {
    const SVG_ARROWS: Record<string, string> = {
      'arrow-left-1':
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M24 31L9 16 24 1" fill="none" stroke="#666"/></svg>',
      'arrow-right-1':
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M8 31l15-15L8 1" fill="none" stroke="#666"/></svg>',
      'arrow-left-6':
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><circle cx="15" cy="15" r="14.5" fill="none" stroke="#000"/><path d="M16.854 10.56l-4.51 4.509 4.51 4.509" fill="none" stroke="#000"/></svg>',
      'arrow-right-6':
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30"><circle cx="15" cy="15" r="14.5" fill="none" stroke="#000"/><path d="M13.146 19.44l4.51-4.509-4.51-4.509" fill="none" stroke="#000"/></svg>',
    };
    const mkBtn = (cls: string, label: string, key: string) =>
      `<button class="${cls}" aria-label="${label}" type="button">${SVG_ARROWS[key]}</button>`;

    document.querySelectorAll('.carouselFour .carouselWrap:not(.slick-initialized)').forEach((el) => {
      $(el).slick({
        prevArrow: mkBtn('slick-prev', 'Previous', 'arrow-left-1'),
        nextArrow: mkBtn('slick-next', 'Next', 'arrow-right-1'),
        dots: true,
        arrows: true,
        autoplay: true,
        infinite: true,
        accessibility: false,
        speed: 360,
        autoplaySpeed: 6000,
        centerMode: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        centerPadding: '0',
        responsive: [
          { breakpoint: 991, settings: { slidesToShow: 1, centerPadding: '25%' } },
          { breakpoint: 575, settings: { centerMode: false, slidesToShow: 1 } },
        ],
      });
    });

    document.querySelectorAll('.carouselTwo .carouselWrap:not(.slick-initialized)').forEach((el) => {
      $(el).slick({
        prevArrow: mkBtn('slick-prev', 'Previous', 'arrow-left-1'),
        nextArrow: mkBtn('slick-next', 'Next', 'arrow-right-1'),
        dots: true,
        arrows: true,
        autoplay: true,
        infinite: true,
        accessibility: false,
        speed: 1000,
        autoplaySpeed: 6000,
        centerMode: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        centerPadding: '25.6%',
        responsive: [
          { breakpoint: 991, settings: { centerPadding: '100px' } },
          { breakpoint: 575, settings: { centerPadding: '46px' } },
        ],
      });
    });

    document
      .querySelectorAll(
        '.carouselOne:not(.studentCarousel) .carouselWrap:not(.slick-initialized), .carouselThree .carouselWrap:not(.slick-initialized), .carouselFive .carouselWrap:not(.slick-initialized)'
      )
      .forEach((el) => {
        $(el).slick({
          prevArrow: mkBtn('slick-prev', 'Previous', 'arrow-left-1'),
          nextArrow: mkBtn('slick-next', 'Next', 'arrow-right-1'),
          dots: true,
          arrows: true,
          autoplay: true,
          infinite: true,
          accessibility: false,
          speed: 1000,
          autoplaySpeed: 6000,
          slidesToShow: 3,
          slidesToScroll: 3,
          responsive: [
            { breakpoint: 991, settings: { slidesToShow: 2, slidesToScroll: 2 } },
            { breakpoint: 575, settings: { slidesToShow: 1, slidesToScroll: 1 } },
          ],
        });
      });

    document.querySelectorAll('.logoCarousel .logoCarouselWrap:not(.slick-initialized)').forEach((el) => {
      $(el).slick({
        prevArrow: mkBtn('slick-prev', 'Previous', 'arrow-left-6'),
        nextArrow: mkBtn('slick-next', 'Next', 'arrow-right-6'),
        dots: false,
        arrows: true,
        autoplay: true,
        infinite: true,
        accessibility: false,
        speed: 1000,
        autoplaySpeed: 6000,
        slidesToShow: 6,
        slidesToScroll: 1,
        responsive: [
          { breakpoint: 991, settings: { slidesToShow: 4, slidesToScroll: 1 } },
          { breakpoint: 767, settings: { slidesToShow: 3, slidesToScroll: 1 } },
          { breakpoint: 575, settings: { slidesToShow: 1, slidesToScroll: 1 } },
        ],
      });
    });
  }

  // Homepage Testimonial Carousel ([data-carousel]) — Smooth Slick-style horizontal slide + hover pause + swipe
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
    const track = root.querySelector<HTMLElement>('[data-carousel-track]');
    const slides = Array.from(root.querySelectorAll<HTMLElement>('[data-carousel-slide]'));
    const dots = Array.from(root.querySelectorAll<HTMLElement>('[data-carousel-dot]'));
    const prevBtn = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
    const nextBtn = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
    if (!slides.length) return;
    let current = 0;
    let paused = false;
    let timer = 0;

    const show = (idx: number) => {
      current = (idx + slides.length) % slides.length;
      if (track) {
        track.style.transform = `translate3d(-${current * 100}%, 0, 0)`;
      }
      slides.forEach((s, i) => {
        const isActive = i === current;
        if (!track) s.style.display = isActive ? 'block' : 'none';
        s.classList.toggle('is-active', isActive);
        s.setAttribute('aria-hidden', isActive ? 'false' : 'true');
      });
      dots.forEach((d, i) => d.classList.toggle('slick-active', i === current));
    };

    const restartAutoplay = () => {
      if (timer) window.clearInterval(timer);
      timer = window.setInterval(() => {
        if (!paused) show(current + 1);
      }, 6000);
    };

    show(0);
    restartAutoplay();

    prevBtn?.addEventListener('click', () => {
      show(current - 1);
      restartAutoplay();
    });
    nextBtn?.addEventListener('click', () => {
      show(current + 1);
      restartAutoplay();
    });
    dots.forEach((d, i) =>
      d.addEventListener('click', () => {
        show(i);
        restartAutoplay();
      })
    );
    root.addEventListener('mouseenter', () => {
      paused = true;
    });
    root.addEventListener('mouseleave', () => {
      paused = false;
    });
    let touchStartX = 0;
    root.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.touches[0]?.clientX || 0;
      },
      { passive: true }
    );
    root.addEventListener(
      'touchend',
      (e) => {
        const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX;
        if (Math.abs(dx) > 45) {
          show(dx < 0 ? current + 1 : current - 1);
          restartAutoplay();
        }
      },
      { passive: true }
    );
  });

  // Interactive Styled Calendar Widgets ([data-jb-calendar]) — real List / Month / Week / Day switching, ‹ ›, Today, Detail & .ics Subscribe
  interface CalRow {
    dayHeading: string;
    dateLabel: string;
    isoDate?: string;
    venue?: string;
    items: { time: string; title: string }[];
  }
  const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const escHtml = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  document.querySelectorAll<HTMLElement>('[data-jb-calendar]').forEach((box) => {
    const jsonEl = box.querySelector<HTMLScriptElement>('[data-cal-json]');
    const bodyEl = box.querySelector<HTMLElement>('[data-cal-body]');
    const headingEl = box.querySelector<HTMLElement>('[data-cal-heading]');
    const detailEl = box.querySelector<HTMLElement>('[data-cal-detail]');
    if (!jsonEl || !bodyEl || !headingEl) return;

    let rows: CalRow[] = [];
    try {
      rows = JSON.parse(jsonEl.textContent || '[]');
    } catch {
      return;
    }
    const accent = box.getAttribute('data-cal-accent') || '#D98E10';
    const calTitle = box.getAttribute('data-cal-title') || 'Jiddah Calendar';
    const calId = box.getAttribute('data-jb-calendar') || 'jiddah-calendar';
    const isCompact = box.getAttribute('data-cal-compact') === '1';
    const termMonths = [
      { year: 2027, month: 0 },
      { year: 2027, month: 1 },
      { year: 2027, month: 2 },
      { year: 2027, month: 3 },
    ];
    let view: 'list' | 'month' | 'week' | 'day' = 'list';
    let monthIdx = 0;
    let dayIdx = 0;

    const rowsForMonth = (mIdx: number) => {
      const { year, month } = termMonths[mIdx];
      return rows.filter((row) => {
        if (!row.isoDate) return false;
        const [y, m] = row.isoDate.split('-').map(Number);
        return y === year && m - 1 === month;
      });
    };

    const showDetail = (row: CalRow, item: { time: string; title: string }) => {
      if (!detailEl) return;
      detailEl.hidden = false;
      detailEl.innerHTML = `
        <div class="jb-cal-detail-inner">
          <div class="jb-cal-detail-meta">
            <span class="jb-cal-dot" style="background:${accent};"></span>
            <strong>${escHtml(row.dateLabel)} (${escHtml(row.dayHeading)})</strong>
            <span>&middot; ${escHtml(item.time)}</span>
          </div>
          <p class="jb-cal-detail-title">${escHtml(item.title)}</p>
          ${row.venue ? `<p class="jb-cal-detail-venue"><i class="fas fa-map-marker-alt" aria-hidden="true"></i> ${escHtml(row.venue)}</p>` : ''}
          <button type="button" class="jb-cal-detail-close" aria-label="Close event details">&times;</button>
        </div>
      `;
      detailEl.querySelector('.jb-cal-detail-close')?.addEventListener('click', () => {
        detailEl.hidden = true;
      });
    };

    const renderList = (subset: CalRow[], label: string) => {
      headingEl.textContent = label;
      if (!subset.length) {
        bodyEl.innerHTML = `<div class="jb-cal-empty">No scheduled events in this period. Use ‹ or › to browse Term 1 2027 dates.</div>`;
        return;
      }
      const html = subset
        .map(
          (row, rIdx) => `
          <tr class="jb-cal-day-hdr">
            <th scope="colgroup" colspan="3">
              <div class="jb-cal-day-row"><span>${escHtml(row.dateLabel)}</span><span>${escHtml(row.dayHeading)}</span></div>
            </th>
          </tr>
          ${row.items
            .map(
              (ev, eIdx) => `
            <tr class="jb-cal-event" tabindex="0" data-r="${rIdx}" data-e="${eIdx}">
              <td class="jb-cal-time">${escHtml(ev.time)}</td>
              <td class="jb-cal-dot-cell" aria-hidden="true"><span class="jb-cal-dot" style="background:${accent};"></span></td>
              <td>${escHtml(ev.title)}</td>
            </tr>`
            )
            .join('')}
        `
        )
        .join('');
      bodyEl.innerHTML = `<table class="jb-cal-table"><caption class="_sr-only">${escHtml(calTitle)}</caption><tbody>${html}</tbody></table>`;
      bodyEl.querySelectorAll<HTMLElement>('.jb-cal-event').forEach((tr) => {
        const open = () => {
          const r = subset[Number(tr.dataset.r)];
          const e = r?.items[Number(tr.dataset.e)];
          if (r && e) showDetail(r, e);
        };
        tr.addEventListener('click', open);
        tr.addEventListener('keydown', (ke) => {
          if (ke.key === 'Enter' || ke.key === ' ') {
            ke.preventDefault();
            open();
          }
        });
      });
    };

    const renderMonth = () => {
      const { year, month } = termMonths[monthIdx];
      headingEl.textContent = `${MONTH_NAMES[month]} ${year}`;
      const firstDay = new Date(year, month, 1).getDay();
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      const byDay = new Map<number, { row: CalRow; item: { time: string; title: string } }[]>();
      rows.forEach((row) => {
        if (!row.isoDate) return;
        const [y, m, d] = row.isoDate.split('-').map(Number);
        if (y === year && m - 1 === month) {
          const arr = byDay.get(d) || [];
          row.items.forEach((item) => arr.push({ row, item }));
          byDay.set(d, arr);
        }
      });

      const cells: string[] = [];
      for (let i = 0; i < firstDay; i++) cells.push('<div class="jb-cal-cell jb-cal-cell--pad"></div>');
      for (let d = 1; d <= daysInMonth; d++) {
        const list = byDay.get(d) || [];
        const pills = list
          .map(
            (entry, idx) =>
              `<button type="button" class="jb-cal-pill" style="background:${accent};" data-day="${d}" data-idx="${idx}" title="${escHtml(entry.item.title)}">${escHtml(entry.item.title)}</button>`
          )
          .join('');
        cells.push(
          `<div class="jb-cal-cell${list.length ? ' has-events' : ''}"><span class="jb-cal-num">${d}</span>${pills}</div>`
        );
      }
      bodyEl.innerHTML = `
        <div class="jb-cal-month-head">${DAY_NAMES.map((dn) => `<span>${dn}</span>`).join('')}</div>
        <div class="jb-cal-month-grid">${cells.join('')}</div>
      `;
      bodyEl.querySelectorAll<HTMLButtonElement>('.jb-cal-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          const entry = byDay.get(Number(btn.dataset.day))?.[Number(btn.dataset.idx)];
          if (entry) showDetail(entry.row, entry.item);
        });
      });
    };

    const render = () => {
      if (detailEl) detailEl.hidden = true;
      box.querySelectorAll<HTMLButtonElement>('[data-cal-view]').forEach((b) => {
        const active = b.dataset.calView === view;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (isCompact) {
        const { year, month } = termMonths[monthIdx];
        renderList(rowsForMonth(monthIdx), `${MONTH_NAMES[month]} ${year}`);
        return;
      }
      if (view === 'list') {
        renderList(rows, 'Jan – Apr 2027');
      } else if (view === 'month') {
        renderMonth();
      } else if (view === 'week') {
        const activeRow = rows[dayIdx % rows.length];
        renderList(activeRow ? [activeRow] : [], activeRow ? `Week of ${activeRow.dateLabel}` : 'Term 1 2027');
      } else {
        const activeRow = rows[dayIdx % rows.length];
        renderList(activeRow ? [activeRow] : [], activeRow ? `${activeRow.dateLabel} (${activeRow.dayHeading})` : 'Term 1 2027');
      }
    };

    box.querySelectorAll<HTMLButtonElement>('[data-cal-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextView = btn.dataset.calView as 'list' | 'month' | 'week' | 'day';
        if (nextView) {
          view = nextView;
          render();
        }
      });
    });
    box.querySelector('[data-cal-prev]')?.addEventListener('click', () => {
      if (isCompact) {
        monthIdx = (monthIdx - 1 + termMonths.length) % termMonths.length;
      } else if (view === 'month') {
        monthIdx = (monthIdx - 1 + termMonths.length) % termMonths.length;
      } else if (view === 'week' || view === 'day') {
        dayIdx = (dayIdx - 1 + rows.length) % rows.length;
      } else {
        view = 'month';
        monthIdx = (monthIdx - 1 + termMonths.length) % termMonths.length;
      }
      render();
    });
    box.querySelector('[data-cal-next]')?.addEventListener('click', () => {
      if (isCompact) {
        monthIdx = (monthIdx + 1) % termMonths.length;
      } else if (view === 'month') {
        monthIdx = (monthIdx + 1) % termMonths.length;
      } else if (view === 'week' || view === 'day') {
        dayIdx = (dayIdx + 1) % rows.length;
      } else {
        view = 'month';
        monthIdx = (monthIdx + 1) % termMonths.length;
      }
      render();
    });
    box.querySelector('[data-cal-today]')?.addEventListener('click', () => {
      view = 'list';
      monthIdx = 0;
      dayIdx = 0;
      render();
    });
    box.querySelector('[data-cal-print]')?.addEventListener('click', () => window.print());
    box.querySelector('[data-cal-subscribe]')?.addEventListener('click', () => {
      const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Jiddah Islamic Schools//Term 1 2027//EN'];
      rows.forEach((r, idx) => {
        const dt = (r.isoDate || '2027-02-01').replace(/-/g, '');
        r.items.forEach((it, j) => {
          lines.push(
            'BEGIN:VEVENT',
            `UID:${calId}-${idx}-${j}@jiddahislamicschools.ug`,
            `DTSTART;VALUE=DATE:${dt}`,
            `SUMMARY:${it.title.replace(/,/g, '\\,')}`,
            `LOCATION:${(r.venue || 'Jiddah Islamic Schools, Nsaggu, Wakiso').replace(/,/g, '\\,')}`,
            'END:VEVENT'
          );
        });
      });
      lines.push('END:VCALENDAR');
      const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${calId}.ics`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    // Wire click details on initial SSR rows right away
    render();
  });

  // 10. Video & Student Perspective Modal
  const videoModal = document.getElementById('jbVideoModal');
  const videoEl = document.getElementById('jbModalVideo') as HTMLVideoElement | null;
  const videoTitle = document.getElementById('jbModalTitle');
  const videoDesc = document.getElementById('jbModalDesc');

  const closeVideoModal = () => {
    if (!videoModal) return;
    videoModal.style.display = 'none';
    if (videoEl) {
      videoEl.pause();
      videoEl.removeAttribute('src');
      videoEl.load();
    }
    document.body.classList.remove('_overflow-hidden');
  };

  document.querySelectorAll('.video-popup, [data-video-src]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      if (!videoModal || !videoEl) return;
      const src = trigger.getAttribute('data-video-src') || trigger.getAttribute('href') || 'slot';
      const title = trigger.getAttribute('data-video-title') || trigger.textContent?.trim() || 'Jiddah Islamic Schools Video';
      const summary = trigger.getAttribute('data-video-summary') || '';
      const slotBox = document.getElementById('jbModalSlot');
      if (videoTitle) videoTitle.textContent = title;
      if (videoDesc) videoDesc.textContent = summary;
      if (src === 'slot' || src.startsWith('#')) {
        // No footage yet: show a designed poster slot and never request any media.
        videoEl.removeAttribute('src');
        videoEl.style.display = 'none';
        if (slotBox) slotBox.hidden = false;
        videoModal.style.display = 'flex';
        document.body.classList.add('_overflow-hidden');
        return;
      }
      if (slotBox) slotBox.hidden = true;
      videoEl.style.display = '';
      videoEl.src = src;
      videoModal.style.display = 'flex';
      document.body.classList.add('_overflow-hidden');
      videoEl.play().catch(() => {});
    });
  });

  videoModal?.querySelector('.jb-modal-close')?.addEventListener('click', closeVideoModal);
  videoModal?.addEventListener('click', (e) => {
    if (e.target === videoModal) closeVideoModal();
  });

  // 11. Form & Newsletter Submit + Thank You Modal
  const tyPopup = document.getElementById('request_thankyou');
  const closeThankYouModal = () => {
    if (tyPopup) tyPopup.style.display = 'none';
  };
  tyPopup?.querySelector('.mdCloseB')?.addEventListener('click', closeThankYouModal);
  tyPopup?.addEventListener('click', (e) => {
    if (e.target === tyPopup) closeThankYouModal();
  });

  document.querySelectorAll('form[data-jb-form]:not([data-wa-form]):not([data-orthodox-form]):not([data-custom-form]), main form:not([action="/search"]):not(#pageSearchForm):not([data-wa-form]):not([data-orthodox-form]):not([data-custom-form])').forEach((form) => {
    form.removeAttribute('onsubmit');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formEl = form as HTMLFormElement;
      const statusBox = formEl.querySelector('.mwFormStatus');
      const requiredInputs = Array.from(formEl.querySelectorAll('input[required], textarea[required], select[required]')) as HTMLInputElement[];
      const invalid = requiredInputs.find((inp) => !inp.value.trim());
      if (invalid) {
        invalid.focus();
        if (statusBox) statusBox.textContent = 'Please complete all required fields.';
        return;
      }
      if (statusBox) statusBox.textContent = '';
      formEl.reset();
      formEl.closest('.mdPopupWrap')?.classList.remove('open');
      if (tyPopup) tyPopup.style.display = 'flex';
    });
  });

  // Interior Sidebars (.sidebarOpen / .sidebarClose + active link highlight)
  const currentPath = (window.location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  document.querySelectorAll('.leftMenu a').forEach((a) => {
    const href = (a.getAttribute('href') || '').replace(/\/+$/, '').toLowerCase();
    if (href && href === currentPath) {
      a.classList.add('active');
      a.closest('li')?.classList.add('current', 'active');
    }
  });
  document.querySelectorAll('.sidebarOpen').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.closest('.sidebar')?.querySelector('.sidebarSide')?.classList.toggle('active');
    });
  });
  document.querySelectorAll('.sidebarClose').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      btn.closest('.sidebarSide')?.classList.remove('active');
    });
  });

  // Staff Directory & Popup Modals (.mdPopupWrap)
  document.querySelectorAll('.mdBtn, [data-md-popup], .jbContact-open, .jbContact-open a').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const holder = btn.closest('.jbContact-open') || btn;
      const recipient = holder.getAttribute('rel-title') || '';
      const block = btn.closest('.contentArea, .mwPageBlock');
      const next =
        block?.querySelector('.mdPopupWrap') ||
        block?.nextElementSibling?.querySelector('.mdPopupWrap') ||
        document.querySelector('.mdPopupWrap');
      if (next) {
        if (recipient) {
          const h = next.querySelector('h2, h3, h4, .Caption') as HTMLElement | null;
          if (h && !h.dataset.origTitle) h.dataset.origTitle = h.textContent || 'Contact';
          if (h) h.textContent = `${h.dataset.origTitle} — ${recipient}`;
        }
        next.classList.add('open');
      }
    });
  });
  document.querySelectorAll('.mdPopupWrap .mdClose, .mdPopupWrap').forEach((el) => {
    el.addEventListener('click', (e) => {
      const wrap = el.classList.contains('mdPopupWrap') ? el : el.closest('.mdPopupWrap');
      if (el.classList.contains('mdPopupWrap') && e.target !== wrap) return;
      wrap?.classList.remove('open');
    });
  });

  // Donate payment tabs (.paymentOptionsTabs .tab)
  document.querySelectorAll('.paymentOptionsTabs .tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const wrap = tab.closest('.paymentOptionsTabs');
      wrap?.querySelectorAll('.tab').forEach((t) => t.classList.remove('active', 'selected'));
      tab.classList.add('active', 'selected');
    });
  });

  // Photo Lightbox Modal
  const lbModal = document.getElementById('jbLightboxModal');
  const lbImg = document.getElementById('jbLightboxImg') as HTMLImageElement | null;
  const closeLbModal = () => {
    if (lbModal) lbModal.style.display = 'none';
  };
  document.querySelectorAll('a[data-lightbox-img]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const src = a.getAttribute('data-lightbox-img') || a.getAttribute('href') || '';
      if (lbModal && lbImg && src) {
        lbImg.src = src;
        lbModal.style.display = 'flex';
      }
    });
  });
  lbModal?.querySelector('.jb-lightbox-close')?.addEventListener('click', closeLbModal);
  lbModal?.addEventListener('click', (e) => {
    if (e.target === lbModal) closeLbModal();
  });

  // Calendar Widget toolbar interactions
  document.querySelectorAll('.jb-cal-card').forEach((card) => {
    const titleEl = card.querySelector('.jb-cal-title');
    const viewBtns = card.querySelectorAll('.jb-cal-btn-group:last-of-type .jb-cal-btn');
    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        viewBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    const ranges = ['Aug 30 – Sep 5, 2026', 'Sep 6 – Sep 12, 2026', 'Sep 13 – Sep 19, 2026'];
    let rangeIdx = 0;
    const prev = card.querySelector('[aria-label="Previous week"]');
    const next = card.querySelector('[aria-label="Next week"]');
    const todayBtn = Array.from(card.querySelectorAll('.jb-cal-btn')).find((b) => b.textContent?.trim() === 'Today');
    prev?.addEventListener('click', () => {
      rangeIdx = (rangeIdx - 1 + ranges.length) % ranges.length;
      if (titleEl) titleEl.textContent = ranges[rangeIdx];
    });
    next?.addEventListener('click', () => {
      rangeIdx = (rangeIdx + 1) % ranges.length;
      if (titleEl) titleEl.textContent = ranges[rangeIdx];
    });
    todayBtn?.addEventListener('click', () => {
      rangeIdx = 0;
      if (titleEl) titleEl.textContent = ranges[0];
    });
  });

  // 12. Authentic AOS, ScrollMagic + GSAP Stacking Cards (.imgCardGallery), .two reveal & Smooth Anchor Scroll
  const prefersReducedMotion = document.body.classList.contains('accessibility-reduce-motion');
  const winAnim = window as unknown as {
    AOS?: { init: (opts?: Record<string, unknown>) => void };
    ScrollMagic?: {
      Controller: new () => unknown;
      Scene: new (opts: Record<string, unknown>) => {
        setTween: (el: unknown, vars: Record<string, unknown>) => { addTo: (c: unknown) => { offset: (n: number) => { duration: (d: number) => void } } };
      };
    };
    gsap?: unknown;
    jQuery?: unknown;
  };

  // Exact reference AOS.init() behavior (offset: 120, once: false) — ONLY on intentional [data-aos] blocks (Welcome & Perspectives)
  const aosNodes = Array.from(document.querySelectorAll<HTMLElement>('[data-aos]'));
  if (prefersReducedMotion) {
    aosNodes.forEach((el) => el.classList.add('aos-init', 'aos-animate'));
  } else if (aosNodes.length > 0) {
    aosNodes.forEach((el) => el.classList.add('aos-init'));
    const updateAosOnScroll = () => {
      const triggerLine = window.innerHeight - 120;
      for (const el of aosNodes) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          el.classList.add('aos-animate');
        } else {
          el.classList.remove('aos-animate');
        }
      }
    };
    let aosRaf = 0;
    const scheduleAosCheck = () => {
      if (aosRaf) return;
      aosRaf = requestAnimationFrame(() => {
        aosRaf = 0;
        updateAosOnScroll();
      });
    };
    updateAosOnScroll();
    window.addEventListener('scroll', scheduleAosCheck, { passive: true });
    window.addEventListener('resize', scheduleAosCheck, { passive: true });
  }

  // Exact live ScrollMagic + GSAP stacking card gallery (e.g. /about-jiddah)
  if (!prefersReducedMotion && winAnim.ScrollMagic && winAnim.gsap && typeof winAnim.jQuery === 'function') {
    const $jq = winAnim.jQuery as (sel: unknown, ctx?: unknown) => {
      length: number;
      [idx: number]: HTMLElement;
      addClass: (c: string) => void;
      each: (fn: (idx: number, el: HTMLElement) => void) => void;
      not: (s: unknown) => { css: (props: Record<string, unknown>) => void };
      css: (props: Record<string, unknown>) => void;
      offset: () => { top: number };
      height: () => number;
    };
    const smController = new winAnim.ScrollMagic.Controller();
    const pushBackDistance = 40;

    document.querySelectorAll('.imgCardGallery').forEach((galleryEl) => {
      const $items = $jq('.imgCardGalleryItem', galleryEl);
      if ($items.length < 2) return;
      const lastIndex = $items.length - 1;
      const $firstItem = $jq($items[0]);
      const $lastItem = $jq($items[lastIndex]);
      $firstItem.addClass('first-item');
      $lastItem.addClass('last-item');

      const getHeaderOffset = () => ($jq('.headerWrap').height() || 115) + pushBackDistance;

      const setSticky = () => {
        $items.not($lastItem).css({
          position: 'sticky',
          top: `${getHeaderOffset()}px`,
        });
      };

      const scenes: Array<{
        current: HTMLElement;
        getOffset: () => number;
        getDuration: () => number;
        pushBack?: { offset: (n: number) => { duration: (d: number) => void } };
        pushHidden?: { offset: (n: number) => { duration: (d: number) => void } };
        lastScene?: { offset: (n: number) => { duration: (d: number) => void } };
      }> = [];

      $items.each((index, currentEl) => {
        const $current = $jq(currentEl);
        const $prev = index > 0 ? $jq($items[index - 1]) : null;
        const $prevWrap = $prev ? $jq('.imgCardGalleryItemWrap', $prev) : null;
        const $prevPrev = index > 1 ? $jq($items[index - 2]) : null;
        const $prevPrevWrap = $prevPrev ? $jq('.imgCardGalleryItemWrap', $prevPrev) : null;

        const getOffset = () => {
          if (!$prev) return 0;
          const b = $prev.height();
          const c = $current.offset().top;
          return c - b - getHeaderOffset();
        };
        const getDuration = () => Math.max(1, $current.height());

        let pushBack: { offset: (n: number) => { duration: (d: number) => void } } | undefined;
        let pushHidden: { offset: (n: number) => { duration: (d: number) => void } } | undefined;
        let lastScene: { offset: (n: number) => { duration: (d: number) => void } } | undefined;

        if (index !== lastIndex && $prev && $prevWrap && $prevWrap.length) {
          pushBack = new winAnim.ScrollMagic!.Scene({
            triggerHook: 0,
            offset: getOffset(),
            duration: getDuration(),
            reverse: true,
          })
            .setTween($prevWrap, { opacity: 0.5, scale: 0.95, y: -pushBackDistance })
            .addTo(smController);
        }

        if ($prevPrev && $prevPrevWrap && $prevPrevWrap.length) {
          pushHidden = new winAnim.ScrollMagic!.Scene({
            triggerHook: 0,
            offset: getOffset(),
            duration: getDuration() / 3,
            reverse: true,
          })
            .setTween($prevPrevWrap, { opacity: 0 })
            .addTo(smController);
        }

        if (index === lastIndex && $prev && $prevWrap && $prevWrap.length) {
          lastScene = new winAnim.ScrollMagic!.Scene({
            triggerHook: 0,
            offset: getOffset() + getDuration() / 3,
            duration: getDuration() / 2,
            reverse: true,
          })
            .setTween($prevWrap, { opacity: 0, scale: 0.95, y: -pushBackDistance })
            .addTo(smController);
        }

        scenes.push({ current: currentEl, getOffset, getDuration, pushBack, pushHidden, lastScene });
      });

      setSticky();

      let resizeTimer: number | null = null;
      window.addEventListener('resize', () => {
        if (resizeTimer) window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          scenes.forEach((s) => {
            s.current.style.position = '';
            s.current.style.top = '';
          });
          scenes.forEach((s) => {
            s.pushBack?.offset(s.getOffset()).duration(s.getDuration());
            s.pushHidden?.offset(s.getOffset()).duration(s.getDuration() / 3);
            s.lastScene?.offset(s.getOffset() + s.getDuration() / 2.5).duration(s.getDuration() / 2.5);
          });
          setSticky();
        }, 250);
      });
    });
  }

  // .two scroll active class (matches script.js illyal)
  const checkTwoReveals = () => {
    document.querySelectorAll('.two').forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top < window.innerHeight - 150) el.classList.add('active');
      else el.classList.remove('active');
    });
  };
  window.addEventListener('scroll', checkTwoReveals, { passive: true });
  checkTwoReveals();

  // Smooth #anchor scroll with fixed header offset (matches script.js scrollToAnchor)
  const scrollToHashId = (id: string) => {
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    const headerOffset = window.innerWidth < 1300 ? 80 : 142;
    const y = target.getBoundingClientRect().top + window.scrollY - headerOffset - 50;
    window.scrollTo({ top: Math.max(0, y), behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };
  if (window.location.hash && window.location.hash.length > 1) {
    window.setTimeout(() => scrollToHashId(window.location.hash.slice(1)), 120);
  }
  document.querySelectorAll<HTMLAnchorElement>('a[href*="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';
      if (href === '#' || href.startsWith('#!')) return;
      try {
        const u = new URL(link.href, window.location.origin);
        if (u.pathname === window.location.pathname && u.origin === window.location.origin && u.hash.length > 1) {
          const targetId = u.hash.slice(1);
          if (document.getElementById(targetId)) {
            e.preventDefault();
            scrollToHashId(targetId);
          }
        }
      } catch {}
    });
  });

  // 13. Timed Promotional Popups (.popupAdv — e.g. /alumni newsletter & /performing-visual-arts scholarship)
  const popupAdvEl = document.querySelector('.popupAdv') as HTMLElement | null;
  const closeAdvPopups: Array<() => void> = [];
  if (popupAdvEl) {
    const slugKey = (window.location.pathname.replace(/\/+$/, '') || 'home').replace(/[^a-z0-9]/gi, '_').toLowerCase();
    const cookieName = `jb_popup_${slugKey}`;
    const delaySec = parseInt(document.querySelector('.popupAdvEdTime .Container')?.textContent?.trim() || '', 10);
    const delayMs = Number.isFinite(delaySec) && delaySec >= 0 ? delaySec * 1000 : 3000;
    const expiryDays = parseInt(document.querySelector('.popupAdvEdCookies .Container')?.textContent?.trim() || '', 10);
    const persistDays = Number.isFinite(expiryDays) && expiryDays > 0 ? expiryDays : 7;

    const getPopupCookie = (name: string) => {
      const prefix = `${name}=`;
      for (const raw of document.cookie.split(';')) {
        const c = raw.trim();
        if (c.startsWith(prefix)) return c.slice(prefix.length);
      }
      return '';
    };
    const setPopupCookie = (name: string, val: string, days: number) => {
      const d = new Date();
      d.setTime(d.getTime() + days * 86400000);
      document.cookie = `${name}=${val};expires=${d.toUTCString()};path=/`;
    };
    const openAdvPopup = () => {
      document.body.classList.add('popupAdv-active');
      popupAdvEl.style.display = 'block';
      window.requestAnimationFrame(() => popupAdvEl.classList.add('active'));
    };
    const closeAdvPopup = () => {
      document.body.classList.remove('popupAdv-active');
      popupAdvEl.classList.remove('active');
      window.setTimeout(() => {
        if (!popupAdvEl.classList.contains('active')) popupAdvEl.style.display = 'none';
      }, 240);
      setPopupCookie(cookieName, 'closed', persistDays);
    };
    closeAdvPopups.push(closeAdvPopup);

    popupAdvEl.querySelectorAll('.popupAdvClose, .popupAdvOverlay').forEach((closer) => {
      closer.addEventListener('click', (e) => {
        e.preventDefault();
        closeAdvPopup();
      });
    });
    document.querySelectorAll('.popupAdvEdBtn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openAdvPopup();
      });
    });
    document.querySelectorAll('.popupAdvEdReset').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        document.cookie = `${cookieName}=;expires=Thu, 01 Jan 1970 00:00:01 GMT;path=/`;
      });
    });

    if (getPopupCookie(cookieName) !== 'closed') {
      window.setTimeout(openAdvPopup, delayMs);
    }
  }

  // 14. Global Escape & Keyboard activation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideMegaMenus();
      closeVideoModal();
      closeThankYouModal();
      closeLbModal();
      closeMobileMenu();
      closeAdvPopups.forEach((fn) => fn());
    }
  });
}
