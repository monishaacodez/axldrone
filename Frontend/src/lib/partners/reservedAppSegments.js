/**
 * Top-level App Router segments. Strapi partner PDB slugs must not use these
 * names or they will conflict with existing static routes.
 */
export const RESERVED_APP_SEGMENTS = new Set([
  "about",
  "axlEverfly",
  "blog",
  "career",
  "case-studies",
  "component",
  "contact",
  "dronekit",
  "industry",
  "pdb",
  "products",
  "rent-a-drone",
  "software",
  "support",
  "team",
  "partners",
  "pages",
]);

/**
 * @param {string} segment
 * @param {string[]} allowedPartnerTabs
 */
export function isReservedNonPartnerSegment(segment, allowedPartnerTabs = []) {
  const slug = (segment || "").trim();
  if (!slug) return false;
  if (!RESERVED_APP_SEGMENTS.has(slug)) return false;
  return !allowedPartnerTabs.includes(slug);
}
