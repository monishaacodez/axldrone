import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiDocumentFetchInit, STRAPI_TAG_BLOG } from "./strapiCache";
import { flattenStrapiListEntry } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchBlogDetailBySlug";

/**
 * Fetch a single published blog detail by slug.
 *
 * @param {string} slug
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchBlogDetailBySlug(slug) {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base || !slug) return null;

  const trimmed = encodeURIComponent(slug.trim());
  const url = `${base}/api/blog-details?filters[slug][$eq]=${trimmed}&pLevel=10&pagination[pageSize]=1&status=published`;
  const fetchOpts = buildStrapiDocumentFetchInit([STRAPI_TAG_BLOG]);

  try {
    const res = await fetch(url, fetchOpts);
    if (!res.ok) {
      await logStrapiHttpFailure(OP, url, res);
      return null;
    }

    let json;
    try {
      json = await res.json();
    } catch (parseErr) {
      logStrapiJsonParseFailure(OP, url, parseErr);
      return null;
    }

    const rows = Array.isArray(json?.data) ? json.data : [];
    const flat = rows.map((row) => flattenStrapiListEntry(row)).filter(Boolean);
    return flat[0] ?? null;
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return null;
  }
}
