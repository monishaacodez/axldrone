import { cache } from "react";
import { getSupportPageData } from "./getSupportPageData";
import {
  findCatalogProductBySlug,
  prepareSupportDetailFromCatalogProduct,
  prepareSupportListingPayload,
} from "./prepareSupportData";

export const loadSupportDetailPayload = cache(async (slug) => {
  const support = await getSupportPageData();
  if (!support?.data) return null;

  const listing = prepareSupportListingPayload(support);
  const catalogProduct = findCatalogProductBySlug(support, slug);
  if (!catalogProduct?.detailPage) return null;

  return prepareSupportDetailFromCatalogProduct(catalogProduct, {
    listingBannerFallback: listing.banner,
  });
});
