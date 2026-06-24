import { buildStrapiFetchInit, STRAPI_TAG_PRODUCT } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry } from "./strapiDocument";
import {
  logStrapiHttpFailure,
  logStrapiMissingOrigin,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "getProductSlugs";

/**
 * Published product slugs for `generateStaticParams` (static export builds).
 * @returns {Promise<string[]>}
 */
export async function getProductSlugs() {
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    logStrapiMissingOrigin(OP);
    return ["peregrine"];
  }

  const qs = buildStrapiListQuery({ pLevel: 12, pageSize: 200 });
  const url = `${base}/api/products?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_PRODUCT]));
    if (!res.ok) {
      await logStrapiHttpFailure(OP, url, res);
      return ["peregrine"];
    }
    let json;
    try {
      json = await res.json();
    } catch (parseErr) {
      logStrapiJsonParseFailure(OP, url, parseErr);
      return ["peregrine"];
    }
    const rows = Array.isArray(json?.data) ? json.data : [];
    const out = [];
    for (const row of rows) {
      const flat = flattenStrapiListEntry(row);
      if (!flat) continue;
      const s = typeof flat.slug === "string" ? flat.slug.trim() : "";
      if (s) out.push(s);
    }
    return out.length ? out : ["peregrine"];
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return ["peregrine"];
  }
}
