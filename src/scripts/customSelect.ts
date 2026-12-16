export function enhanceCustomSelects(root: ParentNode = document): void {
  const selects = Array.from(root.querySelectorAll<HTMLSelectElement>('select:not([data-native-select])'));
  if (!selects.length) return;

  const closeAll = (except?: HTMLElement) => {
    document.querySelectorAll<HTMLElement>('.jbSelect.open').forEach((el) => {
      if (el !== except) {
        el.classList.remove('open');
        el.querySelector<HTMLButtonElement>('.jbSelectTrigger')?.setAttribute('aria-expanded', 'false');
      }
    });
  };

  if (!(window as unknown as Record<string, boolean>).__jbSelectGlobalBound) {
    (window as unknown as Record<string, boolean>).__jbSelectGlobalBound = true;
    document.addEventListener('click', (e) => {
      if (!(e.target as HTMLElement)?.closest('.jbSelect')) closeAll();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll();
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
    chevSpan.innerHTML =
      '<svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="3.5,6 8,10.5 12.5,6"/></svg>';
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
        item.innerHTML = `<span class="jbSelectOptLabel">${opt.textContent || ''}</span>${
          isSelected
            ? '<svg class="jbSelectCheck" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3.2,8.5 6.5,11.8 13,4.5"/></svg>'
            : ''
        }`;
        item.addEventListener('click', () => {
          if (opt.disabled) return;
          sel.selectedIndex = idx;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          syncUI();
          closeAll();
          trigger.focus();
        });
        menu.appendChild(item);
      });
    };

    trigger.addEventListener('click', () => {
      if (sel.disabled) return;
      const willOpen = !wrap.classList.contains('open');
      closeAll(wrap);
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

    // Keep custom trigger synced when parent <form> resets or native select changes
    sel.addEventListener('change', syncUI);
    sel.closest('form')?.addEventListener('reset', () => requestAnimationFrame(syncUI));
    sel.closest('[data-jb-fee-calc]')?.addEventListener('jb-select-sync', syncUI);

    // Ensure native required validation scrolls to / highlights custom trigger nicely
    sel.addEventListener('invalid', () => {
      trigger.classList.add('is-invalid');
      trigger.focus();
    });
    sel.addEventListener('change', () => trigger.classList.remove('is-invalid'));

    syncUI();
  });
}
