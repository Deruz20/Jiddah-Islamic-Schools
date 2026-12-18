import {
  getSchoolWhatsAppHref,
  querySchoolAgentAssistant,
  sanitizeChatText,
  type AssistantLink,
} from './schoolAgentClient';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  confidence?: string;
  links?: AssistantLink[];
  followUps?: string[];
}

export function initFloatingDock(): void {
  const root = document.getElementById('jiddahFloatingDockRoot');
  if (!root || root.dataset.bound === 'true') return;
  root.dataset.bound = 'true';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pathname = window.location.pathname || '/';

  const stackEl = document.getElementById('jiddahFloatingDock');
  const aiPopover = document.getElementById('jiddah-ai-popover');
  const deskPopover = document.getElementById('jiddah-desk-popover');
  const speedDial = document.getElementById('jdSpeedDial');
  const channelsBtn = document.getElementById('jiddahChannelsBtn');
  const aiOrbBtn = document.getElementById('jiddahAiOrbBtn');
  const backToTopBtn = document.getElementById('jdBackToTopBtn');
  const openDeskBtn = document.getElementById('jdOpenDeskBtn');

  const aiCloseBtn = document.getElementById('jdAiCloseBtn');
  const aiResetBtn = document.getElementById('jdAiResetBtn');
  const aiExpandBtn = document.getElementById('jdAiExpandBtn');
  const aiHeaderSub = document.getElementById('jdAiHeaderSub');
  const aiBody = document.getElementById('jdAiBody');
  const aiWelcome = document.getElementById('jdAiWelcome');
  const aiThread = document.getElementById('jdAiThread');
  const aiMessagesEl = document.getElementById('jdAiMessages');
  const aiTypingEl = document.getElementById('jdAiTyping');
  const aiFollowUpsEl = document.getElementById('jdAiFollowUps');
  const aiWaStrip = document.getElementById('jdAiWaStrip');
  const aiWaLink = document.getElementById('jdAiWaLink') as HTMLAnchorElement | null;
  const aiForm = document.getElementById('jdAiForm') as HTMLFormElement | null;
  const aiInput = document.getElementById('jiddah-agent-input') as HTMLInputElement | null;
  const aiSendBtn = document.getElementById('jdAiSendBtn') as HTMLButtonElement | null;

  const deskCloseBtn = document.getElementById('jdDeskCloseBtn');
  const deskForm = document.getElementById('jdDeskForm') as HTMLFormElement | null;
  const deskInput = document.getElementById('jiddah-desk-input') as HTMLInputElement | null;
  const deskSendBtn = document.getElementById('jdDeskSendBtn') as HTMLButtonElement | null;
  const deskWaPill = document.getElementById('jdDeskWaPill') as HTMLAnchorElement | null;
  const speedWaLink = document.getElementById('jdSpeedWaLink') as HTMLAnchorElement | null;

  // Set contextual WhatsApp URLs without changing storage/cookies
  const defaultWaUrl = getSchoolWhatsAppHref(pathname);
  if (deskWaPill) deskWaPill.href = defaultWaUrl;
  if (speedWaLink) speedWaLink.href = defaultWaUrl;

  let activePopover: 'ai' | 'desk' | null = null;
  let channelsExpanded = false;
  let sending = false;
  let hiddenByScroll = false;
  let mobileNavOpen = document.documentElement.getAttribute('data-mobile-nav-open') === 'true';
  let messages: ChatMessage[] = [];

  function syncDockVisibility(): void {
    const isHiddenOnMobile =
      mobileNavOpen ||
      activePopover !== null ||
      (hiddenByScroll && !channelsExpanded);
    stackEl?.classList.toggle('is-hidden-mobile', isHiddenOnMobile);
    stackEl?.classList.toggle('is-popover-open-mobile', activePopover !== null);
    stackEl?.classList.toggle('is-nav-open', mobileNavOpen);
    stackEl?.setAttribute('data-floating-hidden', String(isHiddenOnMobile));
  }

  function syncPopoverState(): void {
    const aiOpen = activePopover === 'ai';
    const deskOpen = activePopover === 'desk';

    aiPopover?.classList.toggle('is-open', aiOpen);
    aiPopover?.setAttribute('aria-hidden', String(!aiOpen));
    aiOrbBtn?.classList.toggle('is-active', aiOpen);
    aiOrbBtn?.setAttribute('aria-expanded', String(aiOpen));

    deskPopover?.classList.toggle('is-open', deskOpen);
    deskPopover?.setAttribute('aria-hidden', String(!deskOpen));

    speedDial?.classList.toggle('is-open', channelsExpanded);
    speedDial?.setAttribute('aria-hidden', String(!channelsExpanded));
    channelsBtn?.classList.toggle('is-active', channelsExpanded || deskOpen);
    channelsBtn?.setAttribute('aria-expanded', String(channelsExpanded || deskOpen));

    syncDockVisibility();
  }

  function closeAll(): void {
    activePopover = null;
    channelsExpanded = false;
    syncPopoverState();
  }

  function renderMessages(): void {
    const hasMsgs = messages.length > 0;
    if (aiWelcome) aiWelcome.hidden = hasMsgs;
    if (aiThread) aiThread.hidden = !hasMsgs;
    if (aiHeaderSub) aiHeaderSub.hidden = !hasMsgs;
    if (aiResetBtn) aiResetBtn.hidden = !hasMsgs;
    if (aiWaStrip) aiWaStrip.hidden = !hasMsgs;

    if (!aiMessagesEl || !aiFollowUpsEl) return;

    aiMessagesEl.innerHTML = messages
      .map((msg) => {
        const confHtml =
          msg.role === 'assistant' && msg.confidence
            ? `<div class="jd-msg-conf">${escapeHtml(msg.confidence)}</div>`
            : '';
        const linksHtml =
          msg.links && msg.links.length > 0
            ? `<div class="jd-msg-links">${msg.links
                .map((l) =>
                  l.external
                    ? `<a href="${escapeHtml(l.href)}" target="_blank" rel="noopener noreferrer" class="jd-msg-link">${escapeHtml(l.label)} ↗</a>`
                    : `<a href="${escapeHtml(l.href)}" class="jd-msg-link">${escapeHtml(l.label)} ↗</a>`
                )
                .join('')}</div>`
            : '';

        return `
          <div class="jd-msg-wrap jd-msg-wrap--${msg.role}">
            ${confHtml}
            <div class="jd-msg-bubble jd-msg-bubble--${msg.role}">
              <p>${escapeHtml(msg.text)}</p>
              ${linksHtml}
            </div>
          </div>
        `;
      })
      .join('');

    const lastAssistant = [...messages].reverse().find((m) => m.role === 'assistant');
    if (!sending && lastAssistant?.followUps && lastAssistant.followUps.length > 0) {
      aiFollowUpsEl.innerHTML = lastAssistant.followUps
        .map(
          (chip) =>
            `<button type="button" class="jd-followup-chip" data-jd-prompt="${escapeHtml(chip)}">${escapeHtml(chip)}</button>`
        )
        .join('');
    } else {
      aiFollowUpsEl.innerHTML = '';
    }

    const lastUser = [...messages].reverse().find((m) => m.role === 'user');
    if (aiWaLink && lastUser) {
      aiWaLink.href = getSchoolWhatsAppHref(
        pathname,
        `Assalamu Alaikum Jiddah Admissions (${pathname}) — continuing from Jiddah Assistant. Question: "${sanitizeChatText(lastUser.text, 320)}"`
      );
    }

    if (aiBody) {
      window.setTimeout(() => {
        aiBody.scrollTo({ top: aiBody.scrollHeight, behavior: reducedMotion ? 'auto' : 'smooth' });
      }, 40);
    }
  }

  async function sendAiPrompt(rawText: string): Promise<void> {
    const cleaned = sanitizeChatText(rawText, 400);
    if (!cleaned || sending) return;

    messages.push({ role: 'user', text: cleaned });
    if (aiInput) aiInput.value = '';
    if (aiSendBtn) aiSendBtn.disabled = true;
    sending = true;
    if (aiTypingEl) aiTypingEl.hidden = false;
    renderMessages();

    const reply = await querySchoolAgentAssistant(cleaned, pathname);
    sending = false;
    if (aiTypingEl) aiTypingEl.hidden = true;
    messages.push({
      role: 'assistant',
      text: reply.text,
      confidence: reply.confidence,
      links: reply.links,
      followUps: reply.followUps,
    });
    renderMessages();
    if (aiInput && aiSendBtn) aiSendBtn.disabled = !aiInput.value.trim();
  }

  // Dock button bindings
  channelsBtn?.addEventListener('click', () => {
    if (activePopover === 'desk') {
      activePopover = null;
    } else {
      activePopover = null;
      channelsExpanded = !channelsExpanded;
    }
    syncPopoverState();
  });

  aiOrbBtn?.addEventListener('click', () => {
    channelsExpanded = false;
    activePopover = activePopover === 'ai' ? null : 'ai';
    syncPopoverState();
    if (activePopover === 'ai') {
      window.setTimeout(() => aiInput?.focus({ preventScroll: true }), 140);
    }
  });

  openDeskBtn?.addEventListener('click', () => {
    channelsExpanded = false;
    activePopover = 'desk';
    syncPopoverState();
    window.setTimeout(() => deskInput?.focus({ preventScroll: true }), 140);
  });

  backToTopBtn?.addEventListener('click', () => {
    closeAll();
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  aiCloseBtn?.addEventListener('click', closeAll);
  deskCloseBtn?.addEventListener('click', closeAll);

  aiResetBtn?.addEventListener('click', () => {
    messages = [];
    renderMessages();
    aiInput?.focus();
  });

  aiExpandBtn?.addEventListener('click', () => {
    const wide = aiPopover?.classList.toggle('is-wide');
    aiExpandBtn.setAttribute('aria-pressed', String(Boolean(wide)));
  });

  aiInput?.addEventListener('input', () => {
    if (aiSendBtn) aiSendBtn.disabled = !aiInput.value.trim() || sending;
  });

  deskInput?.addEventListener('input', () => {
    if (deskSendBtn) deskSendBtn.disabled = !deskInput.value.trim();
  });

  aiForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (aiInput) void sendAiPrompt(aiInput.value);
  });

  deskForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!deskInput) return;
    const cleaned = sanitizeChatText(deskInput.value, 400);
    if (!cleaned) return;
    const url = getSchoolWhatsAppHref(pathname, `Assalamu Alaikum Jiddah Admissions (${pathname}): ${cleaned}`);
    window.open(url, '_blank', 'noopener,noreferrer');
    deskInput.value = '';
    if (deskSendBtn) deskSendBtn.disabled = true;
    closeAll();
  });

  root.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const promptBtn = target.closest<HTMLElement>('[data-jd-prompt]');
    if (promptBtn?.dataset.jdPrompt) {
      void sendAiPrompt(promptBtn.dataset.jdPrompt);
      return;
    }
    if (target.closest('[data-jd-close-link]')) {
      closeAll();
    }
  });

  // Scroll listener (auto-hide on mobile downward scroll + reveal Back-to-Top > 420px)
  let lastY = Math.max(0, window.scrollY || 0);
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      const y = Math.max(0, window.scrollY || 0);
      const delta = y - lastY;
      if (backToTopBtn) backToTopBtn.hidden = y <= 420;
      if (y <= 80) {
        hiddenByScroll = false;
      } else if (delta > 12) {
        hiddenByScroll = true;
        channelsExpanded = false;
      } else if (delta < -12) {
        hiddenByScroll = false;
      }
      lastY = y;
      ticking = false;
      syncPopoverState();
    });
  };
  if (backToTopBtn) backToTopBtn.hidden = lastY <= 420;
  window.addEventListener('scroll', onScroll, { passive: true });

  // Hide dock cleanly whenever mobile nav drawer opens
  const syncMobileNav = () => {
    const isNav = document.documentElement.getAttribute('data-mobile-nav-open') === 'true';
    mobileNavOpen = isNav;
    if (isNav) {
      activePopover = null;
      channelsExpanded = false;
    }
    syncPopoverState();
  };
  const mo = new MutationObserver(syncMobileNav);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-mobile-nav-open'] });
  window.addEventListener('jiddah:mobile-nav-change', syncMobileNav);

  // Outside click & Escape closes active popovers/speed-dial
  const onDocPointer = (e: MouseEvent | TouchEvent) => {
    if (!activePopover && !channelsExpanded) return;
    if (!root.contains(e.target as Node)) closeAll();
  };
  document.addEventListener('mousedown', onDocPointer);
  document.addEventListener('touchstart', onDocPointer, { passive: true });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (activePopover || channelsExpanded)) closeAll();
  });

  syncPopoverState();
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
