import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiDocumentFetchInit, STRAPI_TAG_BLOG } from "./strapiCache";
import { buildStrapiSingleTypeQuery } from "./strapiRestQuery";
import { unwrapStrapiDataDocument } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchBlogDocument";

/**
 * Fetch the Blog listing page document (published REST).
 *
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchBlogDocument() {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) return null;

  const qs = buildStrapiSingleTypeQuery({ pLevel: 10 });
  const url = `${base}/api/blog-listing?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_BLOG]));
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
