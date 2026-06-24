import ListingBanner from "@/components/content-listing/ListingBanner";
import PartnerBlockRenderer from "@/components/partners/PartnerBlockRenderer";

/**
 * @param {{ view: Record<string, unknown> | null }} props
 */
export default function PartnerPageView({ view }) {
  if (!view) {
    return null;
  }

  const blocks = Array.isArray(view.blocks) ? view.blocks : [];
  const pdbVariantSlug =
    typeof view.pdbVariantSlug === "string" ? view.pdbVariantSlug : "";
  return (
    <main className="partners-page">
      {view.banner ? (
        <ListingBanner data={view.banner} ariaLabel="Partners page header" />
      ) : null}
      <PartnerBlockRenderer blocks={blocks} pdbVariantSlug={pdbVariantSlug} />
    </main>
  );
}
