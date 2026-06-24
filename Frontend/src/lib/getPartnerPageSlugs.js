import { cache } from "react";
import { fetchAllPartnerSlugs } from "./fetchPartnerDocument";

/**
 * Public URL slugs for all published Partner collection entries.
 * @returns {Promise<string[]>}
 */
export const getPartnerPageSlugs = cache(async () => {
  return fetchAllPartnerSlugs();
});
