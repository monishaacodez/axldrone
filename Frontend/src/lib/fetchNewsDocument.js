import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiDocumentFetchInit, STRAPI_TAG_NEWS } from "./strapiCache";
import { buildStrapiSingleTypeQuery } from "./strapiRestQuery";
import { unwrapStrapiDataDocument } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchNewsDocument";

/**
 * Fetch the News listing page document (published REST).
 *
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchNewsDocument() {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) return null;

  const qs = buildStrapiSingleTypeQuery({ pLevel: 10 });
  const url = `${base}/api/news-listing?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_NEWS]));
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
