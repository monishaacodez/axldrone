import ContactBanner from "@/components/contact/ContactBanner";
import ContactContent from "@/components/contact/ContactContent";
import ContactLocationList from "@/components/contact/ContactLocationList";
import CTABanner from "@/components/modules/CTABanner";
import ContentHtmlSection from "@/components/shared/ContentHtmlSection";

export default function ContactPageView({ view }) {
  if (!view || typeof view !== "object") return null;

  const blocks = Array.isArray(view.blocks) ? view.blocks : [];

  const renderBlock = (block, index) => {
    switch (block.type) {
      case "contact.banner-section":
        return block.data ? (
          <ContactBanner
            key={`contact-block-${index}`}
            title={block.data.title}
            subtitle={block.data.description}
            image={block.data.image}
            imageAlt={block.data.imageAlt}
            imageEnabled={block.data.imageEnabled}
          />
        ) : null;

      case "contact.main-section":
        return block.data ? (
          <ContactContent
            key={`contact-block-${index}`}
            heading={block.data.formHeading}
            subheading={block.data.formSubheading}
            mapLink={block.data.mapLink}
            mapLinkText={block.data.mapLinkText}
            infoItems={block.data.infoItems}
          />
        ) : null;

      case "contact.locations-section":
        return block.data?.locations?.length ? (
          <ContactLocationList
            key={`contact-block-${index}`}
            locations={block.data.locations}
          />
        ) : null;

      case "product.cta-banner-block":
        return block.data ? (
          <CTABanner
            key={`contact-block-${index}`}
            titleLine1={block.data.titleLine1}
            titleLine2={block.data.titleLine2}
            description={block.data.description}
            action={block.data.button}
          />
        ) : null;

      case "shared.content-html":
        return block.data ? (
          <ContentHtmlSection
            key={`contact-block-${index}`}
            content={block.data}
            ariaLabel="Contact page content"
          />
        ) : null;

      default:
        return null;
    }
  };

  return <main className="contact-page">{blocks.map(renderBlock)}</main>;
}
