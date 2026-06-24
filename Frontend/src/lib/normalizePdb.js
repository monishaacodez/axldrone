import { flattenStrapiComponent } from "./strapiDocument";
import { normalizeBlocksList } from "./normalizeProduct";

function normalizePdbVariant(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;
  const slug = typeof m.slug === "string" ? m.slug.trim() : "";
  const label = typeof m.label === "string" ? m.label.trim() : "";
  if (!slug || !label) return null;

  const blocks = normalizeBlocksList(m.Blocks || m.blocks);

  return {
    id: slug,
    label,
    blocks,
  };
}

/**
 * @param {unknown} raw Strapi `product.pdb-section` block
 */
export function normalizePdbSection(raw) {
  const m = flattenStrapiComponent(raw);
  if (!m) return null;

  const variantsRaw = Array.isArray(m.variants) ? m.variants : [];
  const variants = variantsRaw.map(normalizePdbVariant).filter(Boolean);
  if (variants.length === 0) return null;

  return { variants };
}
