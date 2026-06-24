import { cache } from "react";
import { getHomeData } from "./getHomeData";
import { unwrapStrapiHomeDocument } from "./homeApiValidation";
import { logHomeCmsMetadataPrefetchFailed } from "./homePageApiLog";

/**
 * Home document for `generateMetadata` — does not throw for block validation;
 * uses same Strapi fetch as the page (cached with `getHomeData`).
 */
export const getHomeForMetadata = cache(async () => {
  try {
    const json = await getHomeData();
    const home = unwrapStrapiHomeDocument(json);
    return home && typeof home === "object" ? home : {};
  } catch (err) {
    logHomeCmsMetadataPrefetchFailed(err);
    return {};
  }
});
