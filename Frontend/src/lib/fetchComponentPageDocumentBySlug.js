import { buildStrapiDocumentFetchInit, STRAPI_TAG_COMPONENT } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry, unwrapStrapiDataDocument } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchComponentPageDocumentBySlug";

/**
 * @param {string} [slugFilter]
 * @returns {Promise<unknown>}
 */
async function fetchComponentPageList(slugFilter) {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) return null;

  const qs = buildStrapiListQuery({
    pLevel: 12,
    pageSize: 200,
    ...(slugFilter ? { slug: slugFilter } : {}),
  });
  const url = `${base}/api/component-pages?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_COMPONENT]));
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
    return json;
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return null;
  }
}

/**
 * @param {string} slug
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchComponentPageDocumentBySlug(slug) {
  if (!slug || typeof slug !== "string") return null;
  const trimmed = slug.trim();
  if (!trimmed) return null;
  if (!resolveStrapiOriginFromEnv()) return null;

  const byFilter = unwrapStrapiDataDocument(
    await fetchComponentPageList(trimmed),
  );
  if (byFilter) return byFilter;

  const json = await fetchComponentPageList();
  if (!json) return null;

  const rows = Array.isArray(json?.data) ? json.data : [];
  const needle = trimmed.toLowerCase();
  const flats = rows.map((row) => flattenStrapiListEntry(row)).filter(Boolean);
  for (const flat of flats) {
    const s = typeof flat?.slug === "string" ? flat.slug.trim().toLowerCase() : "";
    if (s === needle) return flat;
  }

  return null;
}
