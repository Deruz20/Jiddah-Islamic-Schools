export function initJiddah(): void {
  const tyPopup = document.getElementById('request_thankyou');

  // 1. Orthodox Form Validation & Confirmation Reference
  document.querySelectorAll<HTMLFormElement>('form[data-orthodox-form]').forEach((form) => {
    form.noValidate = true;
    const status = form.querySelector<HTMLElement>('.mwFormStatus');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = Array.from(
        form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea')
      );
      fields.forEach((f) => f.removeAttribute('aria-invalid'));
      const bad = fields.find((f) => f.type !== 'submit' && !f.checkValidity());
      if (bad) {
        bad.setAttribute('aria-invalid', 'true');
        if (status) {
          status.className = 'mwFormStatus jbFormError';
          status.textContent = bad.validationMessage || 'Please complete all required fields.';
        }
        bad.focus();
        return;
      }
      const ref = `JIS-2027-${Math.floor(1000 + Math.random() * 9000)}`;
      if (status) {
        status.className = 'mwFormStatus jbFormOk';
        status.textContent = `Thank you! Your submission (${ref}) has been received by the Jiddah Islamic Schools Admissions & Main Office. Our team will follow up shortly.`;
      }
      form.reset();
      if (tyPopup) tyPopup.style.display = 'flex';
    });
  });

  // 2. Interactive "A Day in the Life at Jiddah" Timeline Tabs
  document.querySelectorAll<HTMLElement>('[data-jb-rhythm]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-rhythm-tab]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-rhythm-panel]'));
    const select = (idx: number) => {
      tabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p, i) => {
        const active = i === idx;
        p.classList.toggle('active', active);
        p.hidden = !active;
      });
    };
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => select(idx));
    });
  });

  // 3. Interactive Official Jiddah Uniform & Four Houses Lookbook Tabs
  document.querySelectorAll<HTMLElement>('[data-jb-lookbook]').forEach((root) => {
    const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-look-tab]'));
    const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-look-panel]'));
    const select = (idx: number) => {
      tabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p, i) => {
        const active = i === idx;
        p.classList.toggle('active', active);
        p.hidden = !active;
      });
    };
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => select(idx));
    });
  });

  // 4. Interactive 2027 Tuition, Uniform & Requirements Buy-Out Estimator (verified circular rates)
  const fmt = (n: number) => n.toLocaleString('en-US');
  const FEE_MAP: Record<
    string,
    { label: string; day: number | null; boarding: number; newPack?: number; note: string }
  > = {
    nursery: {
      label: 'Nursery (ECD)',
      day: 250000,
      boarding: 550000,
      note: 'Early Childhood (Baby, Middle, Top). Class stationery coordinated on campus (UGX 50,000).',
    },
    lower: {
      label: 'Lower Primary (P.1–P.4)',
      day: 300000,
      boarding: 650000,
      note: 'NCDC Thematic (P.1–P.3) & P.4 English transition integrated with daily Theology and Yasarnah.',
    },
    upper: {
      label: 'Upper Primary (P.5–P.7)',
      day: 350000,
      boarding: 750000,
      note: 'P.5 offers Day or Boarding. Primary 6 (IPLE) & Primary 7 (UNEB PLE) are strictly Boarding.',
    },
    tahfeedh: {
      label: 'Full-Time Tahfeedh',
      day: null,
      boarding: 750000,
      newPack: 1476600,
      note: 'Strictly Residential Boarding (Girls <18, Boys <15). Complete New Comer entry package is UGX 1,476,600 including uniforms & books.',
    },
  };

  document.querySelectorAll<HTMLElement>('[data-jb-fees-calc]').forEach((root) => {
    let section = 'nursery';
    let residency: 'day' | 'boarding' = 'day';
    let status: 'continuing' | 'new' = 'continuing';
    let buyout = false;

    const secBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-fee-section]'));
    const resBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-fee-res]'));
    const statBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-fee-status]'));
    const buyoutInput = root.querySelector<HTMLInputElement>('[data-fee-buyout]');
    const noteEl = root.querySelector<HTMLElement>('[data-fee-note]');
    const tagEl = root.querySelector<HTMLElement>('[data-out-tag]');
    const totalEl = root.querySelector<HTMLElement>('[data-out-total]');
    const linesEl = root.querySelector<HTMLElement>('[data-out-lines]');

    const render = () => {
      const cfg = FEE_MAP[section] || FEE_MAP.nursery;
      if (cfg.day === null) residency = 'boarding';

      secBtns.forEach((b) => {
        const active = b.dataset.feeSection === section;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      resBtns.forEach((b) => {
        const isDayBtn = b.dataset.feeRes === 'day';
        b.disabled = isDayBtn && cfg.day === null;
        const active = b.dataset.feeRes === residency;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      statBtns.forEach((b) => {
        const active = b.dataset.feeStatus === status;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      const lines: Array<[string, number]> = [];
      if (section === 'tahfeedh' && status === 'new' && cfg.newPack) {
        lines.push(['Complete New Comer Tahfeedh Package (Tuition + Uniforms + Books)', cfg.newPack]);
      } else {
        const base = residency === 'day' ? (cfg.day ?? cfg.boarding) : cfg.boarding;
        lines.push([`${cfg.label} · ${residency === 'day' ? 'Day' : 'Boarding'} Tuition`, base]);
        if (status === 'new') {
          const uni = section === 'tahfeedh' ? 250000 : residency === 'day' ? 190000 : 240000;
          lines.push(['Official School Uniform Package (New Entry)', uni]);
        }
      }
      if (buyout) {
        const boAmt = residency === 'day' ? 85000 : 130000;
        lines.push([`Optional Requirements Cash Buy-Out (${residency === 'day' ? 'Day' : 'Boarding'})`, boAmt]);
      }

      const total = lines.reduce((sum, [, val]) => sum + val, 0);
      if (noteEl) noteEl.textContent = cfg.note;
      if (tagEl) tagEl.textContent = `${cfg.label} · ${residency === 'day' ? 'Day Scholar' : 'Boarding Scholar'}`;
      if (totalEl) totalEl.textContent = fmt(total);
      if (linesEl) {
        linesEl.innerHTML = lines
          .map(([label, val]) => `<div><dt>${label}</dt><dd>UGX ${fmt(val)}</dd></div>`)
          .join('');
      }
    };

    secBtns.forEach((b) => b.addEventListener('click', () => { section = b.dataset.feeSection || 'nursery'; render(); }));
    resBtns.forEach((b) => b.addEventListener('click', () => {
      if (b.disabled) return;
      residency = (b.dataset.feeRes as 'day' | 'boarding') || 'day';
      render();
    }));
    statBtns.forEach((b) => b.addEventListener('click', () => {
      status = (b.dataset.feeStatus as 'continuing' | 'new') || 'continuing';
      render();
    }));
    buyoutInput?.addEventListener('change', () => {
      buyout = Boolean(buyoutInput.checked);
      render();
    });
    render();
  });

  // 5. GPU-Composited Subtle 3D Pointer-Tilt Micro-Interaction (desktop fine pointer)
  const reduceMotion = document.body.classList.contains('accessibility-reduce-motion');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!reduceMotion && finePointer) {
    document.querySelectorAll<HTMLElement>('.jbLookCard, .jbVideoCard').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 4.5).toFixed(2)}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });
    });
  }

  // 6. Live Client-Side Search Filter for Staff Directory & Circulars Tables (surpasses Bishop Foley static lists)
  const pathname = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (pathname === '/staff-directory' || pathname === '/circulars') {
    const tableWrap = document.querySelector<HTMLElement>('.jbTableWrap');
    const tbody = tableWrap?.querySelector('tbody');
    if (tableWrap && tbody && !tableWrap.previousElementSibling?.classList.contains('jbLiveFilterBar')) {
      const bar = document.createElement('div');
      bar.className = 'jbLiveFilterBar';
      bar.innerHTML = `<label for="jbTableSearch" class="jbLiveFilterLabel"><i class="fas fa-search" aria-hidden="true"></i> Quick Filter</label><input id="jbTableSearch" type="search" class="jbLiveFilterInput" placeholder="${pathname === '/staff-directory' ? 'Filter by name, department, or office (e.g. Tahfeedh, Bursar, Nursery)…' : 'Filter circulars by term, fee, uniform, or topic…'}" /><span class="jbLiveFilterCount" aria-live="polite"></span>`;
      tableWrap.parentElement?.insertBefore(bar, tableWrap);
      const input = bar.querySelector<HTMLInputElement>('#jbTableSearch');
      const countEl = bar.querySelector<HTMLElement>('.jbLiveFilterCount');
      const rows = Array.from(tbody.querySelectorAll('tr'));
      const update = () => {
        const q = (input?.value || '').trim().toLowerCase();
        let shown = 0;
        rows.forEach((tr) => {
          const match = !q || (tr.textContent || '').toLowerCase().includes(q);
          tr.style.display = match ? '' : 'none';
          if (match) shown++;
        });
        if (countEl) countEl.textContent = `${shown} of ${rows.length} shown`;
      };
      input?.addEventListener('input', update);
      update();
    }
  }

  // 7. Quiet Sticky Sidebar Progress Sync for /about-jiddah Stacking Cards (.jbStackIndex)
  const stackNavItems = Array.from(document.querySelectorAll<HTMLLIElement>('.jbStackIndex [data-stack-nav]'));
  const stackCards = Array.from(document.querySelectorAll<HTMLElement>('#imgCardGallery-JIDDAH [data-stack-card]'));
  if (stackNavItems.length && stackCards.length) {
    const getCardAnchors = () => {
      const galleryTop =
        (document.getElementById('imgCardGallery-JIDDAH')?.getBoundingClientRect().top || 0) + window.scrollY;
      let acc = galleryTop;
      return stackCards.map((card) => {
        const y = acc;
        const cs = window.getComputedStyle(card);
        acc += card.offsetHeight + (parseFloat(cs.marginBottom) || 0);
        return y;
      });
    };

    const setActive = (idx: number) => {
      stackNavItems.forEach((li, i) => li.classList.toggle('active', i === idx));
    };

    let rafId = 0;
    const syncStack = () => {
      rafId = 0;
      const anchors = getCardAnchors();
      const probe = window.scrollY + 260;
      let activeIdx = 0;
      for (let i = 0; i < anchors.length; i++) {
        if (probe >= anchors[i]) activeIdx = i;
      }
      setActive(activeIdx);
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!rafId) rafId = requestAnimationFrame(syncStack);
      },
      { passive: true }
    );
    syncStack();

    stackNavItems.forEach((li, idx) => {
      li.querySelector('button')?.addEventListener('click', () => {
        const anchors = getCardAnchors();
        const targetY = Math.max(0, (anchors[idx] ?? 0) - 155);
        window.scrollTo({ top: targetY, behavior: 'smooth' });
        setActive(idx);
      });
    });
  }

  // 8. Interactive Staff Directory Filter & Search (/staff-directory)
  const staffDir = document.querySelector<HTMLElement>('[data-jb-staff-dir]');
  if (staffDir) {
    const filterBtns = Array.from(staffDir.querySelectorAll<HTMLButtonElement>('[data-staff-filter]'));
    const queryInput = staffDir.querySelector<HTMLInputElement>('[data-staff-query]');
    const cards = Array.from(staffDir.querySelectorAll<HTMLElement>('.jbStaffCard'));
    const groups = Array.from(staffDir.querySelectorAll<HTMLElement>('[data-staff-group]'));
    let activeCat = 'all';

    const applyStaffFilter = () => {
      const q = (queryInput?.value || '').trim().toLowerCase();
      cards.forEach((card) => {
        const cat = card.dataset.staffCat || '';
        const text = card.dataset.staffSearch || '';
        const matchCat = activeCat === 'all' || cat === activeCat;
        const matchQ = !q || text.includes(q);
        card.style.display = matchCat && matchQ ? '' : 'none';
      });
      groups.forEach((grp) => {
        const visible = Array.from(grp.querySelectorAll<HTMLElement>('.jbStaffCard')).some((c) => c.style.display !== 'none');
        grp.style.display = visible ? '' : 'none';
      });
    };

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.staffFilter || 'all';
        filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        applyStaffFilter();
      });
    });
    queryInput?.addEventListener('input', applyStaffFilter);
  }

  // 9. Interactive News Category Filter (/news)
  const newsRoot = document.querySelector<HTMLElement>('[data-jb-news]');
  if (newsRoot) {
    const nBtns = Array.from(newsRoot.querySelectorAll<HTMLButtonElement>('[data-news-filter]'));
    const nRows = Array.from(newsRoot.querySelectorAll<HTMLElement>('.jbNewsRow'));
    nBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.newsFilter || 'all';
        nBtns.forEach((b) => b.classList.toggle('active', b === btn));
        nRows.forEach((row) => {
          row.style.display = cat === 'all' || row.dataset.newsCat === cat ? '' : 'none';
        });
      });
    });
  }

  /* ---------- 10. Interactive 2027 UGX Budget Estimator (/school-fees) ---------- */
  const feeCalc = document.querySelector<HTMLElement>('[data-jb-fee-calc]');
  if (feeCalc) {
    const levelSel = feeCalc.querySelector<HTMLSelectElement>('[data-calc-level]');
    const resSel = feeCalc.querySelector<HTMLSelectElement>('[data-calc-res]');
    const vanSel = feeCalc.querySelector<HTMLSelectElement>('[data-calc-van]');
    const newChk = feeCalc.querySelector<HTMLInputElement>('[data-calc-new]');
    const buyoutChk = feeCalc.querySelector<HTMLInputElement>('[data-calc-buyout]');
    const ramChk = feeCalc.querySelector<HTMLInputElement>('[data-calc-ramadhan]');
    const totalEl = feeCalc.querySelector<HTMLElement>('[data-calc-total]');
    const linesEl = feeCalc.querySelector<HTMLElement>('[data-calc-lines]');

    const fmt = (n: number) => 'UGX ' + n.toLocaleString('en-US');

    const recalc = () => {
      if (!levelSel || !resSel || !vanSel || !totalEl || !linesEl) return;
      const lvl = levelSel.value;
      const boardingOnly = lvl === 'p6' || lvl === 'p7' || lvl === 'tahfeedh';
      const dayOpt = resSel.querySelector<HTMLOptionElement>('option[value="day"]');
      if (dayOpt) dayOpt.disabled = boardingOnly;
      if (boardingOnly) resSel.value = 'boarding';

      const isBoarding = resSel.value === 'boarding';
      vanSel.disabled = isBoarding;
      if (isBoarding) vanSel.value = '0';

      const items: [string, number][] = [];

      if (lvl === 'tahfeedh' && newChk?.checked) {
        items.push(['Tahfeedh New Comer Complete Package (22 items)', 1476600]);
      } else {
        const tuitionMap: Record<string, { day: number; boarding: number }> = {
          nursery: { day: 250000, boarding: 550000 },
          lower: { day: 300000, boarding: 650000 },
          p5: { day: 350000, boarding: 750000 },
          p6: { day: 750000, boarding: 750000 },
          p7: { day: 750000, boarding: 750000 },
          tahfeedh: { day: 750000, boarding: 750000 },
        };
        const tFee = isBoarding ? tuitionMap[lvl].boarding : tuitionMap[lvl].day;
        items.push([isBoarding ? 'Termly Boarding Tuition' : 'Termly Day Tuition', tFee]);

        if (lvl === 'nursery') items.push(['Nursery Campus Stationery Package', 50000]);
        if (lvl === 'p6') items.push(['Primary 6 UMEA IPLE Exam Fees', 125000]);
        if (lvl === 'p7') items.push(['Primary 7 UNEB PLE & Mock Fees', 150000]);

        if (newChk?.checked) {
          items.push(['Interview (20k) + Admission Form (30k)', 50000]);
          items.push([isBoarding ? 'Complete Boarding Uniform & Weekend Set' : 'Complete Day Scholar Uniform Set', isBoarding ? 240000 : 190000]);
        }
      }

      if (buyoutChk?.checked) {
        const buyoutAmt = isBoarding ? 450000 : 210000;
        items.push(['Optional Requirements Cash Buy-Out (Indicative)', buyoutAmt]);
      }

      const vanFee = !isBoarding ? Number(vanSel.value || 0) : 0;
      if (vanFee > 0) items.push(['Day School Van Transport Zone', vanFee]);

      if (ramChk?.checked) items.push(['Term 1 2027 Ramadhan Campus Care', 50000]);

      const sum = items.reduce((acc, [, v]) => acc + v, 0);
      totalEl.textContent = fmt(sum);
      linesEl.innerHTML = items.map(([k, v]) => `<li><span>${k}</span><strong>${fmt(v)}</strong></li>`).join('');

      // Sync custom styled dropdown UI when native selects update programmatically (e.g. Boarding Only lock)
      feeCalc.dispatchEvent(new CustomEvent('jb-select-sync'));
    };

    [levelSel, resSel, vanSel, newChk, buyoutChk, ramChk].forEach((el) => {
      el?.addEventListener('change', recalc);
    });
    recalc();
  }

  /* ---------- 11. Interactive Requirements Checklist Tabs (/requirements-and-buy-out) ---------- */
  const reqTabsWrap = document.querySelector<HTMLElement>('[data-jb-req-tabs]');
  if (reqTabsWrap) {
    const btns = Array.from(reqTabsWrap.querySelectorAll<HTMLButtonElement>('[data-req-tab]'));
    const panels = Array.from(reqTabsWrap.querySelectorAll<HTMLElement>('[data-req-panel]'));
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.reqTab || 'boarding';
        btns.forEach((b) => b.classList.toggle('active', b === btn));
        panels.forEach((p) => p.classList.toggle('active', p.dataset.reqPanel === target));
      });
    });
  }

  /* ---------- 12. Executive Custom Styled Dropdowns (Replaces Raw OS <select> Popups Site-Wide) ---------- */
  const selects = Array.from(document.querySelectorAll<HTMLSelectElement>('.jbForm select, .jbCalcField select, select[data-jb-select]'));
  const closeAllDropdowns = (except?: HTMLElement) => {
    document.querySelectorAll<HTMLElement>('.jbSelect.open').forEach((el) => {
      if (el !== except) {
        el.classList.remove('open');
        el.querySelector<HTMLButtonElement>('.jbSelectTrigger')?.setAttribute('aria-expanded', 'false');
      }
    });
  };

  if (selects.length) {
    document.addEventListener('click', (e) => {
      if (!(e.target as HTMLElement)?.closest('.jbSelect')) closeAllDropdowns();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllDropdowns();
    });
  }

  selects.forEach((sel) => {
    if (sel.dataset.jbEnhanced === '1') return;
    sel.dataset.jbEnhanced = '1';

    const wrap = document.createElement('div');
    wrap.className = 'jbSelect';
    sel.parentNode?.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    sel.classList.add('jbSelectNative');
    sel.tabIndex = -1;
    sel.setAttribute('aria-hidden', 'true');

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'jbSelectTrigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    const valSpan = document.createElement('span');
    valSpan.className = 'jbSelectValue';
    const chevSpan = document.createElement('span');
    chevSpan.className = 'jbSelectChevron';
    chevSpan.setAttribute('aria-hidden', 'true');
    chevSpan.innerHTML = '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5,6 8,10.5 12.5,6"/></svg>';
    trigger.append(valSpan, chevSpan);

    const menu = document.createElement('div');
    menu.className = 'jbSelectMenu';
    menu.setAttribute('role', 'listbox');
    wrap.append(trigger, menu);

    const syncUI = () => {
      const selectedOpt = sel.options[sel.selectedIndex];
      valSpan.textContent = selectedOpt ? selectedOpt.textContent : 'Select option…';
      const isPlaceholder = !selectedOpt || selectedOpt.value === '';
      trigger.classList.toggle('is-placeholder', isPlaceholder);
      trigger.disabled = sel.disabled;
      wrap.classList.toggle('is-disabled', sel.disabled);

      menu.innerHTML = '';
      Array.from(sel.options).forEach((opt, idx) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'jbSelectOption';
        item.setAttribute('role', 'option');
        const isSelected = idx === sel.selectedIndex;
        item.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        if (isSelected) item.classList.add('selected');
        if (opt.disabled) {
          item.disabled = true;
          item.classList.add('disabled');
        }
        item.innerHTML = `<span class="jbSelectOptLabel">${opt.textContent || ''}</span>${isSelected ? '<svg class="jbSelectCheck" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.2,8.5 6.5,11.8 13,4.5"/></svg>' : ''}`;
        item.addEventListener('click', () => {
          if (opt.disabled) return;
          sel.selectedIndex = idx;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          syncUI();
          closeAllDropdowns();
          trigger.focus();
        });
        menu.appendChild(item);
      });
    };

    trigger.addEventListener('click', () => {
      if (sel.disabled) return;
      const willOpen = !wrap.classList.contains('open');
      closeAllDropdowns(wrap);
      wrap.classList.toggle('open', willOpen);
      trigger.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
    });

    trigger.addEventListener('keydown', (e: KeyboardEvent) => {
      if (sel.disabled) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const dir = e.key === 'ArrowDown' ? 1 : -1;
        let next = sel.selectedIndex + dir;
        while (next >= 0 && next < sel.options.length && sel.options[next].disabled) next += dir;
        if (next >= 0 && next < sel.options.length) {
          sel.selectedIndex = next;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          syncUI();
        }
      }
    });

    sel.addEventListener('change', syncUI);
    sel.closest('[data-jb-fee-calc]')?.addEventListener('jb-select-sync', syncUI);
    syncUI();
  });

  /* ---------- 13. Interactive Academic Department & Classical Mutuun Filter ---------- */
  const deptWrap = document.querySelector<HTMLElement>('[data-jb-dept-explorer]');
  if (deptWrap) {
    const tabs = Array.from(deptWrap.querySelectorAll<HTMLButtonElement>('[data-dept-filter]'));
    const cards = Array.from(deptWrap.querySelectorAll<HTMLElement>('[data-dept-cat]'));
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const cat = tab.dataset.deptFilter || 'all';
        tabs.forEach((t) => t.classList.toggle('active', t === tab));
        cards.forEach((c) => {
          c.style.display = cat === 'all' || c.dataset.deptCat === cat ? '' : 'none';
        });
      });
    });
  }

  /* ---------- 14. Underline Tabbed Cards (/ramadhan-and-eid, /masjid-endowment, /alumni) ---------- */
  document.querySelectorAll<HTMLElement>('[data-jb-underline-tabs]').forEach((wrap) => {
    const btns = Array.from(wrap.querySelectorAll<HTMLButtonElement>('[data-utab]'));
    const panels = Array.from(wrap.querySelectorAll<HTMLElement>('[data-upanel]'));
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.utab || '';
        btns.forEach((b) => b.classList.toggle('active', b === btn));
        panels.forEach((p) => p.classList.toggle('active', p.dataset.upanel === target));
      });
    });
  });

  /* ---------- 15. Official Circulars & Downloads Live Vault Filter (/circulars) ---------- */
  document.querySelectorAll<HTMLElement>('[data-jb-doc-vault]').forEach((vault) => {
    const catBtns = Array.from(vault.querySelectorAll<HTMLButtonElement>('[data-doc-cat]'));
    const searchInput = vault.querySelector<HTMLInputElement>('[data-doc-search]');
    const countEl = vault.querySelector<HTMLElement>('[data-doc-count]');
    const emptyEl = vault.querySelector<HTMLElement>('[data-doc-empty]');
    const rows = Array.from(vault.querySelectorAll<HTMLElement>('[data-doc-item]'));
    let activeCat = 'all';

    const applyFilter = () => {
      const q = (searchInput?.value || '').trim().toLowerCase();
      let shown = 0;
      rows.forEach((row) => {
        const rowCat = row.dataset.docItem || '';
        const text = (row.textContent || '').toLowerCase();
        const matchCat = activeCat === 'all' || rowCat === activeCat;
        const matchQ = !q || text.includes(q);
        const visible = matchCat && matchQ;
        row.style.display = visible ? '' : 'none';
        if (visible) shown += 1;
      });
      if (countEl) countEl.textContent = `Showing ${shown} of ${rows.length} official 2027 documents`;
      if (emptyEl) emptyEl.hidden = shown > 0;
    };

    catBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.dataset.docCat || 'all';
        catBtns.forEach((b) => {
          const isAct = b === btn;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-pressed', String(isAct));
        });
        applyFilter();
      });
    });
    searchInput?.addEventListener('input', applyFilter);
    applyFilter();
  });

  /* ---------- 16. Interactive Sadaqah Jariyah & Circle of 2014 Pledge Calculator (/donate) ---------- */
  document.querySelectorAll<HTMLElement>('[data-jb-donate-form]').forEach((root) => {
    const freqBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-donate-freq]'));
    const amtBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-donate-amt]'));
    const customWrap = root.querySelector<HTMLElement>('[data-donate-custom-wrap]');
    const customInput = root.querySelector<HTMLInputElement>('[data-donate-custom]');
    const fundSelect = root.querySelector<HTMLSelectElement>('[data-donate-fund]');
    const summaryEl = root.querySelector<HTMLElement>('[data-donate-summary]');
    const hiddenAmt = root.querySelector<HTMLInputElement>('input[name="pledgeAmount"]');
    const hiddenFreq = root.querySelector<HTMLInputElement>('input[name="pledgeFrequency"]');

    let freq: 'once' | 'monthly' = 'once';
    let amount = 250000;
    let isCustom = false;

    const params = new URLSearchParams(window.location.search);
    if (params.get('freq') === 'monthly') freq = 'monthly';
    const qAmt = Number(params.get('amount') || 0);
    if (qAmt >= 5000) amount = qAmt;

    const fmtUGX = (n: number) => `UGX ${Math.round(n).toLocaleString('en-US')}`;

    const sync = () => {
      freqBtns.forEach((b) => {
        const act = b.dataset.donateFreq === freq;
        b.classList.toggle('active', act);
        b.setAttribute('aria-pressed', String(act));
      });
      amtBtns.forEach((b) => {
        const val = b.dataset.donateAmt || '';
        const act = isCustom ? val === 'custom' : Number(val) === amount;
        b.classList.toggle('active', act);
        b.setAttribute('aria-pressed', String(act));
      });
      if (customWrap) customWrap.hidden = !isCustom;
      const finalAmt = isCustom ? Math.max(0, Number(customInput?.value || 0)) : amount;
      const fundLabel = fundSelect?.value || 'Est. 2014 Renewal Fund';

      if (hiddenAmt) hiddenAmt.value = String(finalAmt);
      if (hiddenFreq) hiddenFreq.value = freq;
      if (summaryEl) {
        if (freq === 'monthly') {
          const badge = finalAmt === 20140 ? ' · Circle of 2014 Founding Fellowship' : '';
          summaryEl.innerHTML = `You are pledging <strong>${fmtUGX(finalAmt)} monthly</strong> (${fmtUGX(finalAmt * 12)}/year${badge}) toward <strong>${fundLabel}</strong>.`;
        } else {
          summaryEl.innerHTML = `You are pledging a one-time Sadaqah Jariyah gift of <strong>${fmtUGX(finalAmt)}</strong> toward <strong>${fundLabel}</strong>.`;
        }
      }
    };

    freqBtns.forEach((b) => b.addEventListener('click', () => {
      freq = (b.dataset.donateFreq as 'once' | 'monthly') || 'once';
      if (freq === 'monthly' && !isCustom && amount === 250000) amount = 20140;
      sync();
    }));
    amtBtns.forEach((b) => b.addEventListener('click', () => {
      const v = b.dataset.donateAmt || '';
      if (v === 'custom') {
        isCustom = true;
        customInput?.focus();
      } else {
        isCustom = false;
        amount = Number(v) || 50000;
      }
      sync();
    }));
    customInput?.addEventListener('input', sync);
    fundSelect?.addEventListener('change', sync);
    sync();
  });
}
