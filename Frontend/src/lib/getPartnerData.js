import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { fetchPartnerDocumentBySlug } from "./fetchPartnerDocument";
import { normalizePartnerDocument } from "./normalizePartnerData";
import {
  findPartnerPdbVariantSlugsOnView,
  getPreferredPartnerTabSlug,
} from "./partners/partnerPdb";
import { logStrapiMissingOrigin, logStrapiRecoverable } from "./strapiApiLog";

const OP = "getPartnerData";

/**
 * Load a Partner page by public URL segment.
 * Matches a Partner collection `slug`, or a legacy PDB tab slug on a shared document.
 *
 * @param {string} routeSlug
 */
export const getPartnerData = cache(async (routeSlug = "") => {
  if (!resolveStrapiOriginFromEnv()) {
    logStrapiMissingOrigin(OP);
    return null;
  }

  const segment = typeof routeSlug === "string" ? routeSlug.trim() : "";
  if (!segment) return null;

  const doc = await fetchPartnerDocumentBySlug(segment);
  if (!doc) return null;

  const docSlug = typeof doc.slug === "string" ? doc.slug.trim() : "";
  const view = normalizePartnerDocument(doc, "", docSlug || segment);

  const variants = findPartnerPdbVariantSlugsOnView(view);
  const pdbVariantSlug = variants.includes(segment)
    ? segment
    : getPreferredPartnerTabSlug(view);

  if (!view.banner && !(view.blocks?.length > 0)) {
    logStrapiRecoverable(OP, "empty_document", { routeSlug: segment });
    return null;
  }

  return {
    ...view,
    slug: docSlug || segment,
    pdbVariantSlug,
  };
});
