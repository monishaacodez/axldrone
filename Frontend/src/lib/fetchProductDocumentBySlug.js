import { buildStrapiDocumentFetchInit, STRAPI_TAG_PRODUCT } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry, unwrapStrapiDataDocument } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchProductDocumentBySlug";

/** Match "AXL 300" / "axl 300" style titles to URL segment `axl-300`. */
function slugifyTitleForMatch(title) {
  if (typeof title !== "string") return "";
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * @param {string} slug
 * @returns {Promise<Record<string, unknown> | null>}
 */
async function fetchProductList(slugFilter) {
  markStrapiPublishedRead();
  const base = resolveStrapiOriginFromEnv();
  if (!base) return null;

  const qs = buildStrapiListQuery({
    pLevel: 12,
    pageSize: 200,
    ...(slugFilter ? { slug: slugFilter } : {}),
  });
  const url = `${base}/api/products?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_PRODUCT]));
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
 * Fetch a single published product by slug (deep populate via pLevel).
 *
 * @param {string} slug
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchProductDocumentBySlug(slug) {
  if (!slug || typeof slug !== "string") return null;
  const trimmed = slug.trim();
  if (!trimmed) return null;
  if (!resolveStrapiOriginFromEnv()) return null;

  const byFilter = unwrapStrapiDataDocument(
    await fetchProductList(trimmed),
  );
  if (byFilter) return byFilter;

  const json = await fetchProductList();
  if (!json) return null;

  const rows = Array.isArray(json?.data) ? json.data : [];
  const needle = trimmed.toLowerCase();
  const flats = rows.map((row) => flattenStrapiListEntry(row)).filter(Boolean);

  for (const flat of flats) {
    const s = typeof flat?.slug === "string" ? flat.slug.trim().toLowerCase() : "";
    if (s === needle) return flat;
  }
  for (const flat of flats) {
    const t = typeof flat?.title === "string" ? flat.title.trim().toLowerCase() : "";
    if (t && t === needle) return flat;
  }
  for (const flat of flats) {
    const t = typeof flat?.title === "string" ? flat.title : "";
    if (slugifyTitleForMatch(t) === needle) return flat;
  }

  return null;
}
