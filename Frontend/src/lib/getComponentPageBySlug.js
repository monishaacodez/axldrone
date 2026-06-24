import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { fetchComponentPageDocumentBySlug } from "./fetchComponentPageDocumentBySlug";
import { normalizeComponentPageDocument } from "./normalizeProduct";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import { logStrapiMissingOrigin, logStrapiRecoverable } from "./strapiApiLog";

const OP = "getComponentPageBySlug";

/**
 * @param {string} slug
 */
export const getComponentPageBySlug = cache(async (slug) => {
  markStrapiPublishedRead();
  if (!resolveStrapiOriginFromEnv()) {
    logStrapiMissingOrigin(OP);
    return null;
  }
  if (!slug || typeof slug !== "string") {
    logStrapiRecoverable(OP, "empty_slug", { slug });
    return null;
  }

  const trimmed = slug.trim().toLowerCase();
  const doc = await fetchComponentPageDocumentBySlug(trimmed);
  if (!doc) return null;

  const view = normalizeComponentPageDocument(doc, trimmed);
  if (!view.slug && !view.title && !(view.blocks?.length > 0)) {
    logStrapiRecoverable(OP, "empty_document", { slug: trimmed });
    return null;
  }
  return view;
});
