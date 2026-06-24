/**
 * Top-of-page CMS fields shared with Rent a Drone (metaKeywords, customCss, extraSeoHead).
 *
 * @param {Record<string, unknown> | null | undefined} doc
 */
export function extractPageHeadFields(doc) {
  if (!doc || typeof doc !== "object") {
    return {
      metaKeywords: "",
      customCss: "",
      extraSeoHead: "",
    };
  }

  const seo =
    doc.seo && typeof doc.seo === "object" ? /** @type {Record<string, unknown>} */ (doc.seo) : null;
  const extraFromSeo =
    seo && typeof seo.extraSeoHead === "string" ? seo.extraSeoHead.trim() : "";
  const extraFromRoot =
    typeof doc.extraSeoHead === "string" ? doc.extraSeoHead.trim() : "";

  return {
    metaKeywords:
      typeof doc.metaKeywords === "string" ? doc.metaKeywords.trim() : "",
    customCss: typeof doc.customCss === "string" ? doc.customCss.trim() : "",
    extraSeoHead: extraFromSeo || extraFromRoot,
  };
}

/**
 * @param {{ metaKeywords?: string, customCss?: string, extraSeoHead?: string, additionalSeo?: { jsonLD?: string, headMarkup?: string } } | null | undefined} view
 */
export function resolveExtraSeoHeadFromView(view) {
  const seo =
    view?.seo && typeof view.seo === "object"
      ? /** @type {Record<string, unknown>} */ (view.seo)
      : null;
  const fromSeo =
    seo && typeof seo.extraSeoHead === "string" ? seo.extraSeoHead.trim() : "";
  const base =
    fromSeo ||
    (typeof view?.extraSeoHead === "string" ? view.extraSeoHead.trim() : "");
  const fromAdditional = [];

  const additional = view?.additionalSeo;
  if (additional && typeof additional === "object") {
    const jsonLD =
      typeof additional.jsonLD === "string" ? additional.jsonLD.trim() : "";
    if (jsonLD) {
      fromAdditional.push(
        jsonLD.startsWith("<script")
          ? jsonLD
          : `<script type="application/ld+json">${jsonLD}</script>`,
      );
    }
    const headMarkup =
      typeof additional.headMarkup === "string"
        ? additional.headMarkup.trim()
        : "";
    if (headMarkup) fromAdditional.push(headMarkup);
  }

  return [base, ...fromAdditional].filter(Boolean).join("\n");
}
