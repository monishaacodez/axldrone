/**
 * Strapi read caching aligned with time-based ISR (`isrRevalidate.js`).
 * Stale-while-revalidate: serve cached JSON/HTML, refresh in background after TTL.
 * Optional: Strapi webhook → /api/revalidate for instant updates.
 */

import { ISR_REVALIDATE_SECONDS } from "./isrRevalidate";

export const STRAPI_CACHE_FALLBACK_SECONDS = ISR_REVALIDATE_SECONDS;

export const STRAPI_TAG_ALL = "strapi";

export const STRAPI_TAG_GLOBAL = "strapi-global";
export const STRAPI_TAG_HOME = "strapi-home";
export const STRAPI_TAG_TEAM = "strapi-team";
export const STRAPI_TAG_CONTACT = "strapi-contact";
export const STRAPI_TAG_PARTNER = "strapi-partner";
export const STRAPI_TAG_CAREER = "strapi-career";
export const STRAPI_TAG_CAREER_JOB = "strapi-career-job";
export const STRAPI_TAG_BLOG = "strapi-blog";
export const STRAPI_TAG_NEWS = "strapi-news";
export const STRAPI_TAG_CASE_STUDY = "strapi-case-study";
export const STRAPI_TAG_ABOUT = "strapi-about";
export const STRAPI_TAG_PAGE = "strapi-page";
export const STRAPI_TAG_PRODUCT = "strapi-product";
export const STRAPI_TAG_COMPONENT = "strapi-component";
export const STRAPI_TAG_INDUSTRY = "strapi-industry";
export const STRAPI_TAG_SUPPORT = "strapi-support";
export const STRAPI_TAG_SOFTWARE = "strapi-software";
export const STRAPI_TAG_RENT = "strapi-rent-a-drone";

/**
 * @param {string[]} [tags]
 * @param {{ revalidate?: number }} [options]
 * @returns {RequestInit}
 */
export function buildStrapiFetchInit(tags = [], options = {}) {
  const tagList = [...new Set([STRAPI_TAG_ALL, ...tags.filter(Boolean)])];
  return {
    next: {
      revalidate: options.revalidate ?? STRAPI_CACHE_FALLBACK_SECONDS,
      tags: tagList,
    },
  };
}

/**
 * Fresh Strapi read for a single page/slug — bypasses Next fetch cache so
 * unpublishing in Strapi yields 404 on the next request (not stale ISR data).
 *
 * @param {string[]} [tags]
 * @returns {RequestInit}
 */
export function buildStrapiDocumentFetchInit(tags = []) {
  const tagList = [...new Set([STRAPI_TAG_ALL, ...tags.filter(Boolean)])];
  return {
    cache: "no-store",
    next: { tags: tagList },
  };
}

/** Dynamic reads (forms, mutations) — never cache. */
export const STRAPI_FETCH_NO_STORE = { cache: "no-store" };
