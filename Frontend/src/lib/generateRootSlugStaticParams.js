import { getAllPageSlugs } from "./getPageBySlug";
import { generatePartnerTabStaticParams } from "./generatePartnerTabStaticParams";

/**
 * Static paths for top-level /{slug}/ (partner PDB tabs + CMS pages).
 * @returns {Promise<Array<{ slug: string }>>}
 */
export async function generateRootSlugStaticParams() {
  const [partnerParams, pageSlugs] = await Promise.all([
    generatePartnerTabStaticParams(),
    getAllPageSlugs(),
  ]);

  const seen = new Set();
  /** @type {Array<{ slug: string }>} */
  const out = [];

  for (const { partnerTab } of partnerParams) {
    const slug = typeof partnerTab === "string" ? partnerTab.trim() : "";
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    out.push({ slug });
  }

  for (const slugRaw of pageSlugs) {
    const slug = typeof slugRaw === "string" ? slugRaw.trim() : "";
    if (!slug || seen.has(slug)) continue;
    seen.add(slug);
    out.push({ slug });
  }

  return out.length ? out : [{ slug: "partners" }];
}
