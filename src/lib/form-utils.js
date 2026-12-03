/**
 * Shared Form Validation & Submission Feedback Utilities
 */

export function setFieldError(formEl, fieldName, message) {
  const wrapper = formEl.querySelector(`[data-field="${fieldName}"]`);
  if (!wrapper) return;
  const errEl = wrapper.querySelector('.field__error');
  wrapper.classList.toggle('field--error', Boolean(message));
  if (errEl) {
    errEl.textContent = message || '';
  }
}

export function clearFormErrors(formEl) {
  formEl.querySelectorAll('.field').forEach((wrapper) => {
    wrapper.classList.remove('field--error');
    const errEl = wrapper.querySelector('.field__error');
    if (errEl) errEl.textContent = '';
  });
}

export function showFormStatus(statusEl, type, htmlContent) {
  if (!statusEl) return;
  statusEl.className = `form-status is-visible form-status--${type}`;
  statusEl.innerHTML = htmlContent;
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
}

export function isValidPhone(phone) {
  const digits = String(phone).replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

export function persistInquiryLocally(storageKey, record) {
  try {
    const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
    existing.push({ ...record, submittedAt: new Date().toISOString() });
    localStorage.setItem(storageKey, JSON.stringify(existing.slice(-20)));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}
