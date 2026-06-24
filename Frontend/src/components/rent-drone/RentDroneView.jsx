import SplitReveal from "@/components/home/SplitReveal";
import CTABanner from "@/components/modules/CTABanner";
import RentDroneBanner from "@/components/rent-drone/RentDroneBanner";
import RentDroneIntro from "@/components/rent-drone/RentDroneIntro";
import RentDroneServices from "@/components/rent-drone/RentDroneServices";
import RentDroneTextBlock from "@/components/rent-drone/RentDroneTextBlock";

export default function RentDroneView({ view }) {
  if (!view || typeof view !== "object") return null;

  const blocks = Array.isArray(view.blocks) ? view.blocks : [];

  const renderBlock = (block, index) => {
    switch (block.type) {
      case "rent-drone.intro-section":
        return block.data ? (
          <RentDroneIntro
            key={`rent-drone-block-${index}`}
            header={block.data.header}
            bentoItems={block.data.bentoItems}
          />
        ) : null;

      case "rent-drone.split-reveal-block": {
        const { textBefore, highlight, textAfter, showHeading } = block.data || {};
        if (!textBefore && !highlight && !textAfter) return null;
        return (
          <SplitReveal
            key={`rent-drone-block-${index}`}
            className="rent-drone-split-reveal"
            showHeading={Boolean(showHeading)}
          >
            {textBefore ? <>{textBefore} </> : null}
            {highlight ? (
              <span className="highlight">{highlight}</span>
            ) : null}
            {textAfter ? (
              <>
                {highlight ? ", " : null}
                {textAfter}
              </>
            ) : null}
          </SplitReveal>
        );
      }

      case "rent-drone.services-section":
        return block.data?.items?.length ? (
          <RentDroneServices
            key={`rent-drone-block-${index}`}
            items={block.data.items}
          />
        ) : null;

      case "rent-drone.text-block-section":
        return block.data ? (
          <RentDroneTextBlock
            key={`rent-drone-block-${index}`}
            heading={block.data.heading}
            body={block.data.body}
          />
        ) : null;

      case "rent-drone.bottom-banner-section":
        return block.data ? (
          <RentDroneBanner
            key={`rent-drone-block-${index}`}
            imageSrc={block.data.imageSrc}
            imageAlt={block.data.imageAlt}
            logoSrc={block.data.logoSrc}
            heading={block.data.heading}
            actions={block.data.actions}
          />
        ) : null;

      case "product.cta-banner-block":
        return block.data ? (
          <CTABanner
            key={`rent-drone-block-${index}`}
            titleLine1={block.data.titleLine1}
            titleLine2={block.data.titleLine2}
            description={block.data.description}
            action={block.data.button}
          />
        ) : null;

      default:
        return null;
    }
  };

  return <main className="rent-drone-page">{blocks.map(renderBlock)}</main>;
}
