import { getPartnerPageSlugs } from "./getPartnerPageSlugs";

/**
 * @deprecated Partner tabs at root level are now separate Partner pages — use getPartnerPageSlugs.
 * @returns {Promise<string[]>}
 */
export async function getPartnerTabSlugs() {
  return getPartnerPageSlugs();
}
