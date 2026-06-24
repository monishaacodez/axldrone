import { cache } from "react";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import { fetchProductDocumentBySlug } from "./fetchProductDocumentBySlug";
import { normalizeProductDocument } from "./normalizeProduct";
import { logStrapiMissingOrigin, logStrapiRecoverable } from "./strapiApiLog";

const OP = "getProductBySlug";

/**
 * @param {string} slug
 */
export const getProductBySlug = cache(async (slug) => {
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
  const doc = await fetchProductDocumentBySlug(trimmed);
  if (!doc) return null;

  const view = normalizeProductDocument(doc, trimmed);
  if (!view.slug && !view.title && !(view.blocks?.length > 0)) {
    logStrapiRecoverable(OP, "empty_document", { slug: trimmed });
    return null;
  }
  return view;
});
