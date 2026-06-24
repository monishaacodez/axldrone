import { buildStrapiFetchInit, STRAPI_TAG_INDUSTRY } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry } from "./strapiDocument";
import {
  logStrapiHttpFailure,
  logStrapiMissingOrigin,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "getIndustrySlugs";

/**
 * Published industry slugs for `generateStaticParams`.
 * @returns {Promise<string[]>}
 */
export async function getIndustrySlugs() {
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    logStrapiMissingOrigin(OP);
    return ["agriculture"];
  }

  const qs = buildStrapiListQuery({ pLevel: 12, pageSize: 200 });
  const url = `${base}/api/industries?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_INDUSTRY]));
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
    const out = [];
    for (const row of rows) {
      const flat = flattenStrapiListEntry(row);
      if (!flat) continue;
      const s = typeof flat.slug === "string" ? flat.slug.trim() : "";
      if (s) out.push(s);
    }
    // Always return at least one slug so static export doesn't fail when Strapi
    // has no entries yet (generateStaticParams must be non-empty with output:export).
    return out.length ? out : ["agriculture"];
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return ["agriculture"];
  }
}

