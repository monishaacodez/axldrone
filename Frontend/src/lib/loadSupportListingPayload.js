import { cache } from "react";
import { getSupportPageData } from "./getSupportPageData";
import { prepareSupportListingPayload } from "./prepareSupportData";

const EMPTY_LISTING = {
  title: "",
  seo: null,
  banner: null,
  hero: null,
  tabs: [],
  itemsByTab: {},
  productsBySlug: {},
  downloadModal: null,
  ctaBanner: null,
};

export const loadSupportListingPayload = cache(async () => {
  const support = await getSupportPageData();
  if (!support?.data) return EMPTY_LISTING;

  return prepareSupportListingPayload(support);
});
