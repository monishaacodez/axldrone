import { buildStrapiFetchInit, STRAPI_TAG_COMPONENT } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry } from "./strapiDocument";
import {
  logStrapiHttpFailure,
  logStrapiMissingOrigin,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "getComponentPageSlugs";

/**
 * Published component-page slugs for `generateStaticParams` (static export builds).
 * @returns {Promise<string[]>}
 */
export async function getComponentPageSlugs() {
  const base = resolveStrapiOriginFromEnv();
  if (!base) {
    logStrapiMissingOrigin(OP);
    return ["component"];
  }

  const qs = buildStrapiListQuery({ pLevel: 12, pageSize: 200 });
  const url = `${base}/api/component-pages?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_COMPONENT]));
    if (!res.ok) {
      await logStrapiHttpFailure(OP, url, res);
      return ["component"];
    }
    let json;
    try {
      json = await res.json();
    } catch (parseErr) {
      logStrapiJsonParseFailure(OP, url, parseErr);
      return ["component"];
    }
    const rows = Array.isArray(json?.data) ? json.data : [];
    const out = [];
    for (const row of rows) {
      const flat = flattenStrapiListEntry(row);
      if (!flat) continue;
      const s = typeof flat.slug === "string" ? flat.slug.trim() : "";
      if (s) out.push(s);
    }
    return out.length ? out : ["component"];
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return ["component"];
  }
}
