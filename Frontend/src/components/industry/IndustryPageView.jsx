import React from "react";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";
import ImageBanner from "@/components/component/ImageBanner";
import FullWidthSlider from "@/components/industry/FullWidthSlider";
import IndustryIntroSection from "@/components/industry/IndustryIntro";
import MediaContent from "@/components/industry/MediaContent";
import ThreeColumnGrid from "@/components/industry/ThreeColumnGrid";
import CTABanner from "@/components/modules/CTABanner";
import LogoSliderHeading from "@/components/modules/LogoSlider";
import TabView from "@/components/industry/TabView";
import ProductFeatureSplit from "@/components/product/ProductFeatureSplit";

export default function IndustryPageView({ view }) {
  if (!view || typeof view !== "object") return null;

  const introData = {
    heading: view.title || "",
    description: view.description || "",
    buttonText: view.button?.text || "",
    buttonLink: view.button?.link || "",
    buttonOpenInNewTab: Boolean(view.button?.openInNewTab),
    benefits: Array.isArray(view.benefits) ? view.benefits : [],
  };

  const blocks = Array.isArray(view.blocks) ? view.blocks : [];

  const renderBlock = (block, index) => {
    switch (block.type) {
      case "industry.image-banner":
        return block.data?.image ? (
          <ImageBanner
            key={`block-${block.type}-${index}`}
            noContainer
            parallax
            data={{
              image: block.data.image,
              alt: block.data.alt || "",
            }}
          />
        ) : null;
      case "industry.tab-view-use-cases":
        return block.data ? (
          <TabView
            key={`block-${block.type}-${index}`}
            label={block.data.label || ""}
            tabs={block.data.tabs || []}
          />
        ) : null;
      case "industry.feature-product":
        return block.data?.rows?.length ? (
          <ProductFeatureSplit
            key={`block-${block.type}-${index}`}
            showHeadingBlock={Boolean(block.data.headingBlock?.items?.length)}
            headingBlock={block.data.headingBlock || undefined}
            rows={block.data.rows}
          />
        ) : null;
      case "industry.full-width-slider":
        return block.data?.slides?.length ? (
          <FullWidthSlider
            key={`block-${block.type}-${index}`}
            data={{
              headingBlock: block.data.headingBlock || null,
              slides: (block.data.slides || []).map((slide) => ({
                ...slide,
                poster: slide.poster || "",
                highlight: slide.highlight || "",
              })),
            }}
          />
        ) : null;
      case "industry.media-container":
        return block.data ? (
          <MediaContent
            key={`block-${block.type}-${index}`}
            data={{
              image: block.data.image || "",
              alt: block.data.alt || "",
              heading: block.data.heading || "",
              description: block.data.description || "",
              paragraphs: block.data.paragraphs || [],
              actions: block.data.actions || [],
            }}
          />
        ) : null;
      case "industry.read-section":
        return block.data?.cards?.length ? (
          <ThreeColumnGrid
            key={`block-${block.type}-${index}`}
            data={{
              headingBlock: block.data.headingBlock || null,
              cards: block.data.cards || [],
            }}
          />
        ) : null;
      case "product.cta-banner-block":
        return block.data ? (
          <CTABanner
            key={`block-${block.type}-${index}`}
            titleLine1={block.data.titleLine1}
            titleLine2={block.data.titleLine2}
            description={block.data.description}
            action={block.data.button}
          />
        ) : null;
      case "product.logo-slider-section":
        return block.data?.logos?.length ? (
          <LogoSliderHeading
            key={`block-${block.type}-${index}`}
            showHeading={false}
            logos={block.data.logos}
            className="industry-slider"
          />
        ) : null;
      case "shared.content-html":
        return (
          <ContentHtmlSection
            key={`block-${block.type}-${index}`}
            content={block.data}
            ariaLabel="Industry page content"
          />
        );
      default:
        return null;
    }
  };

  return (
    <main className="industry-page">
      {introData.heading ||
      introData.description ||
      introData.benefits.length ? (
        <IndustryIntroSection data={introData} />
      ) : null}

      {blocks.map(renderBlock)}
    </main>
  );
}
