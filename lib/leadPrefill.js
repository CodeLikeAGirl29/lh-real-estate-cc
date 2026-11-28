// Hands context from anywhere on the site (Hero CMA form, CMA estimator,
// blog callouts) to the Contact form, which is mounted on the page already.
// A custom event reaches the live form; sessionStorage covers navigation
// from another page (e.g. a blog post -> /#contact).

const KEY = "lead_prefill";
const EVENT = "lead:prefill";

export function prefillLead({ message, subject, source }) {
  const detail = { message: message || "", subject: subject || "", source: source || "contact" };
  try {
    sessionStorage.setItem(KEY, JSON.stringify(detail));
  } catch {}
  window.dispatchEvent(new CustomEvent(EVENT, { detail }));
}

export function readStoredPrefill() {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export const LEAD_PREFILL_EVENT = EVENT;
