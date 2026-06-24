/** @param {Record<string, unknown>} view */
export function findPartnerPdbVariantSlugsOnView(view) {
  const blocks = Array.isArray(view?.blocks) ? view.blocks : [];
  const pdb = blocks.find((b) => b?.type === "product.pdb-section");
  const variants = pdb?.data?.variants;
  if (!Array.isArray(variants)) return [];
  return variants.map((v) => v.id).filter(Boolean);
}

/**
 * @param {Record<string, unknown>} view
 */
export function getPreferredPartnerTabSlug(view) {
  const slugs = findPartnerPdbVariantSlugsOnView(view);
  if (slugs.includes("partners")) return "partners";
  return slugs[0] || "";
}

/**
 * @param {Record<string, unknown>} view
 * @param {string} pdbTabSlug
 * @returns {{ id: string, label: string } | null}
 */
export function findPartnerPdbVariantOnView(view, pdbTabSlug) {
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
