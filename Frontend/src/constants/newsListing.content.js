/**
 * Static fallback for News listing/detail when Strapi is unavailable.
 */

import {
  getAllDetailSlugs,
  getDetailBySlug,
  isValidDetailSlug,
} from "@/components/content-listing/listingUtils";

export const NEWS_CATEGORIES = [{ value: "all", label: "All" }];

export const NEWS_FEATURED = [];

export const NEWS_POSTS = [];

export const NEWS_DATA = {
  banner: { title: "News", lead: "", image: "", imageAlt: "" },
  featured: NEWS_FEATURED,
  posts: NEWS_POSTS,
  categories: NEWS_CATEGORIES,
  listing: { sectionTitle: "Latest news", defaultCategory: "all" },
  slider: { sectionTitle: "Latest Posts" },
  blocks: [],
};

export function getNewsPostBySlug(slug) {
  return getDetailBySlug(slug, NEWS_DATA, NEWS_DATA);
}

export function getAllNewsSlugs() {
  return getAllDetailSlugs(NEWS_DATA, NEWS_DATA);
}

export function isValidNewsSlug(slug) {
  return isValidDetailSlug(slug, NEWS_DATA, NEWS_DATA);
}

export function getNewsCategoryLabel(value) {
  return NEWS_CATEGORIES.find((item) => item.value === value)?.label ?? value;
}
