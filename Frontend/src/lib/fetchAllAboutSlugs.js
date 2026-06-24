import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiFetchInit, STRAPI_TAG_ABOUT } from "./strapiCache";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry } from "./strapiDocument";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchAllAboutSlugs";

/** Preferred index slug when present in the collection. */
export const DEFAULT_ABOUT_SLUG = "overview";

/**
 * @returns {Promise<string[]>}
 */
export async function fetchAllAboutSlugs() {
  const base = resolveStrapiOriginFromEnv();
  if (!base) return [];

  const qs = buildStrapiListQuery({ pLevel: 1, pageSize: 100 });
  qs.set("fields[0]", "slug");
  qs.set("sort[0]", "publishedAt:asc");

  const url = `${base}/api/abouts?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_ABOUT]));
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
    const seen = new Set();

    for (const row of rows) {
      const flat = flattenStrapiListEntry(row);
      const slug =
        typeof flat?.slug === "string"
          ? flat.slug.trim()
          : typeof row?.slug === "string"
            ? row.slug.trim()
            : "";
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      slugs.push(slug);
    }

    return slugs;
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return [];
  }
}
