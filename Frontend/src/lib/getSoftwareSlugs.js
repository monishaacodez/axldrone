import { buildStrapiFetchInit, STRAPI_TAG_SOFTWARE } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { flattenStrapiListEntry } from "./strapiDocument";
import {
  logStrapiHttpFailure,
  logStrapiMissingOrigin,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";
import { SOFTWARE_PAGE_SLUG } from "./softwarePageSlug";

const OP = "getSoftwareSlugs";

/**
 * Published Software collection slugs for `generateStaticParams`.
 * @returns {Promise<string[]>}
 */
export async function getSoftwareSlugs() {
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    logStrapiMissingOrigin(OP);
    return [SOFTWARE_PAGE_SLUG];
  }

  const qs = new URLSearchParams();
  qs.set("pagination[pageSize]", "200");
  qs.set("fields[0]", "slug");

  const url = `${base}/api/softwares?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_SOFTWARE]));
    if (!res.ok) {
      await logStrapiHttpFailure(OP, url, res);
      return [SOFTWARE_PAGE_SLUG];
    }
    let json;
    try {
      json = await res.json();
    } catch (parseErr) {
      logStrapiJsonParseFailure(OP, url, parseErr);
      return [SOFTWARE_PAGE_SLUG];
    }
    const rows = Array.isArray(json?.data) ? json.data : [];
    const out = [];
    for (const row of rows) {
      const flat = flattenStrapiListEntry(row);
      if (!flat) continue;
      const s = typeof flat.slug === "string" ? flat.slug.trim() : "";
      if (s) out.push(s);
    }
    return out.length ? out : [SOFTWARE_PAGE_SLUG];
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return [SOFTWARE_PAGE_SLUG];
  }
}
