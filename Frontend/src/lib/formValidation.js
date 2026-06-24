const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function trim(value, max = 500) {
  const s = value == null ? "" : String(value).trim();
  if (!s) return "";
  return s.length > max ? s.slice(0, max) : s;
}

export function isValidEmail(value) {
  const s = trim(value, 254);
  return Boolean(s) && EMAIL_RE.test(s);
}

export function isValidPhone(value) {
  const digits = String(value ?? "").replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15;
}

/**
 * @param {Record<string, unknown>} payload
 * @returns {string} Error message or empty string if valid.
 */
export function validateCareerApplicationPayload(payload) {
  if (!trim(payload.fullName)) return "Full name is required.";
  if (!trim(payload.qualification)) return "Qualification is required.";
  if (!trim(payload.experience)) return "Work experience is required.";
  if (!isValidEmail(payload.email)) return "Enter a valid email address.";
  if (!isValidPhone(payload.mobile)) return "Mobile must be 8–15 digits.";
  if (!payload.consent) return "Please accept the privacy consent to continue.";
  if (!payload.resumeFile) return "Please upload your resume.";
  return "";
}

/**
 * @param {Record<string, unknown>} payload
 * @returns {string}
 */
export function validateSupportDownloadPayload(payload) {
  if (!trim(payload.name)) return "Name is required.";
  if (!isValidEmail(payload.email)) return "Enter a valid email address.";
  if (!isValidPhone(payload.mobile)) return "Mobile must be 8–15 digits.";
  return "";
}
