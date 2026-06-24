import React from "react";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";
import ListingBanner from "./ListingBanner";
import ListingSlider from "./ListingSlider";
import ListingGrid from "./ListingGrid";

export default function CaseStudyPageView({ view }) {
  if (!view || typeof view !== "object") return null;

  const blocks = Array.isArray(view.blocks) ? view.blocks : [];

  return <main className="case-study-page">
    <ListingBanner data={view?.banner} ariaLabel="Case studies listing header" />
    {blocks.map((block, index) => {
      switch (block.type) {
        case "case-study.latest-posts":
          return (
            <ListingSlider
              key={index}
              data={{ ...block.data, posts: view.posts }}
              detailBasePath="/case-studies"
            />
          );
        case "case-study.listing-grid":
          return (
            <ListingGrid
              key={index}
              data={block.data}
              detailBasePath="/case-studies"
            />
          );
        case "shared.content-html":
          return (
            <ContentHtmlSection
              key={`${block.type}-${index}`}
              content={block.data}
              ariaLabel="Case studies page content"
            />
          );
        default:
          return null;
      }
    })}
  </main>
}
