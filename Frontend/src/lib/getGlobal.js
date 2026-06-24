import { cache } from "react";
import { getStrapiGlobalEndpoint } from "./strapi";
import { normalizeGlobal } from "./normalizeGlobal";
import { buildStrapiFetchInit, STRAPI_TAG_GLOBAL } from "./strapiCache";
import {
  logStrapiHttpFailure,
  logStrapiMissingOrigin,
  logStrapiNetworkFailure,
  logStrapiJsonParseFailure,
  logStrapiUnhandled,
} from "./strapiApiLog";

const OP = "getGlobal";

/**
 * Single cached fetch for layout + metadata (deduped per request in React 19 / Next).
 * Returns `{ data }` where `data` is the normalized global document for the app shell.
 */
export const getGlobal = cache(async () => {
  const endpoint = getStrapiGlobalEndpoint();

  if (!endpoint) {
    logStrapiMissingOrigin(OP);
    return null;
  }

  const url = `${endpoint}`;

  try {
    const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_GLOBAL]));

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

    try {
      const data = normalizeGlobal(json);
      return { data };
    } catch (normErr) {
      logStrapiUnhandled(OP, "normalizeGlobal", normErr);
      return null;
    }
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return null;
  }
});
