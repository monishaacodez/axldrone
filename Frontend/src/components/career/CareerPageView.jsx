import CareerBanner from "@/components/career/CareerBanner";
import CareerIntro from "@/components/career/CareerIntro";
import OpenPositions from "@/components/career/OpenPositions";
import HighlightLine from "@/components/home/HighlightLine";
import SplitReveal from "@/components/home/SplitReveal";
import CTABanner from "@/components/modules/CTABanner";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";
export default function CareerPageView({ view, jobs = [] }) {
  if (!view || typeof view !== "object") return null;

  const blocks = Array.isArray(view.blocks) ? view.blocks : [];
  const jobList = Array.isArray(jobs) ? jobs : [];

  const renderBlock = (block, index) => {
    switch (block.type) {
      case "career.banner-section":
        return block.data ? (
          <CareerBanner
            key={`career-block-${index}`}
            title={block.data.title}
            desc={block.data.description}
            imageEnabled={block.data.imageEnabled}
            imageSrc={block.data.image}
            imageAlt={block.data.imageAlt}
            ctaText={block.data.button?.text}
            ctaLink={block.data.button?.link}
          />
        ) : null;

      case "career.split-reveal-block":
        return block.data?.headlineText ? (
          <SplitReveal
            key={`career-block-${index}`}
            className="career-split-text"
            showHeading={Boolean(block.data.showHeading)}
          >
            <HighlightLine text={block.data.headlineText} />
          </SplitReveal>
        ) : null;

      case "career.intro-section":
        return block.data ? (
          <CareerIntro
            key={`career-block-${index}`}
            eyebrow={block.data.eyebrow}
            title={block.data.title}
            body={block.data.body}
            imageEnabled={block.data.imageEnabled}
            imageSrc={block.data.image}
            imageAlt={block.data.imageAlt}
          />
        ) : null;

      case "career.open-positions-section": {
        const hasSectionCopy =
          block.data?.title || block.data?.description;
        const hasJobs = jobList.length > 0;
        if (!hasSectionCopy && !hasJobs) return null;
        return (
          <OpenPositions
            key={`career-block-${index}`}
            heading={block.data?.title}
            description={block.data?.description}
            jobs={jobList}
          />
        );
      }

      case "product.cta-banner-block":
        return block.data ? (
          <CTABanner
            key={`career-block-${index}`}
            titleLine1={block.data.titleLine1}
            titleLine2={block.data.titleLine2}
            description={block.data.description}
            action={block.data.button}
          />
        ) : null;

      case "shared.content-html":
        return block.data ? (
          <ContentHtmlSection
            key={`career-block-${index}`}
            content={block.data}
            ariaLabel="Career page content"
          />
        ) : null;

      default:
        return null;
    }
  };

  return <main>{blocks.map(renderBlock)}</main>;
}
