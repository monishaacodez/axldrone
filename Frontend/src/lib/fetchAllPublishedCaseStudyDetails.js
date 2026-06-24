import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiFetchInit, STRAPI_TAG_CASE_STUDY } from "./strapiCache";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry } from "./strapiDocument";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchAllPublishedCaseStudyDetails";

/**
 * All published case study detail entries (grid + detail source of truth).
 *
 * @returns {Promise<Record<string, unknown>[]>}
 */
export async function fetchAllPublishedCaseStudyDetails() {
  const base = resolveStrapiOriginFromEnv();
  if (!base) return [];

  const qs = buildStrapiListQuery({ pLevel: 10, pageSize: 200 });
  qs.set("sort[0]", "publishedAt:desc");

  const url = `${base}/api/case-study-details?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_CASE_STUDY]));
    if (!res.ok) {
      await logStrapiHttpFailure(OP, url, res);
      return [];
    }

    let json;
    try {
      json = await res.json();
    } catch (parseErr) {
      logStrapiJsonParseFailure(OP, url, parseErr);
      return [];
    }

    const rows = Array.isArray(json?.data) ? json.data : [];
    return rows
      .map((row) => flattenStrapiListEntry(row))
      .filter(Boolean);
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return [];
  }
}
