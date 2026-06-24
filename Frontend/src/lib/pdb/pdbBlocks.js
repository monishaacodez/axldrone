/** Block types treated as page banner (kept visible on PDB tab URLs). */
export const PDB_PAGE_BANNER_BLOCK_TYPES = new Set([
  "product.mini-hero",
  "product.intro-section",
]);

/**
 * When a PDB tab URL is active, keep the page banner, PDB section, and shared
 * page blocks after the PDB section (e.g. CTA banner, logo slider). Blocks
 * between the banner and PDB are hidden so only the active tab panel shows.
 *
 * @param {unknown[]} blocks
 * @param {string} [pdbVariantSlug]
 */
export function filterPageBlocksForPdbTab(blocks, pdbVariantSlug) {
  const tab = typeof pdbVariantSlug === "string" ? pdbVariantSlug.trim() : "";
  const list = Array.isArray(blocks) ? blocks : [];
  if (!tab) return list;

  const pdbIndex = list.findIndex(
    (block) =>
      block?.type === "product.pdb-section" ||
      block?.type === "product.pdb-single-section",
  );
  if (pdbIndex === -1) return list;

  const beforePdb = list.slice(0, pdbIndex);
  const afterPdb = list.slice(pdbIndex + 1);
  const pageBanner = beforePdb.find(
    (block) => block?.type && PDB_PAGE_BANNER_BLOCK_TYPES.has(block.type),
  );

  const pdbBlock = list[pdbIndex];
  return pageBanner
    ? [pageBanner, pdbBlock, ...afterPdb]
    : [pdbBlock, ...afterPdb];
}
