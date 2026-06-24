import { cache } from "react";
import {
  DEFAULT_ABOUT_SLUG,
  fetchAllAboutSlugs,
} from "./fetchAllAboutSlugs";
import { fetchAboutBySlug } from "./fetchAboutBySlug";
import { normalizeAboutData } from "./normalizeAboutData";

/**
 * @param {string} slug
 */
export const getAboutBySlug = cache(async (slug) => {
  const needle = (slug || "").trim();
  if (!needle) return null;

  const doc = await fetchAboutBySlug(needle);
  if (!doc) return null;

  const view = normalizeAboutData(doc);
  if (!view.slug) {
    view.slug =
      typeof doc.slug === "string" && doc.slug.trim() ? doc.slug.trim() : needle;
  }
  return view;
});

export const getDefaultAboutSlug = cache(async () => {
  const slugs = await fetchAllAboutSlugs();
  if (!slugs.length) return null;
  if (slugs.includes(DEFAULT_ABOUT_SLUG)) return DEFAULT_ABOUT_SLUG;
  return slugs[0];
});

export async function getAllAboutSlugs() {
  return fetchAllAboutSlugs();
}

/**
 * @param {string} slug
 */
export async function isValidAboutSlug(slug) {
  const view = await getAboutBySlug(slug);
  return Boolean(view);
}
