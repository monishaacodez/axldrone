import ListingBanner from "@/components/content-listing/ListingBanner";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";
import "./_cms-page.scss";

function PageBanner({ data }) {
  if (!data?.title && !data?.lead && !data?.image) return null;
  return (
    <ListingBanner
      data={{
        title: data.title,
        lead: data.lead,
        image: data.image,
      }}
      ariaLabel={data.imageAlt || "Page header"}
    />
  );
}

export default function CmsPageView({ view }) {
  if (!view || typeof view !== "object") return null;

  const blocks = Array.isArray(view.blocks) ? view.blocks : [];
  const hasRootBanner =
    view.banner?.title || view.banner?.lead || view.banner?.image;

  return (
    <main className="cms-page">
      {hasRootBanner ? <PageBanner data={view.banner} /> : null}
      {blocks.map((block, index) => {
        switch (block.type) {
          case "page.banner-section":
            return (
              <PageBanner key={`${block.type}-${index}`} data={block.data} />
            );
          case "shared.content-html":
            return (
              <ContentHtmlSection
                key={`${block.type}-${index}`}
                content={block.data}
                ariaLabel="Page content"
                className="cms-page__html"
              />
            );
          default:
            return null;
        }
      })}
    </main>
  );
}
