import HeroVideo from "@/components/home/HeroVideo";
import HeadingBlock from "@/components/modules/SectionHeader";
import ProductGrid from "@/components/home/ProductGrid";
import Solutions from "@/components/home/SolutionsSection";
import DroneComponent from "@/components/home/DroneSection";
import SoftwareFeature from "@/components/home/SoftwareFeatures";
import NewsSection from "@/components/home/NewsSection";
import Faqblock from "@/components/home/FAQAccordion";
import LogoSliderHeading from "@/components/modules/LogoSlider";
import TestimonialSlider from "@/components/home/TestimonialsSection";
import StorySlider from "@/components/home/StoryCarousel";
import BuildComponent from "@/components/home/BuildSection";
import HighlightLine from "@/components/home/HighlightLine";
import SplitReveal from "@/components/home/SplitReveal";

function SplitRevealBlock({ block }) {
  const headlineText =
    typeof block?.headlineText === "string" ? block.headlineText : "";

  const hasContent = Boolean(
    block?.subHead?.trim() ||
      headlineText.trim() ||
      block?.description?.trim(),
  );

  if (!hasContent) return null;

  const subHead =
    typeof block?.subHead === "string" ? block.subHead.trim() : "";

  return (
    <SplitReveal extraClass="hm-SplitReveal" subHead={subHead} splitextcreative={true}>
      {headlineText.trim() ? <HighlightLine text={headlineText} /> : null}
      {block.description ? (
        <p className="split-reveal-desc">{block.description}</p>
      ) : null}
    </SplitReveal>
  );
}

function OurDronesBlock({ block }) {
  return <ProductGrid cms={block} />;
}

function SolutionsBlock({ block }) {
  return <Solutions cms={block} />;
}

function BuildBlock({ block }) {
  return (
    <BuildComponent
      title={block.title}
      descriptionPlain={block.descriptionPlain}
      imageUrl={block.imageUrl}
      imageAlt={block.imageAlt}
      ctaText={block.ctaText}
      ctaLink={block.ctaLink}
      type={block.type}
      openInNewTab={block.openInNewTab}
    />
  );
}

function DroneComponentsBlock({ block }) {
  return <DroneComponent cms={block} />;
}

function SoftwareBlock({ block }) {
  return <SoftwareFeature cms={block} />;
}

function StoryBlock({ block }) {
  const heading = typeof block.heading === "string" ? block.heading.trim() : "";
  const subHead = typeof block.subHead === "string" ? block.subHead.trim() : "";
  const ctaText = typeof block.ctaText === "string" ? block.ctaText.trim() : "";
  const ctaLink = typeof block.ctaLink === "string" ? block.ctaLink.trim() : "";
  const actions = ctaText
    ? [
        {
          type: "link",
          text: ctaText,
          link: ctaLink,
          className: "action-link",
        },
      ]
    : [];
  const hasHeadingBlock = Boolean(heading || subHead || actions.length);
  const headingData = hasHeadingBlock
    ? [
        {
          subHead,
          heading,
          actions,
        },
      ]
    : [];
  return <StorySlider slides={block.slides} headingData={headingData} />;
}

function TestimonialsBlock({ block }) {
  return <TestimonialSlider data={block.items} />;
}

function PartnerLogosBlock({ block }) {
  if (!block?.logos?.length) return null;
  return (
    <LogoSliderHeading
      title={block.title}
      desc={block.desc}
      logos={block.logos}
    />
  );
}

function NewsBlock({ block }) {
  return <NewsSection cms={block} />;
}

function FaqBlock({ block }) {
  return (
    <Faqblock
      title={block.title}
      desc={block.desc}
      faqs={block.items}
      ctaTitle={block.ctaTitle}
      ctaDescription={block.ctaDescription}
      ctaButtonText={block.ctaButtonText}
      ctaButtonLink={block.ctaButtonLink}
    />
  );
}

function IndustryLogosBlock({ block }) {
  if (!block?.logos?.length) return null;
  return (
    <LogoSliderHeading
      showHeading={false}
      logos={block.logos}
      className="industry-slider"
    />
  );
}

function CtaSectionBlock({ block }) {
  const title = typeof block?.title === "string" ? block.title.trim() : "";
  const desc =
    typeof block?.descriptionPlain === "string" ? block.descriptionPlain.trim() : "";
  const actions = Array.isArray(block?.actions) ? block.actions : [];
  if (!title && !desc && !actions.length) return null;

  return (
    <HeadingBlock
      align="center"
      showActions={actions.length > 0}
      items={[
        {
          heading: title,
          desc,
          actions,
        },
      ]}
    />
  );
}

const componentMap = {
  "blocks.split-reveal-section": SplitRevealBlock,
  "blocks.our-drones": OurDronesBlock,
  "blocks.solutions-section": SolutionsBlock,
  "blocks.build-section": BuildBlock,
  "blocks.drone-components-section": DroneComponentsBlock,
  "blocks.software-features-section": SoftwareBlock,
  "blocks.story-section": StoryBlock,
  "blocks.testimonials-section": TestimonialsBlock,
  "blocks.partner-logos-section": PartnerLogosBlock,
  "blocks.news-section": NewsBlock,
  "blocks.faq-section": FaqBlock,
  "blocks.industry-logos-section": IndustryLogosBlock,
  "blocks.cta-section": CtaSectionBlock,
};

/**
 * Server dispatcher for home CMS blocks; interactive sections hydrate as client islands.
 *
 * @param {{ payload?: { heroSlides?: unknown[], blocks?: unknown[] } }} props
 */
export default function StrapiBlockRenderer({ payload }) {
  const { heroSlides, blocks } = payload || { heroSlides: [], blocks: [] };

  return (
    <main>
      {heroSlides?.length > 0 ? <HeroVideo slides={heroSlides} /> : null}

      {blocks.map((row, index) => {
        const Component = componentMap[row.__component];
        if (!Component) return null;
        return <Component key={`${row.__component}-${index}`} block={row.block} />;
      })}
    </main>
  );
}
