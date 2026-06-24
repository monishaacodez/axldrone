import { buildStrapiDocumentFetchInit, buildStrapiFetchInit, STRAPI_TAG_PARTNER } from "./strapiCache";
import { resolveStrapiOriginFromEnv } from "./apiUrl";
import { buildStrapiListQuery } from "./strapiRestQuery";
import { flattenStrapiListEntry } from "./strapiDocument";
import { markStrapiPublishedRead } from "./strapiPublishedRead";
import { normalizePartnerDocument } from "./normalizePartnerData";
import {
  logStrapiHttpFailure,
  logStrapiJsonParseFailure,
  logStrapiNetworkFailure,
} from "./strapiApiLog";

const OP = "fetchPartnerDocument";

/**
 * @param {Record<string, unknown>} doc
 * @returns {string[]}
 */
function findPdbVariantSlugsInDoc(doc) {
  const view = normalizePartnerDocument(doc, "", "");
  const blocks = Array.isArray(view.blocks) ? view.blocks : [];
  const pdb = blocks.find((b) => b?.type === "product.pdb-section");
  const variants = pdb?.data?.variants;
  if (!Array.isArray(variants)) return [];
  return variants.map((v) => v.id).filter(Boolean);
}

/**
 * Fetch all published Partner documents.
 * @returns {Promise<Record<string, unknown>[]>}
 */
export async function fetchAllPartnerDocuments() {
  const base = resolveStrapiOriginFromEnv();
  if (!base) return [];

  const qs = buildStrapiListQuery({ pLevel: 10, pageSize: 50 });
  const url = `${base}/api/partners?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiFetchInit([STRAPI_TAG_PARTNER]));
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
    return rows
      .map((row) => flattenStrapiListEntry(row))
      .filter((doc) => doc && typeof doc === "object");
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return [];
  }
}

/**
 * All public URL segments for partner routes:
 * - Partner collection `slug` on each entry
 * - Legacy PDB tab slugs inside any entry's PDB block
 * @returns {Promise<string[]>}
 */
export async function fetchAllPartnerSlugs() {
  const docs = await fetchAllPartnerDocuments();
  const slugs = new Set();
  let legacyIndex = 0;

  for (const doc of docs) {
    const docSlug = typeof doc.slug === "string" ? doc.slug.trim() : "";
    if (docSlug) {
      slugs.add(docSlug);
    } else if (legacyIndex === 0) {
      slugs.add("partners");
    }
    legacyIndex += 1;

    for (const variantSlug of findPdbVariantSlugsInDoc(doc)) {
      slugs.add(variantSlug);
    }
  }

  return [...slugs];
}

/**
 * Fetch one published Partner document for a URL segment.
 *
 * @param {string} routeSlug
 * @returns {Promise<Record<string, unknown> | null>}
 */
export async function fetchPartnerDocumentBySlug(routeSlug) {
  markStrapiPublishedRead();
  const needle = typeof routeSlug === "string" ? routeSlug.trim() : "";
  if (!needle) return null;

  const base = resolveStrapiOriginFromEnv();
  if (!base) return null;

  const qs = buildStrapiListQuery({ pLevel: 10, pageSize: 25, slug: needle });
  const url = `${base}/api/partners?${qs.toString()}`;

  try {
    const res = await fetch(url, buildStrapiDocumentFetchInit([STRAPI_TAG_PARTNER]));

    if (res.ok) {
      let json;
      try {
        json = await res.json();
      } catch (parseErr) {
        logStrapiJsonParseFailure(OP, url, parseErr);
        return resolvePartnerDocumentFromList(needle);
      }

      const rows = Array.isArray(json?.data) ? json.data : [];
      if (rows.length > 0) {
        return flattenStrapiListEntry(rows[0]);
      }
    } else if (res.status !== 400) {
      await logStrapiHttpFailure(OP, url, res);
    }

    return resolvePartnerDocumentFromList(needle);
  } catch (err) {
    logStrapiNetworkFailure(OP, url, err);
    return null;
  }
}

/**
 * @param {string} needle
 * @returns {Promise<Record<string, unknown> | null>}
 */
async function resolvePartnerDocumentFromList(needle) {
  const all = await fetchAllPartnerDocuments();
  if (!all.length) return null;

  const byDocSlug = all.find((doc) => {
    const docSlug = typeof doc.slug === "string" ? doc.slug.trim() : "";
    return docSlug === needle;
  });
  if (byDocSlug) return byDocSlug;

  for (const doc of all) {
    const docSlug = typeof doc.slug === "string" ? doc.slug.trim() : "";
    const variants = findPdbVariantSlugsInDoc(doc);
    if (variants.includes(needle)) {
      return doc;
    }
  }

  if (needle === "partners") {
    return all[0];
  }

  return null;
}

/** @deprecated Use fetchPartnerDocumentBySlug or fetchAllPartnerDocuments */
export async function fetchPartnerDocument() {
  const all = await fetchAllPartnerDocuments();
  return all[0] || null;
}
