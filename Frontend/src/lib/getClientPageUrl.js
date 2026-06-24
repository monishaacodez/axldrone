/**
 * Current browser page URL (client only).
 * @returns {string}
 */
export function getClientPageUrl() {
  if (typeof window === "undefined") return "";
  return window.location.href;
}
