import { buildStrapiDocumentFetchInit, STRAPI_TAG_INDUSTRY } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { unwrapStrapiDataDocument } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchIndustryDocument";

/**
 * Fetch the Industry page document (published REST).
 * Endpoint: /api/industries?pLevel=10
 *
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchIndustryDocument() {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) return null;

  const qs = buildStrapiListQuery({ pLevel: 10, pageSize: 1 });
  const url = `${base}/api/industries?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_INDUSTRY]));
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

    return unwrapStrapiDataDocument(json);
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return null;
  }
}

/**
 * Fetch a single Industry document by slug (published REST).
 * Endpoint: /api/industries?pLevel=12&filters[slug][$eq]={slug}
 *
 * @param {string} slug
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchIndustryDocumentBySlug(slug) {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) return null;
  if (!slug || typeof slug !== "string" || !slug.trim()) return null;

  const qs = buildStrapiListQuery({
    pLevel: 12,
    pageSize: 200,
    slug: slug.trim().toLowerCase(),
  });
  const url = `${base}/api/industries?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_INDUSTRY]));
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

    return unwrapStrapiDataDocument(json);
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return null;
  }
}
