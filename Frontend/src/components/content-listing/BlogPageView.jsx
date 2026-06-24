import React from "react";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";
import CTABanner from "@/components/modules/CTABanner";
import ListingBanner from "./ListingBanner";
import ListingSlider from "./ListingSlider";
import ListingGrid from "./ListingGrid";

export default function BlogPageView({ view }) {
  if (!view || typeof view !== "object") return null;

  const blocks = Array.isArray(view.blocks) ? view.blocks : [];

  return (
    <main className="blog-page">
      <ListingBanner data={view?.banner} ariaLabel="Blog listing header" />
      {blocks.map((block, index) => {
        switch (block.type) {
          case "case-study.latest-posts":
            return (
              <ListingSlider
                key={index}
                data={{ ...block.data, posts: view.posts }}
                detailBasePath="/blog"
              />
            );
          case "case-study.listing-grid":
            return (
              <ListingGrid
                key={index}
                data={block.data}
                detailBasePath="/blog"
                readMoreLabel="Read Blog"
              />
            );
          case "shared.content-html":
            return (
              <ContentHtmlSection
                key={`${block.type}-${index}`}
                content={block.data}
                ariaLabel="Blog page content"
              />
            );
          case "product.cta-banner-block":
            return block.data ? (
              <CTABanner
                key={`${block.type}-${index}`}
                titleLine1={block.data.titleLine1}
                titleLine2={block.data.titleLine2}
                description={block.data.description}
                action={block.data.button}
              />
            ) : null;
          default:
            return null;
        }
      })}
    </main>
  );
}
