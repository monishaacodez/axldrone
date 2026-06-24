import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiDocumentFetchInit, STRAPI_TAG_CONTACT } from "./strapiCache";
import { buildStrapiSingleTypeQuery } from "./strapiRestQuery";
import { unwrapStrapiDataDocument } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchContactData";

/**
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchContactData() {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) return null;

  const qs = buildStrapiSingleTypeQuery({ pLevel: 12 });
  const url = `${base}/api/contact?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_CONTACT]));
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
