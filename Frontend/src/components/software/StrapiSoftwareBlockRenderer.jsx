import BannerIntro from "@/components/software/BannerIntro";
import AudienceSection from "@/components/software/AudienceSection";
import SoftwareFeatures from "@/components/software/Features";
import AppLaunchBanner from "@/components/software/AppLaunchBanner";
import SplitReveal from "@/components/home/SplitReveal";
import HighlightLine from "@/components/home/HighlightLine";
import CTABanner from "@/components/modules/CTABanner";

function SoftwareAudienceBlock({ block }) {
  if (!block) return null;
  return <AudienceSection cms={block} />;
}

function SoftwarePageFeaturesBlock({ block }) {
  if (!block) return null;
  return <SoftwareFeatures cms={block} />;
}

function SoftwareAppIntroBlock({ block }) {
  if (!block) return null;
  return <BannerIntro data={block} />;
}

function SoftwareAppLaunchBlock({ block }) {
  if (!block) return null;
  const btn = block?.downloadButton;
  return (
    <AppLaunchBanner
      title={block.title}
      highlight={block.highlight}
      extraText={block.extraText}
      image={block.image}
      imageAlt={block.imageAlt}
      appStoreLink={block.appStoreLink}
      playStoreLink={block.playStoreLink}
      appStoreImage={block.appStoreImage}
      playStoreImage={block.playStoreImage}
      appStoreBadgeAlt={block.appStoreBadgeAlt}
      playStoreBadgeAlt={block.playStoreBadgeAlt}
      buttonText={btn?.text || ""}
      buttonLink={btn?.link || ""}
      downloadButtonType={btn?.type || "border-btn"}
      downloadOpenInNewTab={Boolean(btn?.openInNewTab)}
    />
  );
}

function SoftwareSplitRevealBlock({ block }) {
  const headlineText = typeof block?.headlineText === "string" ? block.headlineText : "";
  const hasLine = Boolean(headlineText.trim());
  if (!hasLine) return null;

  return (
    <SplitReveal className="software-split-reveal" showHeading={false}>
      <HighlightLine text={headlineText} />
    </SplitReveal>
  );
}

function SoftwareCtaBannerBlock({ block }) {
  return (
    <CTABanner
      titleLine1={block.titleLine1}
      titleLine2={block.titleLine2}
      description={block.description}
      action={block.button}
    />
  );
}

const componentMap = {
  "blocks.software-app-intro": SoftwareAppIntroBlock,
  "blocks.software-audience-section": SoftwareAudienceBlock,
  "blocks.software-page-features-section": SoftwarePageFeaturesBlock,
  "blocks.software-app-launch-banner": SoftwareAppLaunchBlock,
  "blocks.split-reveal-section": SoftwareSplitRevealBlock,
  "product.cta-banner-block": SoftwareCtaBannerBlock,
};

export default function StrapiSoftwareBlockRenderer({ payload }) {
  const blocks = payload?.blocks || [];

  return (
    <main>
      {blocks.map((row, index) => {
        const Component = componentMap[row.__component];
        if (!Component) return null;
        return <Component key={`${row.__component}-${index}`} block={row.block} />;
      })}
    </main>
  );
}
