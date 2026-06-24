/** Add to quote buttons — click opens the inquiry popup (no style rules). */
export const INQUIRY_QUOTE_TRIGGER_CLASS = "open-inquiry-quote";

const INQUIRY_MODAL_LINKS = new Set([
  "#request-quote",
  "#inquiry-quote",
  "#contact-inquiry",
  "#inquiry",
]);

const INQUIRY_BUTTON_TEXT = /request\s*a\s*quote/i;

/**
 * @param {{ actionIntent?: string, link?: string, text?: string } | null | undefined} item
 */
export function isInquiryModalAction(item) {
  if (!item || typeof item !== "object") return false;
  if (item.actionIntent === "inquiry-modal") return true;

  const link = typeof item.link === "string" ? item.link.trim().toLowerCase() : "";
  if (INQUIRY_MODAL_LINKS.has(link)) return true;

  const label = typeof item.text === "string" ? item.text.trim() : "";
  if (!INQUIRY_BUTTON_TEXT.test(label)) return false;

  if (!link || link === "#") return true;
  if (link === "/contact" || link === "/contact/") return true;

  return false;
}

/**
 * Keeps existing action classes; adds the popup trigger class only.
 * @param {Record<string, unknown> | null | undefined} action
 */
export function withInquiryQuoteTrigger(action) {
  if (!action || typeof action !== "object" || !isInquiryModalAction(action)) {
    return action;
  }

  const firstClass = [
    typeof action.firstClass === "string" ? action.firstClass.trim() : "",
    INQUIRY_QUOTE_TRIGGER_CLASS,
  ]
    .filter(Boolean)
    .join(" ");

  return {
    ...action,
    firstClass,
    link: "#",
  };
}
