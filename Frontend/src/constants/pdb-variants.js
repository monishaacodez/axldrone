/** PDB tab slugs — sync with `buildPdbStaticDefaults()` variant ids. */
export const PDB_VARIANT_SLUGS = [
  "pdb-80a",
  "pdb-400a",
  "pdb-200a",
  "pdb-100a",
];

export const PDB_DEFAULT_SLUG = PDB_VARIANT_SLUGS[0];

export const PDB_BASE_PATH = "/pdb";

export function pdbVariantHref(slug) {
  return `${PDB_BASE_PATH}/${slug}/`;
}

export function isValidPdbVariantSlug(slug) {
  return PDB_VARIANT_SLUGS.includes(slug);
}
