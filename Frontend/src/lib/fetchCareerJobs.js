import { buildStrapiDocumentFetchInit, STRAPI_TAG_CAREER_JOB } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchCareerJobs";

/**
 * @param {string} [slugFilter]
 * @returns {Promise<Record<string, unknown>[]>}
 */
export async function fetchCareerJobs(slugFilter = "") {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) return [];

  const qs = buildStrapiListQuery({
    pLevel: 12,
    pageSize: 200,
    ...(slugFilter ? { slug: slugFilter } : {}),
  });
  const url = `${base}/api/career-jobs?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_CAREER_JOB]));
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
