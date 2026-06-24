import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiDocumentFetchInit, STRAPI_TAG_ABOUT } from "./strapiCache";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchAboutBySlug";

/**
 * Fetch one published About entry by slug.
 *
 * @param {string} slug
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchAboutBySlug(slug) {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base || !slug) return null;

  const qs = buildStrapiListQuery({
    pLevel: 10,
    pageSize: 1,
    slug: slug.trim(),
  });
  const url = `${base}/api/abouts?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_ABOUT]));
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
