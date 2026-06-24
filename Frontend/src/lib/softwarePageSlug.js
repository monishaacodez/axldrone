/** Default Software entry slug (`/software` redirects here → `/software/software`). */
export const SOFTWARE_PAGE_SLUG = "software";

/** Site path for a Software collection entry: `/software/{slug}` */
export function softwarePagePath(slug) {
  const s = typeof slug === "string" ? slug.trim() : "";
  return s ? `/software/${s}` : "/software";
}
