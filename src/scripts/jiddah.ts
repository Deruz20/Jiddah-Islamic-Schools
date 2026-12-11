import { WHATSAPP } from '../data/navigation';

/** Jiddah-specific behaviour layered on the template scripts: WhatsApp-handoff forms with real validation. */
function buildMessage(form: HTMLFormElement): string {
  const kind = form.dataset.waForm || 'inquiry';
  const lines: string[] = [`Assalamu alaikum — ${kind.replace(/-/g, ' ')} from the Jiddah website:`];
  new FormData(form).forEach((value, key) => {
    const v = String(value).trim();
    if (!v || key === 'consent') return;
    const field = form.elements.namedItem(key) as HTMLElement | null;
    const label = field?.getAttribute('data-label') || field?.getAttribute('title') || key.replace(/[-_]/g, ' ');
    lines.push(`• ${label}: ${v}`);
  });
  return lines.join('\n');
}

function initWaForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-wa-form]').forEach((form) => {
    form.noValidate = true;
    const status = form.querySelector<HTMLElement>('.mwFormStatus') || (() => {
      const d = document.createElement('div'); d.className = 'mwFormStatus'; d.setAttribute('aria-live', 'polite'); form.prepend(d); return d;
    })();
    const fieldsets = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea'));
    const clear = () => fieldsets.forEach((f) => { f.removeAttribute('aria-invalid'); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clear();
      const bad = fieldsets.find((f) => f.type !== 'submit' && !f.checkValidity());
      if (bad) {
        bad.setAttribute('aria-invalid', 'true');
        status.className = 'mwFormStatus jbFormError';
        status.textContent = bad.validationMessage || 'Please complete the highlighted field.';
        bad.focus();
        return;
      }
      const url = `${WHATSAPP.href}?text=${encodeURIComponent(buildMessage(form))}`;
      status.className = 'mwFormStatus jbFormOk';
      status.innerHTML = `Almost done — <a href="${url}" target="_blank" rel="noopener noreferrer">tap here to send this to the Principal’s WhatsApp (${WHATSAPP.display})</a>. Your details are only sent when you press Send in WhatsApp.`;
      window.open(url, '_blank', 'noopener');
    });
  });
}

export function initJiddah(): void {
  initWaForms();
}
