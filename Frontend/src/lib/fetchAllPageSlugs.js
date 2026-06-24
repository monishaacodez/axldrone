import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiFetchInit, STRAPI_TAG_PAGE } from "./strapiCache";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry } from "./strapiDocument";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchAllPageSlugs";

/**
 * @returns {Promise<string[]>}
 */
export async function fetchAllPageSlugs() {
  const base = resolveStrapiOriginFromEnv();
  if (!base) return [];

  const qs = buildStrapiListQuery({ pLevel: 1, pageSize: 200 });
  const url = `${base}/api/pages?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_PAGE]));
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
    const slugs = [];

    for (const row of rows) {
      const doc = flattenStrapiListEntry(row);
      const slug = typeof doc?.slug === "string" ? doc.slug.trim() : "";
      if (slug) slugs.push(slug);
    }

    return slugs;
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return [];
  }
}
