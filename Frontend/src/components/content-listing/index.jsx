import ListingBanner from "./ListingBanner";
import ListingGrid from "./ListingGrid";
import ListingSlider from "./ListingSlider";

export { default as ListingBanner } from "./ListingBanner";
export { default as ListingGrid } from "./ListingGrid";
export { default as ListingGridCard } from "./ListingGridCard";
export { default as ListingSlider } from "./ListingSlider";
export { default as ListingCard } from "./ListingCard";
export * from "./listingUtils";

/**
 * Shared listing layout.
 * - `data.featured` → ListingSlider only
 * - `data.posts`    → detail pages; grid shows featured + posts (posts win on same slug)
 */
export default function ContentListing({
  data,
  categories,
  detailBasePath = "/blog",
  sliderNavId = "listing",
  bannerAriaLabel = "Listing page header",
  sliderAriaLabel = "Latest posts",
  gridAriaLabel = "Industry insights",
  readMoreLabel = "Read Case Study",
  sliderDefaults,
  showLink = false,
  backLink = null,
}) {
  return (
    <>
      <ListingBanner data={data?.banner} ariaLabel={bannerAriaLabel} showLink={showLink} backLink={backLink} />
      <ListingSlider
        data={data}
        detailBasePath={detailBasePath}
        sliderNavId={sliderNavId}
        ariaLabel={sliderAriaLabel}
        sliderDefaults={sliderDefaults ?? data}
      />
      <ListingGrid
        data={data}
        categories={categories}
        detailBasePath={detailBasePath}
        readMoreLabel={readMoreLabel}
        ariaLabel={gridAriaLabel}
      />
    </>
  );
}
