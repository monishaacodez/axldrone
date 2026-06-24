import { PDB_VARIANT_SLUGS } from "@/constants/pdb-variants";
import { getComponentPageBySlug } from "./getComponentPageBySlug";
import { getComponentPageSlugs } from "./getComponentPageSlugs";
import { getProductBySlug } from "./getProductBySlug";
import { getProductSlugs } from "./getProductSlugs";
import { findPdbVariantSlugsOnView } from "./pdb/pdbUrl";

/**
 * Static export rejects empty `generateStaticParams` (misleading "missing" error).
 * @template T
 * @param {T[]} params
 * @param {() => T[]} fallback
 */
function withStaticExportFallback(params, fallback) {
  return params.length > 0 ? params : fallback();
}

/**
 * PDB tab paths for static export: /products/{slug}/{pdbTab}/
 * @returns {Promise<Array<{ slug: string, pdbTab: string }>>}
 */
export async function generateProductPdbTabStaticParams() {
  const slugs = await getProductSlugs();
  const out = [];
  for (const slug of slugs) {
    const view = await getProductBySlug(slug);
    if (!view) continue;
    for (const pdbTab of findPdbVariantSlugsOnView(view)) {
      out.push({ slug, pdbTab });
    }
  }
  return withStaticExportFallback(out, () => {
    const slug = slugs[0] || "peregrine";
    const pdbTab = PDB_VARIANT_SLUGS[0] || "pdb-80a";
    return [{ slug, pdbTab }];
  });
}

/**
 * PDB tab paths for static export: /component/{slug}/{pdbTab}/
 * @returns {Promise<Array<{ slug: string, pdbTab: string }>>}
 */
export async function generateComponentPdbTabStaticParams() {
  const slugs = await getComponentPageSlugs();
  const out = [];
  for (const slug of slugs) {
    const view = await getComponentPageBySlug(slug);
    if (!view) continue;
    for (const pdbTab of findPdbVariantSlugsOnView(view)) {
      out.push({ slug, pdbTab });
    }
  }
  return withStaticExportFallback(out, () => {
    const slug = slugs[0] || "component";
    const pdbTab = PDB_VARIANT_SLUGS[0] || "pdb-80a";
    return [{ slug, pdbTab }];
  });
}
