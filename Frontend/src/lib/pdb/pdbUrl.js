/**
 * PDB tab URLs:
 * - Product:  /products/{product-slug}/{tab-slug}/
 * - Component: /component/{page-slug}/{tab-slug}/
 * - Standalone: /pdb/{tab-slug}/ (legacy PDB page only)
 */

/**
 * @param {string} pathname
 * @returns {'standalone' | 'product' | 'component' | 'other'}
 */
export function detectPdbTabUrlMode(pathname) {
  const p = (pathname || "").split("?")[0];
  if (p === "/pdb" || p.startsWith("/pdb/")) return "standalone";
  if (p.startsWith("/products/")) return "product";
  if (p.startsWith("/component/")) return "component";
  return "other";
}

/**
 * @param {string} pathname
 * @param {Array<{ id?: string }>} variants
 */
export function resolvePdbUrlState(pathname, variants) {
  const ids = (variants || []).map((v) => v.id).filter(Boolean);
  const segments = (pathname || "").split("/").filter(Boolean);
  const last = segments[segments.length - 1] || "";

  if (ids.includes(last)) {
    const baseSegments = segments.slice(0, -1);
    const pageBase =
      baseSegments.length > 0 ? `/${baseSegments.join("/")}/` : "/";
    return { activeSlug: last, pageBase };
  }

  const pageBase = segments.length > 0 ? `/${segments.join("/")}/` : "/";
  return { activeSlug: "", pageBase };
}

/** Active tab slug when viewing /pdb/{tab-slug}/ */
export function slugFromStandalonePdbPath(pathname) {
  const segments = (pathname || "").split("/").filter(Boolean);
  if (segments[0] !== "pdb") return "";
  return segments[1] || "";
}

/**
 * @param {string} pageBase e.g. /products/axl-30/
 * @param {string} variantSlug e.g. test-2
 */
export function pdbTabPathHref(pageBase, variantSlug) {
  const base = (pageBase || "/").replace(/\/+$/, "");
  const slug = (variantSlug || "").replace(/^\/+|\/+$/g, "");
  return `${base}/${slug}/`;
}

/** @param {Record<string, unknown>} view */
export function findPdbVariantSlugsOnView(view) {
  const blocks = Array.isArray(view?.blocks) ? view.blocks : [];
  const pdb = blocks.find((b) => b?.type === "product.pdb-section");
  const variants = pdb?.data?.variants;
  if (!Array.isArray(variants)) return [];
  return variants.map((v) => v.id).filter(Boolean);
}

/**
 * @param {Record<string, unknown>} view
 * @param {string} pdbTabSlug
 * @returns {{ id: string, label: string } | null}
 */
export function findPdbVariantOnView(view, pdbTabSlug) {
  const needle = (pdbTabSlug || "").trim();
  if (!needle) return null;
  const blocks = Array.isArray(view?.blocks) ? view.blocks : [];
  const pdb = blocks.find((b) => b?.type === "product.pdb-section");
  const variants = pdb?.data?.variants;
  if (!Array.isArray(variants)) return null;
  const match = variants.find((v) => v?.id === needle);
  if (!match?.id) return null;
  return {
    id: match.id,
    label: typeof match.label === "string" ? match.label.trim() : match.id,
  };
}

/**
 * Self-referencing canonical path for a PDB tab subpage.
 * @param {'component' | 'products'} routePrefix
 * @param {string} slug
 * @param {string} pdbTab
 */
export function buildPdbTabCanonicalPath(routePrefix, slug, pdbTab) {
  const pageSlug = (slug || "").replace(/^\/+|\/+$/g, "");
  const tabSlug = (pdbTab || "").replace(/^\/+|\/+$/g, "");
  return `/${routePrefix}/${pageSlug}/${tabSlug}/`;
}

/**
 * @param {string} siteBase
 * @param {'component' | 'products'} routePrefix
 * @param {string} slug
 * @param {string} pdbTab
 */
export function buildPdbTabCanonicalUrl(siteBase, routePrefix, slug, pdbTab) {
  const path = buildPdbTabCanonicalPath(routePrefix, slug, pdbTab);
  const base = (siteBase || "").replace(/\/$/, "");
  return base ? `${base}${path}` : path;
}
