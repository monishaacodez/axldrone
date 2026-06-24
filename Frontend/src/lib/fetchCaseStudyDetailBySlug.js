import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiDocumentFetchInit, STRAPI_TAG_CASE_STUDY } from "./strapiCache";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchCaseStudyDetailBySlug";

/**
 * Fetch a single published case study detail by slug.
 *
 * @param {string} slug
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchCaseStudyDetailBySlug(slug) {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base || !slug) return null;

  const qs = buildStrapiListQuery({ pLevel: 10, pageSize: 1, slug });
  const url = `${base}/api/case-study-details?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_CASE_STUDY]));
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
