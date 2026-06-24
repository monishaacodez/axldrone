import {
  STRAPI_TAG_ABOUT,
  STRAPI_TAG_BLOG,
  STRAPI_TAG_NEWS,
  STRAPI_TAG_CAREER,
  STRAPI_TAG_CAREER_JOB,
  STRAPI_TAG_CASE_STUDY,
  STRAPI_TAG_COMPONENT,
  STRAPI_TAG_CONTACT,
  STRAPI_TAG_GLOBAL,
  STRAPI_TAG_HOME,
  STRAPI_TAG_INDUSTRY,
  STRAPI_TAG_PAGE,
  STRAPI_TAG_PARTNER,
  STRAPI_TAG_PRODUCT,
  STRAPI_TAG_RENT,
  STRAPI_TAG_SOFTWARE,
  STRAPI_TAG_SUPPORT,
  STRAPI_TAG_TEAM,
} from "./strapiCache";

/**
 * Strapi model / UID → cache tags + site paths to revalidate on publish.
 * @type {Record<string, { tags: string[], paths: string[] }>}
 */
export const STRAPI_MODEL_REVALIDATE_MAP = {
  "api::global.global": {
    tags: [STRAPI_TAG_GLOBAL],
    paths: [],
  },
  global: { tags: [STRAPI_TAG_GLOBAL], paths: [] },

  "api::home.home": { tags: [STRAPI_TAG_HOME], paths: ["/"] },
  home: { tags: [STRAPI_TAG_HOME], paths: ["/"] },

  "api::team.team": { tags: [STRAPI_TAG_TEAM], paths: ["/team/"] },
  team: { tags: [STRAPI_TAG_TEAM], paths: ["/team/"] },

  "api::contact.contact": { tags: [STRAPI_TAG_CONTACT], paths: ["/contact/"] },
  contact: { tags: [STRAPI_TAG_CONTACT], paths: ["/contact/"] },

  "api::partner.partner": {
    tags: [STRAPI_TAG_PARTNER],
    paths: ["/partners/"],
  },
  partner: { tags: [STRAPI_TAG_PARTNER], paths: ["/partners/"] },
  // Per-entry paths (e.g. /resellers/) also come from resolveEntrySlugPaths(entry.slug).

  "api::career.career": { tags: [STRAPI_TAG_CAREER], paths: ["/career/"] },
  career: { tags: [STRAPI_TAG_CAREER], paths: ["/career/"] },

  "api::career-job.career-job": {
    tags: [STRAPI_TAG_CAREER, STRAPI_TAG_CAREER_JOB],
    paths: ["/career/"],
  },
  "career-job": {
    tags: [STRAPI_TAG_CAREER, STRAPI_TAG_CAREER_JOB],
    paths: ["/career/"],
  },

  "api::blog-listing.blog-listing": {
    tags: [STRAPI_TAG_BLOG],
    paths: ["/blog/"],
  },
  "blog-listing": { tags: [STRAPI_TAG_BLOG], paths: ["/blog/"] },

  "api::blog-detail.blog-detail": {
    tags: [STRAPI_TAG_BLOG],
    paths: ["/blog/"],
  },
  "blog-detail": { tags: [STRAPI_TAG_BLOG], paths: ["/blog/"] },

  "api::news-listing.news-listing": {
    tags: [STRAPI_TAG_NEWS],
    paths: ["/news/"],
  },
  "news-listing": { tags: [STRAPI_TAG_NEWS], paths: ["/news/"] },

  "api::news-detail.news-detail": {
    tags: [STRAPI_TAG_NEWS],
    paths: ["/news/"],
  },
  "news-detail": { tags: [STRAPI_TAG_NEWS], paths: ["/news/"] },

  "api::case.case": {
    tags: [STRAPI_TAG_CASE_STUDY],
    paths: ["/case-studies/"],
  },
  case: { tags: [STRAPI_TAG_CASE_STUDY], paths: ["/case-studies/"] },

  "api::case-study-detail.case-study-detail": {
    tags: [STRAPI_TAG_CASE_STUDY],
    paths: ["/case-studies/"],
  },
  "case-study-detail": {
    tags: [STRAPI_TAG_CASE_STUDY],
    paths: ["/case-studies/"],
  },

  "api::about.about": { tags: [STRAPI_TAG_ABOUT], paths: ["/about/"] },
  about: { tags: [STRAPI_TAG_ABOUT], paths: ["/about/"] },

  "api::page.page": { tags: [STRAPI_TAG_PAGE], paths: [] },
  page: { tags: [STRAPI_TAG_PAGE], paths: [] },

  "api::product.product": {
    tags: [STRAPI_TAG_PRODUCT],
    paths: ["/products/"],
  },
  product: { tags: [STRAPI_TAG_PRODUCT], paths: ["/products/"] },

  "api::component-page.component-page": {
    tags: [STRAPI_TAG_COMPONENT],
    paths: ["/component/"],
  },
  "component-page": {
    tags: [STRAPI_TAG_COMPONENT],
    paths: ["/component/"],
  },

  "api::industry.industry": {
    tags: [STRAPI_TAG_INDUSTRY],
    paths: ["/industry/"],
  },
  industry: { tags: [STRAPI_TAG_INDUSTRY], paths: ["/industry/"] },

  "api::support.support": {
    tags: [STRAPI_TAG_SUPPORT],
    paths: ["/support/"],
  },
  support: { tags: [STRAPI_TAG_SUPPORT], paths: ["/support/"] },

  "api::software.software": {
    tags: [STRAPI_TAG_SOFTWARE],
    paths: ["/software/"],
  },
  software: { tags: [STRAPI_TAG_SOFTWARE], paths: ["/software/"] },

  "api::rent-a-drone.rent-a-drone": {
    tags: [STRAPI_TAG_RENT],
    paths: ["/rent-a-drone/"],
  },
  "rent-a-drone": { tags: [STRAPI_TAG_RENT], paths: ["/rent-a-drone/"] },
};

/** @param {string} model */
export function resolveRevalidateTargets(model) {
  const key = (model || "").trim();
  if (!key) return null;
  return STRAPI_MODEL_REVALIDATE_MAP[key] || null;
}

/**
 * Extra paths from published entry slug (collection types).
 *
 * @param {string} model
 * @param {Record<string, unknown>} [entry]
 * @returns {string[]}
 */
export function resolveEntrySlugPaths(model, entry) {
  const slug =
    typeof entry?.slug === "string"
      ? entry.slug.trim()
      : typeof entry?.Slug === "string"
        ? entry.Slug.trim()
        : "";
  if (!slug) return [];

  const m = (model || "").toLowerCase();

  if (m.includes("blog-detail")) return [`/blog/${slug}/`];
  if (m.includes("news-detail")) return [`/news/${slug}/`];
  if (m.includes("case-study-detail")) return [`/case-studies/${slug}/`];
  if (m.includes("career-job")) return [`/career/${slug}/`];
  if (m.includes("product")) return [`/products/${slug}/`];
  if (m.includes("component-page")) return [`/component/${slug}/`];
  if (m.includes("industry")) return [`/industry/${slug}/`];
  if (m.includes("support")) return [`/support/${slug}/`];
  if (m.includes("software")) return [`/software/${slug}/`, `/software/softwares/${slug}/`];
  if (m.includes("about")) return [`/about/${slug}/`, `/${slug}/`];
  if (m.includes("page")) return [`/${slug}/`];
  if (m.includes("partner")) return [`/${slug}/`, `/partners/${slug}/`];

  return [`/${slug}/`];
}
