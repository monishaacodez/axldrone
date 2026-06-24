import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { fetchIndustryDocumentBySlug } from "./fetchIndustryDocument";
import { normalizeIndustryDocument } from "./normalizeIndustry";
import { logStrapiMissingOrigin, logStrapiRecoverable } from "./strapiApiLog";

const OP = "getIndustryBySlug";

/**
 * @param {string} slug
 */
export const getIndustryBySlug = cache(async (slug) => {
  if (!resolveStrapiOriginFromEnv()) {
    logStrapiMissingOrigin(OP);
    return null;
  }
  if (!slug || typeof slug !== "string") {
    logStrapiRecoverable(OP, "empty_slug", { slug });
    return null;
  }

  const trimmed = slug.trim().toLowerCase();
  if (!trimmed) return null;

  const doc = await fetchIndustryDocumentBySlug(trimmed);
  if (!doc) return null;

  const view = normalizeIndustryDocument(doc);
  if (!view?.slug && !view?.title && !(view?.blocks?.length > 0)) {
    logStrapiRecoverable(OP, "empty_document", { slug: trimmed });
    return null;
  }
  return view;
});

