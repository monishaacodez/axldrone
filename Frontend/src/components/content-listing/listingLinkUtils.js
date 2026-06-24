export function normalizeListingHref(href) {
  if (typeof href !== "string") return "";
  const trimmed = href.trim();
  if (!trimmed) return "";
  return trimmed.replace(/\/+$/, "") || trimmed;
}

export function isExternalListingHref(href, detailHref) {
  const cardHref = normalizeListingHref(href);
  if (!cardHref) return false;
  if (/^https?:\/\//i.test(cardHref)) return true;

  const detail = normalizeListingHref(detailHref);
  return Boolean(detail && cardHref !== detail);
}

/**
 * Matches news-detail: external links open in a new tab unless explicitly false.
 */
export function shouldOpenListingInNewTab({ href, detailHref, openInNewTab }) {
  if (!isExternalListingHref(href, detailHref)) return false;
  if (openInNewTab === false) return false;
  return true;
}
