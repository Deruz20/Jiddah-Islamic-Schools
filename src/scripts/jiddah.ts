export function initJiddah(): void {
  const tyPopup = document.getElementById('request_thankyou');
  document.querySelectorAll<HTMLFormElement>('form[data-orthodox-form]').forEach((form) => {
    form.noValidate = true;
    const status = form.querySelector<HTMLElement>('.mwFormStatus');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fields = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea'));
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
}
