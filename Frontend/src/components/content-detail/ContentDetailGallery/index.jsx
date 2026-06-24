import Image from "next/image";
import ContentDetailSectionHeader from "../ContentDetailSectionHeader";
import ContentDetailContainer from "../ContentDetailContainer";
import "./_content-detail-gallery.scss";

function normalizeGalleryImages(data) {
  const raw = data?.images ?? [];
  return raw
    .map((item) => {
      if (typeof item === "string") return { src: item, alt: "" };
      if (item?.src) return { src: item.src, alt: item.alt ?? "" };
      return null;
    })
    .filter(Boolean);
}

export default function ContentDetailGallery({ data, sectionHeadings = {} }) {
  const images = normalizeGalleryImages(data);
  const sectionTitle = data?.sectionTitle ?? "";
  const sectionDesc = data?.sectionDesc ?? data?.sectionLead ?? data?.lead ?? "";
  const headingTag = data?.headingTag ?? sectionHeadings.gallery ?? "h2";
  const actions = data?.actions ?? [];

  if (images.length < 2) return null;

  const [mainImage, ...thumbImages] = images;
  const hasHeader = sectionTitle || sectionDesc || actions.length > 0;

  return (
    <section
      className="content-detail-gallery"
      aria-label={sectionTitle || "Image gallery"}
    >
      {hasHeader ? (
        <ContentDetailSectionHeader
          title={sectionTitle}
          desc={sectionDesc}
          headingTag={headingTag}
          actions={actions}
        />
      ) : null}

      <ContentDetailContainer>
        <div className="content-detail-gallery__layout">
          <figure className="content-detail-gallery__main content-detail-gallery__cell">
            <Image
              src={mainImage.src}
              alt={mainImage.alt}
              fill
              priority
              className="content-detail-gallery__image"
              sizes="(max-width: 991px) 100vw, 1200px"
            />
          </figure>

          {thumbImages.length > 0 ? (
            <div
              className="content-detail-gallery__thumbs"
              data-thumb-count={thumbImages.length}
            >
              {thumbImages.map((image, index) => (
                <figure
                  key={`${image.src}-${index}`}
                  className="content-detail-gallery__thumb content-detail-gallery__cell"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="content-detail-gallery__image"
                    sizes="(max-width: 991px) 50vw, 600px"
                  />
                </figure>
              ))}
            </div>
          ) : null}
        </div>
      </ContentDetailContainer>
    </section>
  );
}
