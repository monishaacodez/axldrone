import { cache } from "react";
import { fetchAllPageSlugs } from "./fetchAllPageSlugs";
import { fetchPageBySlug } from "./fetchPageBySlug";
import { normalizePageData } from "./normalizePageData";
import { markStrapiPublishedRead } from "./strapiPublishedRead";

/**
 * @param {string} slug — exact slug from the URL (not transformed).
 */
export const getPageBySlug = cache(async (slug) => {
  markStrapiPublishedRead();
  const needle = typeof slug === "string" ? slug.trim() : "";
  if (!needle) return null;

  const doc = await fetchPageBySlug(needle);
  if (!doc) return null;

  const view = normalizePageData(doc);
  if (!view.slug) {
    view.slug =
      typeof doc.slug === "string" && doc.slug.trim() ? doc.slug.trim() : needle;
  }
  return view;
});

export async function getAllPageSlugs() {
  return fetchAllPageSlugs();
}

/**
 * @param {string} slug
 */
export async function isValidPageSlug(slug) {
  const view = await getPageBySlug(slug);
  return Boolean(view?.slug);
}
